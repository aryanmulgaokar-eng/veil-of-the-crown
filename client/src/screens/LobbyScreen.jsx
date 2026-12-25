import React, { useState } from "react";
import { useGame } from "../GameContext";
import ChatDrawer from "../components/ChatDrawer";
import { PRESETS } from "../roles";
import SubscribeButton from "../components/SubscribeButton";

const FACTION_DIST = {5:"4G / 1A", 6:"4G / 2A", 7:"5G / 2A", 8:"6G / 2A", 9:"6G / 3A", 10:"7G / 3A"};
const SHADOW_DIST  = {5:"3G / 2A", 6:"3G / 3A", 7:"4G / 3A", 8:"5G / 3A", 9:"5G / 4A", 10:"6G / 4A"};

export default function LobbyScreen() {
  const { room, me, emit, leaveRoom, errorMsg, setErrorMsg, isPro } = useGame();
  const [copied, setCopied] = useState(false);

  const count = room?.players?.filter((p) => p.connected).length ?? 0;
  const maxPlayers = room?.maxPlayers ?? 10;
  const preset = room?.preset ?? "FIRST_COUNCIL";
  const isShadow = preset === "SHADOW_COURT";
  const distMap = isShadow ? SHADOW_DIST : FACTION_DIST;
  const dist = distMap[count] ?? (count < 5 ? `Need ${5 - count} more` : "Full");
  // Readiness: derived from eligible (non-host) connected seats only
  const nonHostPlayers = room?.players?.filter((p) => !p.isHost && p.connected) ?? [];
  const readyCount = nonHostPlayers.filter((p) => p.isReady).length;
  const eligibleCount = nonHostPlayers.length;
  // Start validation
  const isArchive = preset === "SECRETS_OF_THE_ARCHIVE";
  const archiveOk = !isArchive || count >= 6;
  const allReady = eligibleCount > 0 && readyCount === eligibleCount;
  const canStart = count >= 5 && allReady && archiveOk;
  const startHint = count < 5
    ? `Need ${5 - count} more player${5 - count !== 1 ? "s" : ""}`
    : !archiveOk
    ? "Secrets of the Archive needs 6+ players"
    : !allReady
    ? `${eligibleCount - readyCount} player${eligibleCount - readyCount !== 1 ? "s" : ""} not ready`
    : "";

  function copyCode() {
    navigator.clipboard.writeText(room.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function start() { emit("start_game"); }
  function kick(id) { emit("kick_player", { targetId: id }); }
  function toggleReady() { emit("toggle_ready"); }
  function setMax(n) { emit("set_max_players", { max: n }); }
  function setPreset(p) { emit("set_preset", { preset: p }); }

  return (
    <div className="screen">
      <h2 style={{ marginBottom: 20 }}>The Council Chamber</h2>

      <div className="lobby-code">
        <div>
          <div className="code-badge" onClick={copyCode} title="Click to copy">
            {room?.code}
          </div>
          <div className="code-hint">{copied ? "Copied!" : "Tap to copy code"}</div>
        </div>
      </div>

      {errorMsg && (
        <div className="error-banner" style={{ marginBottom: 12 }}>
          {errorMsg}
          <button className="btn btn-sm btn-ghost" style={{ marginLeft: 10 }} onClick={() => setErrorMsg(null)}>✕</button>
        </div>
      )}

      <div className="player-count-note">
        {count} / {maxPlayers} players · Factions: {count >= 5 ? dist : `Need ${5 - count} more`}
      </div>

      {/* Host seat cap control */}
      {me?.isHost && (
        <>
          <div className="seat-cap-row">
            <span className="seat-cap-label">Max players:</span>
            <div className="seat-cap-controls">
              {[5,6,7,8,9,10].map((n) => (
                <button
                  key={n}
                  className={`btn btn-sm${maxPlayers === n ? " btn-primary" : " btn-ghost"}`}
                  onClick={() => setMax(n)}
                  disabled={n < count}
                  title={n < count ? `${count} players in room — kick one first` : ""}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="preset-row">
            <span className="seat-cap-label">Game mode:</span>
            <div className="preset-controls">
              {Object.values(PRESETS).map((p) => {
                const needsSix = p.id === "SECRETS_OF_THE_ARCHIVE" && count < 6;
                const locked = p.isPro && !me?.isPro;
                return (
                  <button
                    key={p.id}
                    className={`btn btn-sm preset-btn${preset === p.id ? " btn-primary" : " btn-ghost"}${locked ? " btn-locked" : ""}`}
                    onClick={() => setPreset(p.id)}
                    disabled={needsSix}
                    title={locked ? "Requires Crownzy Pro" : needsSix ? "Requires 6+ players" : p.description}
                  >
                    {locked && "🔒 "}{p.name}
                  </button>
                );
              })}
            </div>
          </div>
          {preset === "SECRETS_OF_THE_ARCHIVE" && (
            <div className="preset-hint">
              ✦ One Guardian becomes the <strong>Archivist</strong> (+1 token) · One Agent becomes the <strong>Whisperer</strong> (free Undermine)
            </div>
          )}
          {preset === "SHADOW_COURT" && (
            <div className="preset-hint" style={{ borderColor: "var(--agent)", color: "var(--agent)", background: "var(--agent-bg)" }}>
              🕵️ An extra Veiled Agent lurks in the council — faction split shifts, paranoia intensifies
            </div>
          )}
          {!me?.isPro && (
            <div className="pro-lobby-banner">
              <p>
                <strong>👑 Crownzy Pro</strong> — Unlock <strong>Secrets of the Archive</strong> &amp; <strong>Shadow Court</strong> modes, plus exclusive Crown Emblems.
              </p>
              <SubscribeButton className="btn btn-gold btn-sm" />
            </div>
          )}
        </>
      )}
      {!me?.isHost && (
        <div style={{ fontSize: 12, color: "var(--text-faint)", marginBottom: 8 }}>
          Mode: <span style={{ color: "var(--gold-dim)" }}>{PRESETS[preset]?.name ?? preset}</span>
        </div>
      )}

      <div className="roster" style={{ marginBottom: 16 }}>
        {room?.players?.map((p) => (
          <div key={p.id} className={`roster-player${!p.connected ? " roster-player--disconnected" : ""}`}>
            <span className="roster-emoji">{p.emoji}</span>
            <span className="roster-name">
              {p.name}
              {p.id === me?.id ? <span style={{ color: "var(--gold-dim)", fontSize: 11, marginLeft: 4 }}>(you)</span> : null}
            </span>
            {p.isHost && <span className="roster-host">HOST</span>}
            {p.isPro && <span className="roster-pro-badge">PRO</span>}
            {p.isReady && !p.isHost && <span className="roster-ready-badge">Ready</span>}
            {!p.connected && <span className="roster-status" style={{ color: "var(--danger)", fontSize: 11 }}>away</span>}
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
        {/* Non-host ready toggle */}
        {!me?.isHost && (
          <button
            className={`btn btn-lg btn-full${me?.isReady ? " btn-secondary" : " btn-primary"}`}
            onClick={toggleReady}
          >
            {me?.isReady ? "✓ Ready — click to cancel" : "Mark as Ready"}
          </button>
        )}

        {me?.isHost && (
          <>
            <div className="ready-tally">
              {readyCount} of {eligibleCount} player{eligibleCount !== 1 ? "s" : ""} ready
            </div>
            <button
              className="btn btn-primary btn-lg btn-full"
              disabled={!canStart}
              onClick={start}
            >
              {startHint || "Begin the Session"}
            </button>
          </>
        )}

        {!me?.isHost && (
          <p className="text-center text-muted" style={{ fontSize: 13, margin: "4px 0 8px" }}>
            Waiting for the host to begin…
          </p>
        )}
        <button className="btn btn-ghost btn-full" onClick={leaveRoom}>Leave Room</button>
      </div>

      <ChatDrawer />
    </div>
  );
}
