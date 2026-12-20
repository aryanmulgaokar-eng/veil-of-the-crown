import React, { useState } from "react";
import { useGame } from "../GameContext";
import ChatDrawer from "../components/ChatDrawer";

const FACTION_DIST = {5:"4G/1A", 6:"4G/2A", 7:"5G/2A", 8:"6G/2A", 9:"6G/3A", 10:"7G/3A"};

export default function LobbyScreen() {
  const { room, me, emit, leaveRoom, errorMsg, setErrorMsg } = useGame();
  const [copied, setCopied] = useState(false);

  const count = room?.players?.filter((p) => p.connected).length ?? 0;
  const dist = FACTION_DIST[count] ?? (count < 5 ? `Need ${5 - count} more` : "Full");

  function copyCode() {
    navigator.clipboard.writeText(room.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function start() { emit("start_game"); }
  function kick(id) { emit("kick_player", { targetId: id }); }

  return (
    <div className="screen">
      <h2 style={{ marginBottom: 20 }}>The Council Chamber</h2>

      <div className="lobby-code">
        <div>
          <div className="code-badge" onClick={copyCode} title="Click to copy">
            {room?.code}
          </div>
          <div className="code-hint">{copied ? "Copied!" : "Share this code"}</div>
        </div>
      </div>

      {errorMsg && (
        <div className="error-banner" style={{ marginBottom: 12 }}>
          {errorMsg}
          <button className="btn btn-sm btn-ghost" style={{ marginLeft: 10 }} onClick={() => setErrorMsg(null)}>✕</button>
        </div>
      )}

      <div className="player-count-note">
        {count} player{count !== 1 ? "s" : ""} · Factions: {dist}
      </div>

      <div className="roster" style={{ marginBottom: 16 }}>
        {room?.players?.map((p) => (
          <div key={p.id} className={`roster-player${!p.connected ? " roster-player--disconnected" : ""}`}>
            <span className="roster-emoji">{p.emoji}</span>
            <span className="roster-name">
              {p.name}
              {p.id === me?.id ? <span style={{ color: "var(--gold-dim)", fontSize: 11, marginLeft: 4 }}>(you)</span> : null}
            </span>
            {p.isHost && <span className="roster-host">HOST</span>}
            {!p.connected && <span className="roster-status" style={{ color: "var(--danger)", fontSize: 11 }}>disconnected</span>}
            {me?.isHost && p.id !== me?.id && p.connected && (
              <button
                className="btn btn-sm btn-ghost"
                style={{ marginLeft: "auto", padding: "2px 8px", fontSize: 11 }}
                onClick={() => kick(p.id)}
              >
                Kick
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex-col">
        {me?.isHost && (
          <button
            className="btn btn-primary btn-lg btn-full"
            disabled={count < 5}
            onClick={start}
          >
            {count < 5 ? `Need ${5 - count} more players` : "Begin the Session"}
          </button>
        )}
        {!me?.isHost && (
          <p className="text-center text-muted">Waiting for the host to begin…</p>
        )}
        <button className="btn btn-ghost btn-full" onClick={leaveRoom}>Leave Room</button>
      </div>

      <ChatDrawer />
    </div>
  );
}
