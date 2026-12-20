import React from "react";
import { useGame } from "../GameContext";
import PhaseHeader from "../components/PhaseHeader";
import PlayerRoster from "../components/PlayerRoster";

export default function AccusationScreen() {
  const { room, me, emit, myId } = useGame();
  const myAccusation = room?.myAccusation;
  const locked = me?.accusationLocked ?? false;
  const lockedCount = room?.players?.filter((p) => p.accusationLocked).length ?? 0;
  const totalCount = room?.players?.filter((p) => p.connected).length ?? 0;
  const otherPlayers = room?.players?.filter((p) => p.id !== myId) ?? [];

  function selectTarget(id) {
    if (locked) return;
    emit("submit_accusation", { targetId: id || null });
  }

  function lock() {
    if (locked) return;
    emit("lock_accusation");
  }

  return (
    <div className="screen">
      <PhaseHeader room={room} />

      <div className="card card-gold" style={{ marginBottom: 16, textAlign: "center" }}>
        <h2 style={{ marginBottom: 8 }}>Cast Your Vote</h2>
        <p className="text-muted" style={{ fontSize: 14 }}>
          Name your suspect or abstain. A unique majority (≥ half the council) is needed to accuse.
        </p>
      </div>

      <div className="card flex-col" style={{ marginBottom: 16 }}>
        <select
          className="suspect-select"
          value={myAccusation ?? ""}
          onChange={(e) => selectTarget(e.target.value || null)}
          disabled={locked}
        >
          <option value="">— Abstain —</option>
          {otherPlayers.map((p) => (
            <option key={p.id} value={p.id}>{p.emoji} {p.name}</option>
          ))}
        </select>

        <div className="lock-bar">
          <span>{lockedCount}/{totalCount} locked</span>
          <div className="spacer" />
          <button
            className="btn btn-primary"
            onClick={lock}
            disabled={locked}
          >
            {locked ? "✓ Vote cast" : "Cast Vote"}
          </button>
        </div>
      </div>

      <PlayerRoster players={room.players} myId={myId} showLock lockField="accusationLocked" />
    </div>
  );
}
