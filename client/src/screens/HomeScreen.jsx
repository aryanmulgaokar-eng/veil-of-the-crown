import React, { useState } from "react";
import { useGame } from "../GameContext";

function HowToPlayModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2>How to Play</h2>
        <h3>The City of Aurelia</h3>
        <p>
          Aurelia faces four political crises. The council must work together to resolve them —
          but some among you are <strong style={{ color: "var(--agent)" }}>Veiled Agents</strong> who want
          the city to fall.
        </p>
        <h3>Factions</h3>
        <p>
          <span style={{ color: "var(--guardian)" }}>Guardians</span> need Stability to reach 8 by the end.
          <br />
          <span style={{ color: "var(--agent)" }}>Veiled Agents</span> win if Discord reaches 5 at any point,
          or Stability stays below 8 after the final vote.
        </p>
        <h3>Each Chapter</h3>
        <p>
          1. Read the <strong>crisis</strong> and its two policy options.<br />
          2. <strong>Debate</strong> openly — make promises, build alliances.<br />
          3. <strong>Vote</strong> for Policy A, Policy B, or Abstain. The majority wins.<br />
          4. <strong>Secretly spend influence</strong>: Support (+1 effort), Surge (+2 effort),
          Reserve (save tokens), or Undermine (+1 disruption).<br />
          5. <strong>Resolution</strong>: If effort ≥ threshold, the policy succeeds.
          Otherwise it fails. No winning vote = stall.
        </p>
        <h3>Influence Tokens</h3>
        <p>
          You start with 4 tokens. SUPPORT costs 1, SURGE costs 2, UNDERMINE costs 1, RESERVE is free.
          You gain 1 token after chapters 1–3.
        </p>
        <h3>The Final Council</h3>
        <p>
          After chapter 4, the council accuses a suspect. A unique majority accusation is needed.
          Catching an Agent: Stability +2. Wrongly accusing a Guardian: Stability −1.
        </p>
        <button className="btn btn-primary mt-16" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}

export default function HomeScreen() {
  const { emit, errorMsg, setErrorMsg } = useGame();
  const [view, setView] = useState("home"); // 'home' | 'join' | 'create'
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("🎭");
  const [code, setCode] = useState("");
  const [showHow, setShowHow] = useState(false);

  const EMOJIS = ["🎭","🦅","🐺","🦁","🐉","⚔️","🛡️","🌙","🌿","🔱","🌊","🗡️"];

  function create() {
    const n = name.trim();
    if (!n) return setErrorMsg("Enter your name");
    emit("create_room", { playerName: n, emoji });
  }

  function join() {
    const n = name.trim();
    const c = code.trim().toUpperCase();
    if (!n) return setErrorMsg("Enter your name");
    if (!c) return setErrorMsg("Enter room code");
    emit("join_room", { roomCode: c, playerName: n, emoji });
  }

  return (
    <div className="screen">
      <div className="home-hero">
        <div className="home-crown">👑</div>
        <h1 className="home-title">Veil of the Crown</h1>
        <p className="home-tagline">Political intrigue. Secret influence. The final verdict.</p>
      </div>

      {errorMsg && (
        <div className="error-banner" style={{ marginBottom: 12 }}>
          {errorMsg}
          <button className="btn btn-sm btn-ghost" style={{ marginLeft: 10 }} onClick={() => setErrorMsg(null)}>✕</button>
        </div>
      )}

      {view === "home" && (
        <div className="home-actions">
          <button className="btn btn-primary btn-lg btn-full" onClick={() => setView("create")}>Create Room</button>
          <button className="btn btn-secondary btn-lg btn-full" onClick={() => setView("join")}>Join Room</button>
          <button className="btn btn-ghost btn-full" onClick={() => setShowHow(true)}>How to Play</button>
        </div>
      )}

      {(view === "create" || view === "join") && (
        <div className="card flex-col" style={{ maxWidth: 360 }}>
          <h3>{view === "create" ? "Create Room" : "Join Room"}</h3>

          <div>
            <label className="text-muted" style={{ display: "block", marginBottom: 6 }}>Your name</label>
            <input
              placeholder="Your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              onKeyDown={(e) => e.key === "Enter" && (view === "create" ? create() : join())}
            />
          </div>

          <div>
            <label className="text-muted" style={{ display: "block", marginBottom: 6 }}>Choose an emblem</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  className="btn"
                  style={{
                    fontSize: 22, padding: "6px 10px",
                    border: `2px solid ${emoji === e ? "var(--gold)" : "var(--border)"}`,
                    background: emoji === e ? "var(--gold-faint)" : "var(--surface-raised)",
                  }}
                  onClick={() => setEmoji(e)}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {view === "join" && (
            <div>
              <label className="text-muted" style={{ display: "block", marginBottom: 6 }}>Room code</label>
              <input
                placeholder="XXXXX"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={5}
                style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}
                onKeyDown={(e) => e.key === "Enter" && join()}
              />
            </div>
          )}

          <div className="flex-row">
            <button className="btn btn-ghost" onClick={() => { setView("home"); setErrorMsg(null); }}>Back</button>
            <div className="spacer" />
            <button className="btn btn-primary" onClick={view === "create" ? create : join}>
              {view === "create" ? "Create" : "Join"}
            </button>
          </div>
        </div>
      )}

      {showHow && <HowToPlayModal onClose={() => setShowHow(false)} />}
    </div>
  );
}
