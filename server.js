const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

const registerHandlers = require("./socketHandlers");
registerHandlers(io);

const PORT = process.env.PORT || 3001;
const isProd = process.env.NODE_ENV === "production";

if (isProd) {
  const clientDist = path.join(__dirname, "client", "dist");
  app.use(express.static(clientDist));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  app.get("/", (req, res) => res.send("Veil of the Crown dev server running"));
}

server.listen(PORT, () => {
  console.log(`Veil of the Crown listening on :${PORT}`);
});
