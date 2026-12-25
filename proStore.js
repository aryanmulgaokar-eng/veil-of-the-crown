const crypto = require("crypto");

const proTokens = new Map(); // token → { status, expires }

function isProToken(token) {
  if (!token || typeof token !== "string") return false;
  const entry = proTokens.get(token);
  return entry?.status === "active" && entry.expires > Date.now();
}

function activateToken(token) {
  proTokens.set(token, { status: "active", expires: Date.now() + 32 * 24 * 60 * 60 * 1000 });
}

function createPendingToken() {
  const token = crypto.randomBytes(16).toString("hex");
  proTokens.set(token, { status: "pending", expires: Date.now() + 2 * 60 * 60 * 1000 });
  return token;
}

module.exports = { isProToken, activateToken, createPendingToken };
