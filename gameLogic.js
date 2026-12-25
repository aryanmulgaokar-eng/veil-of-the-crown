const {
  PHASES, FACTIONS, ACTIONS, VOTES,
  WIN_STABILITY, LOSE_DISCORD, CHAPTERS,
} = require("./constants");
const { getCrisisById } = require("./rooms");

function clampStability(v) { return Math.max(0, Math.min(12, v)); }
function clampDiscord(v) { return Math.max(0, Math.min(5, v)); }

function computeThreshold(room, offset) {
  const n = room.players.filter((p) => p.connected).length;
  const L = Math.ceil(n / 2);
  return offset === 0 ? L : L + 1;
}

function resolveVote(room) {
  const aVotes = room.players.filter((p) => p.vote === VOTES.A).length;
  const bVotes = room.players.filter((p) => p.vote === VOTES.B).length;
  if (aVotes === 0 && bVotes === 0) return null;
  if (aVotes > bVotes) return VOTES.A;
  if (bVotes > aVotes) return VOTES.B;
  return null; // tie → stall
}

function resolveChapter(room) {
  const crisis = getCrisisById(room.selectedCrises[room.chapterIndex]);
  const winningPolicy = room.winningPolicy;

  const aCount = room.players.filter((p) => p.vote === VOTES.A).length;
  const bCount = room.players.filter((p) => p.vote === VOTES.B).length;
  room.publicVoteTally = { A: aCount, B: bCount, abstain: room.players.filter((p) => p.vote === VOTES.ABSTAIN).length };

  const totalSupport = room.players.reduce((acc, p) => {
    if (p.action === ACTIONS.SUPPORT) return acc + 1;
    if (p.action === ACTIONS.SURGE) return acc + 2;
    return acc;
  }, 0);
  const totalDisruption = room.players.filter((p) => p.action === ACTIONS.UNDERMINE).length;
  const effort = Math.max(0, totalSupport - totalDisruption);

  // Declare outcome first, then compute it — order matters (temporal dead zone)
  let stabilityChange = 0;
  let discordChange = 0;
  let outcome = "STALL";

  if (!winningPolicy || !crisis) {
    // stall
    stabilityChange = -1;
    discordChange = 1;
    outcome = "STALL";
  } else {
    const policy = winningPolicy === VOTES.A ? crisis.policyA : crisis.policyB;
    const threshold = computeThreshold(room, policy.threshold);
    if (effort >= threshold) {
      stabilityChange = policy.successStab;
      discordChange = policy.successDisc;
      outcome = "SUCCESS";
    } else {
      stabilityChange = policy.failStab;
      discordChange = policy.failDisc;
      outcome = "FAILURE";
    }
  }

  // Only count actions if influence phase actually ran (outcome is now safely declared above)
  if (winningPolicy && outcome !== "STALL") {
    room.publicActionCounts = {
      SUPPORT: room.players.filter((p) => p.action === ACTIONS.SUPPORT).length,
      SURGE: room.players.filter((p) => p.action === ACTIONS.SURGE).length,
      RESERVE: room.players.filter((p) => p.action === ACTIONS.RESERVE || !p.action).length,
      UNDERMINE: room.players.filter((p) => p.action === ACTIONS.UNDERMINE).length,
    };
  } else {
    room.publicActionCounts = null; // influence was skipped (stall)
  }

  const prevStab = room.stability;
  const prevDisc = room.discord;
  room.stability = clampStability(room.stability + stabilityChange);
  room.discord = clampDiscord(room.discord + discordChange);
  // Store actual applied deltas (after clamping), not nominal policy values
  const actualStabilityChange = room.stability - prevStab;
  const actualDiscordChange = room.discord - prevDisc;

  // Per-player breakdowns for final reveal
  const individualVotes = room.players.map((p) => ({ name: p.name, vote: p.vote || "ABSTAIN" }));
  const individualActions = outcome !== "STALL"
    ? room.players.map((p) => ({ name: p.name, action: p.action || "RESERVE" }))
    : null;

  room.chapterLog.push({
    chapterIndex: room.chapterIndex,
    crisisId: crisis?.id ?? null,
    crisisName: crisis?.name ?? "Unknown",
    winningPolicy,
    outcome,
    stabilityBefore: prevStab,
    discordBefore: prevDisc,
    actualStabilityChange,
    actualDiscordChange,
    nominalStabilityChange: stabilityChange,
    nominalDiscordChange: discordChange,
    stabilityAfter: room.stability,
    discordAfter: room.discord,
    publicActionCounts: room.publicActionCounts ? { ...room.publicActionCounts } : null,
    effort: outcome !== "STALL" ? effort : null,
    totalSupport: outcome !== "STALL" ? totalSupport : null,
    totalDisruption: outcome !== "STALL" ? totalDisruption : null,
    individualVotes,
    individualActions,
  });

  // restore 1 token (not after final chapter); respect Archivist's 5-token max
  if (room.chapterIndex < CHAPTERS - 1) {
    room.players.forEach((p) => {
      p.tokens = Math.min(p.maxTokens ?? 4, p.tokens + 1);
    });
  }
}

function resolveAccusation(room) {
  const n = room.players.filter((p) => p.connected).length;
  const majority = Math.ceil(n / 2);

  // Count votes per target
  const counts = {};
  room.players.forEach((p) => {
    if (p.accusation && p.accusation !== p.id) {
      counts[p.accusation] = (counts[p.accusation] ?? 0) + 1;
    }
  });

  room.accusationTally = { ...counts };

  // Find unique highest
  const entries = Object.entries(counts);
  if (entries.length === 0) {
    room.accusationResult = { accusedId: null, accusedName: null, accusedFaction: null, stabilityChange: 0, votes: 0 };
    return;
  }

  const maxVotes = Math.max(...entries.map(([, v]) => v));
  const topEntries = entries.filter(([, v]) => v === maxVotes);

  if (topEntries.length !== 1 || maxVotes < majority) {
    room.accusationResult = { accusedId: null, accusedName: null, accusedFaction: null, stabilityChange: 0, votes: maxVotes };
    return;
  }

  const accusedId = topEntries[0][0];
  const accused = room.players.find((p) => p.id === accusedId);
  if (!accused) {
    room.accusationResult = { accusedId: null, accusedName: null, accusedFaction: null, stabilityChange: 0, votes: maxVotes };
    return;
  }

  let stabilityChange = 0;
  if (accused.faction === FACTIONS.AGENT) stabilityChange = 2;
  else stabilityChange = -1;

  room.stability = clampStability(room.stability + stabilityChange);

  room.accusationResult = {
    accusedId,
    accusedName: accused.name,
    accusedFaction: accused.faction,
    stabilityChange,
    votes: maxVotes,
  };
}

function checkWinCondition(room) {
  if (room.discord >= LOSE_DISCORD) return "AGENTS";
  if (room.chapterIndex >= CHAPTERS && room.phase === PHASES.ENDED) {
    return room.stability >= WIN_STABILITY ? "GUARDIANS" : "AGENTS";
  }
  return null;
}

function sanitizeRoomForPlayer(room, playerId) {
  const me = room.players.find((p) => p.id === playerId);
  const crisis = room.selectedCrises[room.chapterIndex]
    ? require("./rooms").getCrisisById(room.selectedCrises[room.chapterIndex])
    : null;

  const players = room.players.map((p) => ({
    id: p.id,
    name: p.name,
    emoji: p.emoji,
    number: p.number,
    connected: p.connected,
    isHost: p.isHost,
    isReady: p.isReady,
    isPro: p.isPro ?? false,
    promise: [PHASES.DEBATE, PHASES.POLICY_VOTE, PHASES.INFLUENCE, PHASES.RESOLUTION, PHASES.FINAL_DEBATE, PHASES.ACCUSATION, PHASES.ENDED].includes(room.phase) ? p.promise : "NONE",
    voteLocked: p.voteLocked,
    actionLocked: p.actionLocked,
    accusationLocked: p.accusationLocked,
    // reveal votes/actions only after resolution
    vote: [PHASES.RESOLUTION, PHASES.FINAL_DEBATE, PHASES.ACCUSATION, PHASES.ENDED].includes(room.phase) ? p.vote : undefined,
    action: [PHASES.RESOLUTION, PHASES.FINAL_DEBATE, PHASES.ACCUSATION, PHASES.ENDED].includes(room.phase) ? p.action : undefined,
    accusation: room.phase === PHASES.ENDED ? p.accusation : undefined,
    faction: room.phase === PHASES.ENDED ? p.faction : undefined,
  }));

  const agentTeammates = me?.faction === FACTIONS.AGENT
    ? room.players.filter((p) => p.id !== playerId && p.faction === FACTIONS.AGENT).map((p) => p.name)
    : [];

  return {
    code: room.code,
    phase: room.phase,
    chapterIndex: room.chapterIndex,
    maxPlayers: room.maxPlayers ?? 10,
    minPlayers: room.minPlayers ?? 5,
    preset: room.preset ?? "FIRST_COUNCIL",
    stability: room.stability,
    discord: room.discord,
    deadlineAt: room.deadlineAt,
    players,
    selectedCrises: room.selectedCrises,
    currentCrisis: crisis,
    winningPolicy: room.winningPolicy,
    publicVoteTally: room.publicVoteTally,
    publicActionCounts: room.publicActionCounts,
    accusationTally: room.accusationTally,
    gameWinner: room.gameWinner,
    accusationResult: room.accusationResult,
    finalRoles: room.finalRoles,
    chapterLog: room.chapterLog,
    chat: room.chat.slice(-80),
    // per-player private data
    myFaction: me?.faction ?? null,
    myRoleId: me?.roleId ?? null,
    myUndermineCost: me?.undermineCost ?? 1,
    myTokens: me?.tokens ?? 0,
    myMaxTokens: me?.maxTokens ?? 4,
    myVote: me?.vote ?? null,
    myAction: me?.action ?? null,
    myPromise: me?.promise ?? "NONE",
    myAccusation: me?.accusation ?? null,
    myReconnectToken: me?.reconnectToken ?? null,
    myIsPro: me?.isPro ?? false,
    agentTeammates,
  };
}

module.exports = {
  resolveVote, resolveChapter, resolveAccusation,
  checkWinCondition, sanitizeRoomForPlayer, computeThreshold,
};
