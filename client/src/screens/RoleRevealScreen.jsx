import React from "react";
import { useGame } from "../GameContext";
import { useCountdown } from "../useCountdown";

export default function RoleRevealScreen() {
  const { room, me, emit } = useGame();
  const remaining = useCountdown(room?.deadlineAt ?? null);

  const faction = room?.myFaction;
  const tokens = room?.myTokens ?? 4;
  const teammates = room?.agentTeammates ?? [];
  const isAgent = faction === "AGENT";

  function ready() { emit("player_ready"); }

  return (
    <div className="screen">
      <div className="role-reveal">
        <h2 style={{ textAlign: "center" }}>Your Role</h2>

        <div className={`role-card role-card--${faction?.toLowerCase() ?? "guardian"}`}>
          <div className={`role-faction role-faction--${faction?.toLowerCase() ?? "guardian"}`}>
            {faction === "GUARDIAN" ? "⚔️ Guardian" : "🕵️ Veiled Agent"}
          </div>

          {faction === "GUARDIAN" && (
            <p className="role-desc">
              You serve Aurelia. Work with the council to push Stability to 8.
              You do not know who the Agents are — trust carefully.
            </p>
          )}

          {faction === "AGENT" && (
            <p className="role-desc">
              You serve disorder. Keep Stability below 8, or push Discord to 5.
              Undermine policies in secret. Appear cooperative.
            </p>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Starting tokens:</span>
            <div style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={`token-pip${i < tokens ? "" : " empty"}`} />
              ))}
            </div>
          </div>

          {isAgent && teammates.length > 0 && (
            <div className="role-teammates">
              Fellow agent{teammates.length > 1 ? "s" : ""}: {teammates.join(", ")}
            </div>
          )}
        </div>

        {remaining != null && (
          <p className="text-muted text-center">Auto-advance in {remaining}s</p>
        )}

        {me?.isReady ? (
          <p className="text-muted text-center" style={{ color: "var(--success)" }}>✓ Ready</p>
        ) : (
          <button className="btn btn-primary btn-lg" onClick={ready}>I understand — ready</button>
        )}

        <div className="card" style={{ maxWidth: 360 }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
            <strong style={{ color: "var(--gold-dim)" }}>Goal recap:</strong>{" "}
            {faction === "GUARDIAN"
              ? "Stability ≥ 8 after the Final Council → Guardians win."
              : "Discord = 5 at any time, or Stability < 8 after the Final Council → Agents win."}
          </p>
        </div>

        <div className="card" style={{ maxWidth: 360 }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
            <strong style={{ color: "var(--gold-dim)" }}>Actions:</strong>{" "}
            SUPPORT (1 token, +1 effort) · SURGE (2 tokens, +2 effort) · RESERVE (free) · UNDERMINE (1 token, +1 disruption)
          </p>
        </div>
      </div>
    </div>
  );
}
