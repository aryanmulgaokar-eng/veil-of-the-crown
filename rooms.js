const crypto = require("crypto");
const { nanoid } = require("nanoid");
const {
  PHASES, FACTIONS, FACTION_COUNTS,
  STARTING_STABILITY, STARTING_DISCORD, STARTING_TOKENS,
} = require("./constants");
const { CRISES } = require("./crises");
const { ROLES, PRESETS } = require("./roles");

const rooms = new Map();

function generateCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function makePlayer(name, emoji, socketId) {
  return {
    id: socketId,
    name,
    emoji: emoji || "🎭",
    connected: true,
    isHost: false,
    isReady: false,
    joinedAt: Date.now(),
    faction: null,
    roleId: null,
    undermineCost: 1,
    tokens: STARTING_TOKENS,
    promise: "NONE",
    vote: null,
    voteLocked: false,
    action: null,
    actionLocked: false,
    accusation: null,
    accusationLocked: false,
    reconnectToken: crypto.randomBytes(16).toString("hex"),
    number: 0,
    isPro: false,
  };
}

function createRoom(hostName, hostEmoji, hostSocketId) {
  let code;
  do { code = generateCode(); } while (rooms.has(code));

  const host = makePlayer(hostName, hostEmoji, hostSocketId);
  host.isHost = true;
  host.number = 1;

  const room = {
    code,
    phase: PHASES.LOBBY,
    players: [host],
    pendingReconnects: new Map(),
    phaseTimer: null,
    maxPlayers: 10,
    minPlayers: 5,
    preset: "FIRST_COUNCIL",
    stability: STARTING_STABILITY,
    discord: STARTING_DISCORD,
    chapterIndex: 0,
    selectedCrises: [],
    chapterLog: [],
    winningPolicy: null,
    publicVoteTally: null,
    publicActionCounts: null,
    accusationTally: null,
    gameWinner: null,
    accusationResult: null,
    finalRoles: null,
    deadlineAt: null,
    chat: [],
  };

  rooms.set(code, room);
  return room;
}

function addPlayer(room, name, emoji, socketId) {
  const player = makePlayer(name, emoji, socketId);
  player.number = room.players.length + 1;
  room.players.push(player);
  return player;
}

function findPlayerByReconnectToken(room, token) {
  if (!token || typeof token !== "string") return null;
  return room.players.find((p) => p.reconnectToken === token) ?? null;
}

function remapPlayerId(room, oldId, newId) {
  const player = room.players.find((p) => p.id === oldId);
  if (!player) return;
  player.id = newId;
  player.connected = true;
}

function isNameTaken(room, name, excludeId = null) {
  return room.players.some(
    (p) => p.id !== excludeId && p.name.trim().toLowerCase() === name.trim().toLowerCase()
  );
}

function getRoom(code) {
  return rooms.get(code) ?? null;
}

function removeRoom(code) {
  rooms.delete(code);
}

function selectCrises() {
  const shuffled = [...CRISES].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4).map((c) => c.id);
}

function getCrisisById(id) {
  return CRISES.find((c) => c.id === id) ?? null;
}

function getShadowCourtDist(n) {
  const base = FACTION_COUNTS[n] ?? FACTION_COUNTS[5];
  return { GUARDIAN: Math.max(1, base.GUARDIAN - 1), AGENT: base.AGENT + 1 };
}

function assignFactions(room) {
  const n = room.players.filter((p) => p.connected).length;
  const preset = PRESETS[room.preset] ?? PRESETS.FIRST_COUNCIL;
  const dist = preset.extraAgent ? getShadowCourtDist(n) : (FACTION_COUNTS[n] ?? FACTION_COUNTS[5]);
  const factionList = [
    ...Array(dist.GUARDIAN).fill(FACTIONS.GUARDIAN),
    ...Array(dist.AGENT).fill(FACTIONS.AGENT),
  ].sort(() => Math.random() - 0.5);

  room.players.forEach((p, i) => {
    p.faction = factionList[i] ?? FACTIONS.GUARDIAN;
    // default base role
    p.roleId = p.faction === FACTIONS.GUARDIAN ? "COUNCIL_MEMBER" : "VEILED_AGENT";
    p.undermineCost = 1;
  });

  // Apply special roles for SECRETS_OF_THE_ARCHIVE preset
  if (preset.specialRoles.includes("ARCHIVIST")) {
    const guardians = room.players.filter((p) => p.faction === FACTIONS.GUARDIAN);
    if (guardians.length > 0) {
      const archivist = guardians[Math.floor(Math.random() * guardians.length)];
      archivist.roleId = "ARCHIVIST";
    }
  }
  if (preset.specialRoles.includes("WHISPERER")) {
    const agents = room.players.filter((p) => p.faction === FACTIONS.AGENT);
    if (agents.length > 0) {
      const whisperer = agents[Math.floor(Math.random() * agents.length)];
      whisperer.roleId = "WHISPERER";
      whisperer.undermineCost = 0;
    }
  }

  // Apply role-based starting tokens; store max for token restore cap
  room.players.forEach((p) => {
    const role = ROLES[p.roleId];
    if (role) {
      p.tokens = role.startingTokens;
      p.maxTokens = role.startingTokens;
    } else {
      p.maxTokens = 4;
    }
  });
}

module.exports = {
  rooms, createRoom, addPlayer, findPlayerByReconnectToken,
  remapPlayerId, isNameTaken, getRoom, removeRoom,
  selectCrises, getCrisisById, assignFactions,
};
