const ROLES = {
  COUNCIL_MEMBER: {
    id: "COUNCIL_MEMBER",
    name: "Council Member",
    faction: "GUARDIAN",
    icon: "⚔️",
    description: "A loyal servant of Aurelia. Work with the council to push Stability to 8.",
    ability: null,
    abilityLabel: null,
    abilityDesc: null,
    startingTokens: 4,
    undermineCost: 1,
  },
  VEILED_AGENT: {
    id: "VEILED_AGENT",
    name: "Veiled Agent",
    faction: "AGENT",
    icon: "🕵️",
    description: "An enemy within the council. Appear cooperative while secretly sowing discord.",
    ability: null,
    abilityLabel: null,
    abilityDesc: null,
    startingTokens: 4,
    undermineCost: 1,
  },
  ARCHIVIST: {
    id: "ARCHIVIST",
    name: "The Archivist",
    faction: "GUARDIAN",
    icon: "📜",
    description: "Keeper of Aurelia's secret records. Your deep knowledge grants you greater influence reserves to shape policy.",
    ability: "EXTRA_TOKEN",
    abilityLabel: "Deep Reserve",
    abilityDesc: "Start each game with 5 influence tokens instead of 4.",
    startingTokens: 5,
    undermineCost: 1,
  },
  WHISPERER: {
    id: "WHISPERER",
    name: "The Whisperer",
    faction: "AGENT",
    icon: "🌑",
    description: "A shadow operative embedded deep within the council. Your network moves without cost or trace.",
    ability: "FREE_UNDERMINE",
    abilityLabel: "Shadow Network",
    abilityDesc: "UNDERMINE costs 0 tokens instead of 1.",
    startingTokens: 4,
    undermineCost: 0,
  },
};

const PRESETS = {
  FIRST_COUNCIL: {
    id: "FIRST_COUNCIL",
    name: "First Council",
    description: "The classic game. Standard roles — Council Members vs Veiled Agents.",
    specialRoles: [],
  },
  SECRETS_OF_THE_ARCHIVE: {
    id: "SECRETS_OF_THE_ARCHIVE",
    name: "Secrets of the Archive",
    description: "Advanced. One Guardian becomes the Archivist (+1 starting token). One Agent becomes the Whisperer (UNDERMINE costs 0).",
    specialRoles: ["ARCHIVIST", "WHISPERER"],
  },
};

module.exports = { ROLES, PRESETS };
