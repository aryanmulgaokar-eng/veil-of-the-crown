import React from "react";
import { useGame } from "../GameContext";
import MeterBars from "../components/MeterBars";
import PhaseHeader from "../components/PhaseHeader";
import PlayerRoster from "../components/PlayerRoster";
import ChatDrawer from "../components/ChatDrawer";
import EvidenceBoard from "../components/EvidenceBoard";

const BASE_ACTIONS = [
  { id: "SUPPORT", name: "Support", cost: 1, effect: "+1 Effort", desc: "Add momentum to the winning policy", cls: "support" },
  { id: "SURGE", name: "Surge", cost: 2, effect: "+2 Effort", desc: "A powerful push — spend 2 tokens", cls: "surge" },
  { id: "RESERVE", name: "Reserve", cost: 0, effect: "Save tokens", desc: "Hold your influence for later chapters", cls: "reserve" },
  { id: "UNDERMINE", name: "Undermine", cost: 1, effect: "+1 Disruption", desc: "Sabotage the effort secretly", cls: "undermine" },
];

export default function InfluenceScreen() {
  const { room, me, emit, myId } = useGame();
  const tokens = room?.myTokens ?? 0;
  const myAction = room?.myAction;
  const locked = me?.actionLocked ?? false;
  const undermineCost = room?.myUndermineCost ?? 1;
  const ACTIONS = BASE_ACTIONS.map((a) =>
    a.id === "UNDERMINE" ? { ...a, cost: undermineCost, effect: "+1 Disruption" + (undermineCost === 0 ? " (Shadow Network)" : "") } : a
  );
  const lockedCount = room?.players?.filter((p) => p.actionLocked).length ?? 0;
  const totalCount = room?.players?.filter((p) => p.connected).length ?? 0;
  const winningPolicy = room?.winningPolicy;

  function selectAction(id) {
    if (locked) return;
    emit("submit_action", { action: id });
  }

  function lock() {
    if (locked) return;
    emit("lock_action");
  }

  return (
    <div className="screen screen--with-chat">
      <div className="screen-main">
      <PhaseHeader room={room} />
      <MeterBars stability={room.stability} discord={room.discord} />

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ color: "var(--gold)", fontFamily: "'Crimson Text', serif", fontSize: "1.1rem" }}>
            {winningPolicy ? `Policy ${winningPolicy} advancing` : "Policy outcome unclear"}
          </span>
        </div>
        <p className="text-muted" style={{ fontSize: 13 }}>
          Secretly choose how to spend your influence. Aggregate counts are shown after resolution; individual choices revealed only at game end.
        </p>
      </div>

      <div className="tokens-row" style={{ marginBottom: 12 }}>
        <span>Tokens:</span>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={`token-pip${i < tokens ? "" : " empty"}`} />
        ))}
        <span style={{ marginLeft: 4 }}>{tokens} remaining</span>
      </div>

      <div className="action-grid">
        {ACTIONS.map((a) => {
          const canAfford = tokens >= a.cost;
          return (
            <button
              key={a.id}
              className={`action-card action-card--${a.cls}${myAction === a.id ? " selected" : ""}`}
              onClick={() => selectAction(a.id)}
              disabled={locked || !canAfford}
            >
              <div className={`action-name action-name--${a.cls}`}>{a.name}</div>
              <div className="action-cost">Cost: {a.cost} token{a.cost !== 1 ? "s" : ""} · {a.effect}</div>
              <div className="action-desc">{a.desc}</div>
            </button>
          );
        })}
      </div>

      <div className="lock-bar">
        <span>{lockedCount}/{totalCount} submitted</span>
        <div className="spacer" />
        <button
          className="btn btn-primary"
          onClick={lock}
          disabled={locked || !myAction}
        >
          {locked ? "✓ Submitted" : "Commit Action"}
        </button>
      </div>

      <EvidenceBoard />
      <PlayerRoster players={room.players} myId={myId} showLock lockField="actionLocked" />
      <div className="chat-spacer" />
      </div>
      <ChatDrawer />
    </div>
  );
}
