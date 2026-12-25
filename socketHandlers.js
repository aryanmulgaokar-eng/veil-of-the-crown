const {
  PHASES, ACTIONS, VOTES, PHASE_DURATIONS, GRACE_MS, CHAPTERS,
} = require("./constants");
const { isProToken } = require("./proStore");
const {
  createRoom, addPlayer, findPlayerByReconnectToken, remapPlayerId,
  isNameTaken, getRoom, removeRoom, selectCrises, assignFactions,
} = require("./rooms");
const {
  resolveVote, resolveChapter, resolveAccusation,
  checkWinCondition, sanitizeRoomForPlayer, computeThreshold,
} = require("./gameLogic");
const { getCrisisById } = require("./rooms");

function broadcastRoomUpdate(io, room) {
  room.players.forEach((p) => {
    const socket = io.sockets.sockets.get(p.id);
    if (socket) socket.emit("room_updated", sanitizeRoomForPlayer(room, p.id));
  });
}

function clearPhaseTimer(room) {
  if (room.phaseTimer) { clearTimeout(room.phaseTimer); room.phaseTimer = null; }
  room.deadlineAt = null;
}

function schedulePhase(io, room, phase, ms, callback) {
  clearPhaseTimer(room);
  room.phase = phase;
  room.deadlineAt = Date.now() + ms;
  broadcastRoomUpdate(io, room);
  room.phaseTimer = setTimeout(() => {
    room.phaseTimer = null;
    room.deadlineAt = null;
    callback();
  }, ms);
}

function allLocked(room, field) {
  return room.players.filter((p) => p.connected).every((p) => p[field]);
}

// ----- Phase transition chain -----

function startGame(io, room) {
  room.selectedCrises = selectCrises();
  room.chapterIndex = 0;
  room.stability = 5;
  room.discord = 0;
  room.chapterLog = [];
  room.winningPolicy = null;
  room.publicVoteTally = null;
  room.publicActionCounts = null;
  room.accusationTally = null;
  room.gameWinner = null;
  room.accusationResult = null;
  room.finalRoles = null;
  room.chapterResolved = false;

  // Reset per-player state first, then assignFactions so role-based tokens win
  room.players.forEach((p) => {
    p.tokens = 4;
    p.maxTokens = 4;
    p.isReady = false;
    p.promise = "NONE";
    p.vote = null; p.voteLocked = false;
    p.action = null; p.actionLocked = false;
    p.accusation = null; p.accusationLocked = false;
  });

  // assignFactions overwrites faction, roleId, tokens, maxTokens, undermineCost
  assignFactions(room);

  schedulePhase(io, room, PHASES.DEAL, PHASE_DURATIONS[PHASES.DEAL], () => {
    startCrisisReveal(io, room);
  });
}

function startCrisisReveal(io, room) {
  room.winningPolicy = null;
  room.publicVoteTally = null;
  room.publicActionCounts = null;
  room.players.forEach((p) => {
    p.promise = "NONE";
    p.vote = null; p.voteLocked = false;
    p.action = null; p.actionLocked = false;
  });

  schedulePhase(io, room, PHASES.CRISIS_REVEAL, PHASE_DURATIONS[PHASES.CRISIS_REVEAL], () => {
    startDebate(io, room);
  });
}

function startDebate(io, room) {
  schedulePhase(io, room, PHASES.DEBATE, PHASE_DURATIONS[PHASES.DEBATE], () => {
    startPolicyVote(io, room);
  });
}

function startPolicyVote(io, room) {
  schedulePhase(io, room, PHASES.POLICY_VOTE, PHASE_DURATIONS[PHASES.POLICY_VOTE], () => {
    // determine winning policy before influence phase
    room.winningPolicy = resolveVote(room);
    if (!room.winningPolicy) {
      // stall - skip influence
      room.chapterResolved = false;
      try {
        resolveChapter(room);
      } catch (err) {
        console.error("[resolveChapter] error on stall:", room.code, err);
      }
      startResolution(io, room);
    } else {
      startInfluence(io, room);
    }
  });
}

function startInfluence(io, room) {
  room.chapterResolved = false;
  schedulePhase(io, room, PHASES.INFLUENCE, PHASE_DURATIONS[PHASES.INFLUENCE], () => {
    if (room.chapterResolved) return;
    room.chapterResolved = true;
    // default unsubmitted actions to RESERVE
    room.players.forEach((p) => {
      if (!p.action) p.action = ACTIONS.RESERVE;
      if (!p.actionLocked) p.actionLocked = true;
    });
    try {
      resolveChapter(room);
    } catch (err) {
      console.error("[resolveChapter] error in timer callback:", room.code, err);
    }
    startResolution(io, room);
  });
}

function startResolution(io, room) {
  schedulePhase(io, room, PHASES.RESOLUTION, PHASE_DURATIONS[PHASES.RESOLUTION], () => {
    // check immediate agent win
    if (room.discord >= 5) {
      endGame(io, room, "AGENTS");
      return;
    }
    room.chapterIndex++;
    if (room.chapterIndex >= CHAPTERS) {
      startFinalDebate(io, room);
    } else {
      startCrisisReveal(io, room);
    }
  });
}

function startFinalDebate(io, room) {
  room.players.forEach((p) => { p.accusation = null; p.accusationLocked = false; });
  schedulePhase(io, room, PHASES.FINAL_DEBATE, PHASE_DURATIONS[PHASES.FINAL_DEBATE], () => {
    startAccusation(io, room);
  });
}

function startAccusation(io, room) {
  schedulePhase(io, room, PHASES.ACCUSATION, PHASE_DURATIONS[PHASES.ACCUSATION], () => {
    // default unlocked accusations to null (abstain)
    resolveAccusation(room);
    const winner = room.stability >= 8 ? "GUARDIANS" : "AGENTS";
    endGame(io, room, winner);
  });
}

function endGame(io, room, winner) {
  clearPhaseTimer(room);
  room.phase = PHASES.ENDED;
  room.gameWinner = winner;
  room.deadlineAt = null;
  room.finalRoles = room.players.map((p) => ({ id: p.id, name: p.name, faction: p.faction, roleId: p.roleId, emoji: p.emoji }));
  broadcastRoomUpdate(io, room);
}

// ----- Socket event registration -----

module.exports = function registerHandlers(io) {
  io.on("connection", (socket) => {

    socket.on("create_room", ({ playerName, emoji, proToken } = {}) => {
      const name = (playerName || "").trim();
      if (!name) return socket.emit("error", { message: "Name required" });
      const room = createRoom(name, emoji, socket.id);
      const host = room.players.find((p) => p.id === socket.id);
      if (host) host.isPro = isProToken(proToken);
      socket.join(room.code);
      socket.data.roomCode = room.code;
      broadcastRoomUpdate(io, room);
    });

    socket.on("join_room", ({ roomCode, playerName, emoji, reconnectToken, proToken } = {}) => {
      const code = (roomCode || "").trim().toUpperCase();
      const name = (playerName || "").trim();
      if (!code || !name) return socket.emit("error", { message: "Room code and name required" });

      const room = getRoom(code);
      if (!room) return socket.emit("error", { message: "Room not found" });

      // reconnect via token
      if (reconnectToken) {
        const tokenPlayer = findPlayerByReconnectToken(room, reconnectToken);
        if (tokenPlayer && tokenPlayer.name.trim().toLowerCase() === name.trim().toLowerCase()) {
          const pt = room.pendingReconnects.get(tokenPlayer.id);
          if (pt) { clearTimeout(pt); room.pendingReconnects.delete(tokenPlayer.id); }
          // cancel pending host migration if the host is back
          if (tokenPlayer.isHost && room.hostMigrationTimer) {
            clearTimeout(room.hostMigrationTimer);
            room.hostMigrationTimer = null;
          }
          remapPlayerId(room, tokenPlayer.id, socket.id);
          socket.join(room.code);
          socket.data.roomCode = room.code;
          broadcastRoomUpdate(io, room);
          return;
        }
      }

      if (room.phase !== PHASES.LOBBY) return socket.emit("error", { message: "Game already started" });
      if (room.players.length >= (room.maxPlayers || 10)) return socket.emit("error", { message: "Room is full" });
      if (isNameTaken(room, name)) return socket.emit("error", { message: "Name already taken" });

      const newPlayer = addPlayer(room, name, emoji, socket.id);
      newPlayer.isPro = isProToken(proToken);
      socket.join(room.code);
      socket.data.roomCode = room.code;
      broadcastRoomUpdate(io, room);
    });

    socket.on("start_game", () => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me?.isHost) return;
      if (room.phase !== PHASES.LOBBY) return;
      const connected = room.players.filter((p) => p.connected).length;
      if (connected < 5) return socket.emit("error", { message: "Need at least 5 players to start" });
      if (room.preset === "SECRETS_OF_THE_ARCHIVE" && connected < 6) {
        return socket.emit("error", { message: "Secrets of the Archive requires at least 6 players" });
      }
      const nonHostConnected = room.players.filter((p) => p.connected && !p.isHost);
      const allReady = nonHostConnected.every((p) => p.isReady);
      if (!allReady) {
        const unready = nonHostConnected.filter((p) => !p.isReady).length;
        return socket.emit("error", { message: `${unready} player${unready !== 1 ? "s" : ""} not ready yet` });
      }
      startGame(io, room);
    });

    socket.on("toggle_ready", () => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || me.isHost || room.phase !== PHASES.LOBBY) return;
      me.isReady = !me.isReady;
      broadcastRoomUpdate(io, room);
    });

    socket.on("set_preset", ({ preset } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me?.isHost || room.phase !== PHASES.LOBBY) return;
      const valid = ["FIRST_COUNCIL", "SECRETS_OF_THE_ARCHIVE", "SHADOW_COURT"];
      if (!valid.includes(preset)) return;
      const PRO_PRESETS = ["SECRETS_OF_THE_ARCHIVE", "SHADOW_COURT"];
      if (PRO_PRESETS.includes(preset) && !me.isPro) {
        return socket.emit("error", { message: "This mode requires Crownzy Pro." });
      }
      if (preset === "SECRETS_OF_THE_ARCHIVE") {
        const connected = room.players.filter((p) => p.connected).length;
        if (connected < 6) return socket.emit("error", { message: "Secrets of the Archive requires 6+ players" });
      }
      room.preset = preset;
      room.players.forEach((p) => { if (!p.isHost) p.isReady = false; });
      broadcastRoomUpdate(io, room);
    });

    socket.on("set_max_players", ({ max } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me?.isHost || room.phase !== PHASES.LOBBY) return;
      const n = parseInt(max, 10);
      if (isNaN(n) || n < 5 || n > 10) return;
      const occupied = room.players.filter((p) => p.connected).length;
      if (n < occupied) {
        return socket.emit("error", { message: `${occupied} players are in the room — kick one first to lower the cap` });
      }
      room.maxPlayers = n;
      room.players.forEach((p) => { if (!p.isHost) p.isReady = false; });
      broadcastRoomUpdate(io, room);
    });

    socket.on("player_ready", () => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || room.phase !== PHASES.DEAL) return;
      me.isReady = true;
      broadcastRoomUpdate(io, room);
    });

    socket.on("set_promise", ({ promise } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || room.phase !== PHASES.DEBATE) return;
      const valid = ["SUPPORT", "SURGE", "RESERVE", "UNDERMINE", "NONE"];
      if (!valid.includes(promise)) return;
      me.promise = promise;
      broadcastRoomUpdate(io, room);
    });

    socket.on("submit_vote", ({ vote } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || room.phase !== PHASES.POLICY_VOTE || me.voteLocked) return;
      if (![VOTES.A, VOTES.B, VOTES.ABSTAIN].includes(vote)) return;
      me.vote = vote;
      broadcastRoomUpdate(io, room);
    });

    socket.on("lock_vote", () => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || room.phase !== PHASES.POLICY_VOTE || me.voteLocked) return;
      if (!me.vote) me.vote = VOTES.ABSTAIN;
      me.voteLocked = true;
      broadcastRoomUpdate(io, room);
      if (allLocked(room, "voteLocked")) {
        clearPhaseTimer(room);
        room.winningPolicy = resolveVote(room);
        if (!room.winningPolicy) {
          resolveChapter(room);
          startResolution(io, room);
        } else {
          startInfluence(io, room);
        }
      }
    });

    socket.on("submit_action", ({ action } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || room.phase !== PHASES.INFLUENCE || me.actionLocked) return;
      if (![ACTIONS.SUPPORT, ACTIONS.SURGE, ACTIONS.RESERVE, ACTIONS.UNDERMINE].includes(action)) return;
      const cost = { SUPPORT: 1, SURGE: 2, RESERVE: 0, UNDERMINE: me.undermineCost ?? 1 }[action];
      if (me.tokens < cost) return socket.emit("error", { message: "Not enough tokens" });
      me.action = action;
      broadcastRoomUpdate(io, room);
    });

    socket.on("lock_action", () => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || room.phase !== PHASES.INFLUENCE || me.actionLocked) return;
      if (!me.action) me.action = ACTIONS.RESERVE;
      const cost = { SUPPORT: 1, SURGE: 2, RESERVE: 0, UNDERMINE: me.undermineCost ?? 1 }[me.action];
      me.tokens = Math.max(0, me.tokens - cost);
      me.actionLocked = true;
      broadcastRoomUpdate(io, room);
      if (allLocked(room, "actionLocked")) {
        if (room.chapterResolved) return;
        room.chapterResolved = true;
        clearPhaseTimer(room);
        try {
          resolveChapter(room);
        } catch (err) {
          console.error("[resolveChapter] error in lock_action:", room.code, err);
        }
        startResolution(io, room);
      }
    });

    socket.on("submit_accusation", ({ targetId } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || ![PHASES.FINAL_DEBATE, PHASES.ACCUSATION].includes(room.phase) || me.accusationLocked) return;
      if (targetId === socket.id) return; // no self-vote
      me.accusation = targetId || null;
      broadcastRoomUpdate(io, room);
    });

    socket.on("lock_accusation", () => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me || room.phase !== PHASES.ACCUSATION || me.accusationLocked) return;
      me.accusationLocked = true;
      broadcastRoomUpdate(io, room);
      if (allLocked(room, "accusationLocked")) {
        clearPhaseTimer(room);
        resolveAccusation(room);
        const winner = room.stability >= 8 ? "GUARDIANS" : "AGENTS";
        endGame(io, room, winner);
      }
    });

    socket.on("chat_message", ({ text } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me) return;
      const msg = { sender: me.name, emoji: me.emoji, text: (text || "").trim().slice(0, 200), ts: Date.now() };
      if (!msg.text) return;
      room.chat.push(msg);
      broadcastRoomUpdate(io, room);
    });

    socket.on("kick_player", ({ targetId } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me?.isHost || room.phase !== PHASES.LOBBY) return;
      if (targetId === socket.id) return;
      room.players = room.players.filter((p) => p.id !== targetId);
      const target = io.sockets.sockets.get(targetId);
      if (target) { target.leave(room.code); target.emit("kicked"); }
      broadcastRoomUpdate(io, room);
    });

    socket.on("transfer_host", ({ targetId } = {}) => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me?.isHost) return;
      const target = room.players.find((p) => p.id === targetId);
      if (!target) return;
      me.isHost = false;
      // ex-host re-enters the guest ready pool, start unready
      if (room.phase === PHASES.LOBBY) me.isReady = false;
      target.isHost = true;
      target.isReady = false; // new host is not in guest ready pool
      broadcastRoomUpdate(io, room);
    });

    socket.on("play_again", () => {
      const room = getRoom(socket.data.roomCode);
      if (!room) return;
      const me = room.players.find((p) => p.id === socket.id);
      if (!me?.isHost || room.phase !== PHASES.ENDED) return;
      room.phase = PHASES.LOBBY;
      room.chapterIndex = 0;
      room.selectedCrises = [];
      room.chapterLog = [];
      room.winningPolicy = null;
      room.publicVoteTally = null;
      room.publicActionCounts = null;
      room.accusationTally = null;
      room.gameWinner = null;
      room.accusationResult = null;
      room.finalRoles = null;
      room.deadlineAt = null;
      room.chat = [];
      room.players.forEach((p) => {
        p.faction = null; p.roleId = null; p.undermineCost = 1;
        p.tokens = 4; p.isReady = false; p.promise = "NONE";
        p.vote = null; p.voteLocked = false;
        p.action = null; p.actionLocked = false;
        p.accusation = null; p.accusationLocked = false;
      });
      broadcastRoomUpdate(io, room);
    });

    socket.on("leave_room", () => {
      handleLeave(io, socket);
    });

    socket.on("disconnect", () => {
      const room = getRoom(socket.data?.roomCode);
      if (!room) return;
      const player = room.players.find((p) => p.id === socket.id);
      if (!player) return;
      player.connected = false;
      broadcastRoomUpdate(io, room);

      if (room.phase === PHASES.LOBBY) {
        room.players = room.players.filter((p) => p.id !== socket.id);
        if (room.players.length === 0) { removeRoom(room.code); return; }
        if (player.isHost && room.players.length > 0) {
          const next = room.players.slice().sort((a, b) => a.joinedAt - b.joinedAt)[0];
          next.isHost = true;
          next.isReady = false; // new host exits the guest ready pool
        }
        broadcastRoomUpdate(io, room);
        return;
      }

      // mid-game host migration: 20s grace then transfer to earliest-joined connected player
      if (player.isHost) {
        room.hostMigrationTimer = setTimeout(() => {
          room.hostMigrationTimer = null;
          const candidate = room.players
            .filter((p) => p.connected && !p.isHost)
            .sort((a, b) => a.joinedAt - b.joinedAt)[0];
          if (candidate) {
            player.isHost = false;
            candidate.isHost = true;
            broadcastRoomUpdate(io, room);
          }
        }, 20000);
      }

      const timer = setTimeout(() => {
        room.pendingReconnects.delete(player.id);
        // cancel host migration if they reconnect
        broadcastRoomUpdate(io, room);
      }, GRACE_MS);
      room.pendingReconnects.set(player.id, timer);
      broadcastRoomUpdate(io, room);
    });
  });
};

function handleLeave(io, socket) {
  const room = getRoom(socket.data?.roomCode);
  if (!room) return;
  const idx = room.players.findIndex((p) => p.id === socket.id);
  if (idx === -1) return;
  const player = room.players[idx];
  socket.leave(room.code);
  socket.data.roomCode = null;

  if (room.phase === PHASES.LOBBY) {
    room.players.splice(idx, 1);
    if (room.players.length === 0) { removeRoom(room.code); return; }
    if (player.isHost) room.players[0].isHost = true;
    broadcastRoomUpdate(io, room);
  } else {
    player.connected = false;
    broadcastRoomUpdate(io, room);
  }
}
