export const AD_CLIENT = "ca-pub-9132242590635281";

export const AD_SLOTS = {
  HOME_BOTTOM:    "REPLACE_WITH_SLOT_ID",
  RESULTS_BOTTOM: "REPLACE_WITH_SLOT_ID",
};

const hasRealSlots = Object.values(AD_SLOTS).some((s) => !s.includes("REPLACE"));
export const ADS_ENABLED = !AD_CLIENT.includes("REPLACE") && hasRealSlots;
