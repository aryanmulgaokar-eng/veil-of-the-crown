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

// Webhook must receive raw body — register before express.json()
app.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_CROWNZY_WEBHOOK_SECRET;
  if (!stripeKey || !webhookSecret) return res.status(500).send("Stripe not configured");

  const stripe = require("stripe")(stripeKey);
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers["stripe-signature"], webhookSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const token = event.data.object.client_reference_id;
    if (token) activateToken(token);
  }

  res.json({ received: true });
});

app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_CROWNZY_PRICE_ID;
  if (!stripeKey || !priceId) return res.status(500).json({ error: "Stripe not configured" });

  try {
    const stripe = require("stripe")(stripeKey);
    const token = createPendingToken();
    const origin = process.env.SITE_URL || req.get("origin") || (isProd ? "https://crownzy.io" : `http://localhost:${PORT}`);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/?proToken=${token}`,
      cancel_url: `${origin}/`,
      client_reference_id: token,
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    res.status(500).json({ error: "Failed to create checkout session" });
  }
});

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
