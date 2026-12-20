// 12 crisis definitions. threshold: 0 = L (ceil(N/2)), 1 = H (L+1)
const CRISES = [
  {
    id: "granaries",
    name: "The Empty Granaries",
    narrative: "The city's food reserves have dwindled dangerously. Merchants hoard grain while citizens queue at empty stalls. The council must act before unrest spreads.",
    policyA: { title: "Distribute Reserves", threshold: 0, successStab: 1, successDisc: -1, failStab: -1, failDisc: 1 },
    policyB: { title: "Open the Trade Gates", threshold: 1, successStab: 2, successDisc: -1, failStab: -1, failDisc: 2 },
  },
  {
    id: "aqueduct",
    name: "The Broken Aqueduct",
    narrative: "A collapse in the main aqueduct has cut water to half the city. Disease follows drought. Citizens are restless and blame the council for years of neglect.",
    policyA: { title: "Patch the Channels", threshold: 0, successStab: 1, successDisc: 0, failStab: -1, failDisc: 1 },
    policyB: { title: "Fund a New Conduit", threshold: 1, successStab: 3, successDisc: 0, failStab: -2, failDisc: 1 },
  },
  {
    id: "festival",
    name: "The Festival Dispute",
    narrative: "Two guilds claim the right to host the city's annual festival. Their quarrel has divided neighborhoods and stoked old grievances. The council must resolve the matter publicly.",
    policyA: { title: "Hold a Modest Festival", threshold: 0, successStab: 1, successDisc: -1, failStab: 0, failDisc: 1 },
    policyB: { title: "Convene a Grand Assembly", threshold: 1, successStab: 2, successDisc: -2, failStab: -1, failDisc: 2 },
  },
  {
    id: "guild_strike",
    name: "The Guild Strike",
    narrative: "The ironworkers' guild has downed tools, demanding fairer pay. The docks are idle, construction halted. Other guilds watch nervously, considering their own grievances.",
    policyA: { title: "Negotiate Compensation", threshold: 0, successStab: 1, successDisc: -1, failStab: -1, failDisc: 1 },
    policyB: { title: "Rebuild the Charter", threshold: 1, successStab: 3, successDisc: 0, failStab: -2, failDisc: 2 },
  },
  {
    id: "harbor",
    name: "The Flooded Harbor",
    narrative: "Autumn storms have battered the harbor walls. Three merchant ships are stranded; cargo rots on the quay. The city's trading season hangs in the balance.",
    policyA: { title: "Restore the Docks", threshold: 0, successStab: 1, successDisc: 0, failStab: -1, failDisc: 1 },
    policyB: { title: "Redirect Merchant Routes", threshold: 1, successStab: 2, successDisc: -1, failStab: -1, failDisc: 2 },
  },
  {
    id: "ledger",
    name: "The Missing Ledger",
    narrative: "The treasury's annual accounts have vanished. Rumours of corruption spread through the market. Without transparency, public trust in the council evaporates.",
    policyA: { title: "Publish an Audit", threshold: 0, successStab: 1, successDisc: -1, failStab: -1, failDisc: 1 },
    policyB: { title: "Reform the Treasury", threshold: 1, successStab: 3, successDisc: -1, failStab: -2, failDisc: 2 },
  },
  {
    id: "lantern",
    name: "The Lantern Shortage",
    narrative: "A cold snap has depleted the city's lamp oil stores. Streets grow dark at night; crime rises with the shadows. Citizens demand the council restore order.",
    policyA: { title: "Ration the Lantern Oil", threshold: 0, successStab: 1, successDisc: 0, failStab: -1, failDisc: 1 },
    policyB: { title: "Convert the Watchtowers", threshold: 1, successStab: 2, successDisc: -1, failStab: -1, failDisc: 2 },
  },
  {
    id: "boundary",
    name: "The Disputed Boundary",
    narrative: "Two districts quarrel over a stretch of land, each claiming ancient rights. Violence has broken out twice this month. Only a formal council ruling can end the feud.",
    policyA: { title: "Send Neutral Surveyors", threshold: 0, successStab: 1, successDisc: -1, failStab: 0, failDisc: 1 },
    policyB: { title: "Negotiate a New Compact", threshold: 1, successStab: 3, successDisc: -1, failStab: -2, failDisc: 1 },
  },
  {
    id: "bridge",
    name: "The Unfinished Bridge",
    narrative: "Construction on the river bridge halted three seasons ago. Commerce between the east and west quarters has collapsed. Citizens cannot afford the ferrymen's inflated fares.",
    policyA: { title: "Reopen the Ferry", threshold: 0, successStab: 1, successDisc: 0, failStab: -1, failDisc: 1 },
    policyB: { title: "Complete the Bridge", threshold: 1, successStab: 3, successDisc: 0, failStab: -2, failDisc: 1 },
  },
  {
    id: "market",
    name: "The Winter Market",
    narrative: "Harsh weather has driven up food prices ahead of winter. Poor families face hunger; wealthier merchants profit from scarcity. The council must intervene before disorder erupts.",
    policyA: { title: "Establish a Price Guarantee", threshold: 0, successStab: 1, successDisc: -1, failStab: -1, failDisc: 1 },
    policyB: { title: "Organize a Winter Convoy", threshold: 1, successStab: 2, successDisc: -2, failStab: -1, failDisc: 2 },
  },
  {
    id: "scholars",
    name: "The Scholars' Petition",
    narrative: "A delegation of scholars demands access to the sealed civic archives, claiming suppressed history fuels rumour and division. The council must decide how much truth to share.",
    policyA: { title: "Open Public Archives", threshold: 0, successStab: 1, successDisc: 0, failStab: 0, failDisc: 1 },
    policyB: { title: "Fund the Civic Academy", threshold: 1, successStab: 2, successDisc: -1, failStab: -2, failDisc: 2 },
  },
  {
    id: "bells",
    name: "The Silent Bells",
    narrative: "The city's alarm bells have been silenced — their ropes cut, their clappers stolen. No one knows who. The council must restore civil order before the next crisis arrives unannounced.",
    policyA: { title: "Repair the Civic Alarms", threshold: 0, successStab: 1, successDisc: -1, failStab: -1, failDisc: 1 },
    policyB: { title: "Establish a New Watch", threshold: 1, successStab: 3, successDisc: 0, failStab: -2, failDisc: 2 },
  },
];

module.exports = { CRISES };
