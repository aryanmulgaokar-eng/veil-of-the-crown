const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const { activateToken, createPendingToken, isProToken } = require("./proStore");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

const registerHandlers = require("./socketHandlers");
registerHandlers(io);

const PORT = process.env.PORT || 3001;
const isProd = process.env.NODE_ENV === "production";

// Track verified Stripe sessions so the same session can't generate multiple tokens
const paidSessionTokens = new Map(); // sessionId → token

app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_CROWNZY_PRICE_ID;
  if (!stripeKey || !priceId) return res.status(500).json({ error: "Stripe not configured" });

  try {
    const stripe = require("stripe")(stripeKey);
    const origin = process.env.SITE_URL || req.get("origin") || (isProd ? "https://crownzy.io" : `http://localhost:${PORT}`);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/?session={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/`,
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    res.status(500).json({ error: "Failed to create checkout session" });
  }
});

// Called by client after Stripe redirect — verifies payment directly with Stripe
app.post("/verify-pro", async (req, res) => {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) return res.status(503).json({ error: "Payments not configured" });

  const { sessionId } = req.body ?? {};
  if (!sessionId) return res.status(400).json({ error: "sessionId required" });

  // If this session was already verified, return the same token
  if (paidSessionTokens.has(sessionId)) {
    return res.json({ isPro: true, token: paidSessionTokens.get(sessionId) });
  }

  try {
    const stripe = require("stripe")(stripeKey);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.status !== "complete" || session.payment_status !== "paid") {
      return res.status(402).json({ error: "Payment not complete" });
    }
    const token = createPendingToken();
    activateToken(token);
    paidSessionTokens.set(sessionId, token);
    res.json({ isPro: true, token });
  } catch (err) {
    console.error("Stripe verify error:", err);
    res.status(500).json({ error: "Could not verify payment" });
  }
});

// Called on subsequent visits to check a cached token
app.get("/verify-pro", (req, res) => {
  const token = req.query.token;
  res.json({ isPro: isProToken(token) });
});

if (isProd) {
  const clientDist = path.join(__dirname, "client", "dist");
  app.use(express.static(clientDist));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  app.get("/", (req, res) => res.send("Crownzy dev server running"));
}

server.listen(PORT, () => {
  console.log(`Crownzy listening on :${PORT}`);
});
