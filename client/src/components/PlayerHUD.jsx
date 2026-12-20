import React, { useState } from "react";
import { useGame } from "../GameContext";

export default function PlayerHUD() {
  const { room, me } = useGame();
  const [showCard, setShowCard] = useState(false);

  if (!room || !me || room.phase === "LOBBY" || room.phase === "DEAL" || room.phase === "ENDED") return null;

  const faction = room.myFaction;
  const tokens = room.myTokens ?? 0;
  const teammates = room.agentTeammates ?? [];
  const isAgent = faction === "AGENT";

  return (
    <>
      <div className="player-hud">
        <button
          className={`hud-faction hud-faction--${faction?.toLowerCase() ?? "guardian"}`}
          onClick={() => setShowCard((v) => !v)}
          title="Click to view your role"
        >
          {isAgent ? "🕵️" : "⚔️"} {isAgent ? "Agent" : "Guardian"}
        </button>
        <div className="hud-tokens">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`token-pip${i < tokens ? "" : " empty"}`} />
          ))}
          <span className="hud-token-count">{tokens}</span>
        </div>
        <span className="hud-chapter">Ch.{Math.min((room.chapterIndex ?? 0) + 1, 4)}/4</span>
      </div>

      {showCard && (
        <div className="modal-overlay" onClick={() => setShowCard(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 360 }}>
            <div className={`role-card role-card--${faction?.toLowerCase()}`} style={{ marginBottom: 16 }}>
              <div className={`role-faction role-faction--${faction?.toLowerCase()}`}>
                {isAgent ? "🕵️ Veiled Agent" : "⚔️ Guardian"}
              </div>
              <p className="role-desc">
                {isAgent
                  ? "Push Discord to 5 or keep Stability below 8 through the Final Council."
                  : "Get Stability to 8 or higher by the end of the Final Council."}
              </p>
              <div className="tokens-row" style={{ marginTop: 8 }}>
                <span>Tokens:</span>
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className={`token-pip${i < tokens ? "" : " empty"}`} />
                ))}
                <span style={{ marginLeft: 4 }}>{tokens} remaining</span>
              </div>
              {isAgent && teammates.length > 0 && (
                <div className="role-teammates" style={{ marginTop: 10 }}>
                  Fellow agent{teammates.length > 1 ? "s" : ""}: {teammates.join(", ")}
                </div>
              )}
            </div>
            <button className="btn btn-primary btn-full" onClick={() => setShowCard(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
