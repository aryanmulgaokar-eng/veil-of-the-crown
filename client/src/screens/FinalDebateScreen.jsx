import React from "react";
import { useGame } from "../GameContext";
import MeterBars from "../components/MeterBars";
import PhaseHeader from "../components/PhaseHeader";
import PlayerRoster from "../components/PlayerRoster";
import ChatDrawer from "../components/ChatDrawer";
import EvidenceBoard from "../components/EvidenceBoard";

export default function FinalDebateScreen() {
  const { room, me, emit, myId } = useGame();
  const myAccusation = room?.myAccusation;
  const locked = me?.accusationLocked ?? false;
  const otherPlayers = room?.players?.filter((p) => p.id !== myId) ?? [];

  function selectTarget(id) {
    if (locked) return;
    emit("submit_accusation", { targetId: id || null });
  }

  return (
    <div className="screen screen--with-chat">
      <div className="screen-main">
        <PhaseHeader room={room} />
        <MeterBars stability={room.stability} discord={room.discord} />

        <div className="card card-gold" style={{ marginBottom: 16, textAlign: "center" }}>
          <h2 style={{ marginBottom: 8 }}>The Final Council</h2>
          <p className="text-muted" style={{ fontSize: 14 }}>
            Four crises have passed. Now the council must decide — is there a Veiled Agent among us?
            Debate openly. The accusation vote begins soon.
          </p>
          <div style={{ marginTop: 12, fontSize: 13, color: "var(--text-muted)" }}>
            <span style={{ color: "var(--guardian)" }}>Guardians</span> need Stability ≥ 8.{" "}
            <span style={{ color: "var(--agent)" }}>Agents</span> need Discord = 5 or Stability &lt; 8.
          </div>
          <div style={{ marginTop: 6, fontSize: 13, color: "var(--text-muted)" }}>
            Current Stability: <strong style={{ color: "var(--gold)" }}>{room?.stability}</strong>
          </div>
        </div>

        <div className="card flex-col" style={{ marginBottom: 16 }}>
          <h3 style={{ fontSize: "1rem" }}>Nominate a suspect (optional)</h3>
          <p className="text-muted" style={{ fontSize: 13 }}>
            Your tentative pick before the accusation vote. You can change it.
          </p>
          <select
            className="suspect-select"
            value={myAccusation ?? ""}
            onChange={(e) => selectTarget(e.target.value || null)}
            disabled={locked}
          >
            <option value="">— No accusation —</option>
            {otherPlayers.map((p) => (
              <option key={p.id} value={p.id}>{p.emoji} {p.name}</option>
            ))}
          </select>
        </div>

        <EvidenceBoard />
        <PlayerRoster players={room.players} myId={myId} />
        <div className="chat-spacer" />
      </div>
      <ChatDrawer defaultOpen />
    </div>
  );
}
