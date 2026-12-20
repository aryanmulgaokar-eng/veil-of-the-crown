import React from "react";

export default function PlayerRoster({ players = [], showLock = false, lockField = "voteLocked", myId }) {
  return (
    <div className="roster">
      {players.map((p) => (
        <div
          key={p.id}
          className={`roster-player${p.connected === false ? " roster-player--disconnected" : ""}`}
        >
          <span className="roster-emoji">{p.emoji}</span>
          <span className="roster-name">
            {p.name}
            {p.id === myId ? <span style={{ color: "var(--gold-dim)", fontSize: 11, marginLeft: 4 }}>(you)</span> : null}
          </span>
          {p.isHost && <span className="roster-host">HOST</span>}
          {showLock && (
            <span className={`roster-status ${p[lockField] ? "roster-locked" : ""}`}>
              {p[lockField] ? "✓ locked" : "…"}
            </span>
          )}
          {p.promise && p.promise !== "NONE" && !showLock && (
            <span className="roster-promise">{p.promise.toLowerCase()}</span>
          )}
          {p.connected === false && <span className="roster-status" style={{ color: "var(--danger)", fontSize: 11 }}>disconnected</span>}
        </div>
      ))}
    </div>
  );
}
