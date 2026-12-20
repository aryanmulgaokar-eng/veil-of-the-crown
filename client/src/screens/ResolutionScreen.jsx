import React from "react";
import { useGame } from "../GameContext";
import MeterBars from "../components/MeterBars";
import PhaseHeader from "../components/PhaseHeader";

export default function ResolutionScreen() {
  const { room } = useGame();
  const log = room?.chapterLog ?? [];
  const latest = log[log.length - 1];
  const counts = latest?.aggregateActions ?? room?.publicActionCounts ?? {};
  const outcome = latest?.outcome ?? "STALL";
  const winningPolicy = room?.winningPolicy ?? latest?.policy;
  const crisis = room?.currentCrisis;

  const effort = latest?.effort ?? 0;
  const totalSupport = latest?.totalSupport ?? 0;
  const totalDisruption = latest?.totalDisruption ?? 0;
  const stabilityChange = latest?.stabilityChange ?? 0;
  const discordChange = latest?.discordChange ?? 0;

  function deltaStr(v) {
    if (v > 0) return `+${v}`;
    return `${v}`;
  }

  return (
    <div className="screen">
      <PhaseHeader room={room} />
      <MeterBars stability={room.stability} discord={room.discord} />

      {room.discord >= 5 && (
        <div
          className="card"
          style={{ background: "var(--agent-bg)", border: "2px solid var(--agent)", textAlign: "center", marginBottom: 16 }}
        >
          <h2 style={{ color: "var(--agent)", marginBottom: 6 }}>Aurelia Falls</h2>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
            Discord has overwhelmed the city. The Veiled Agents prevail.
          </p>
        </div>
      )}

      <div className={`resolution-outcome ${outcome.toLowerCase()}`}>
        <div className={`outcome-label ${outcome.toLowerCase()}`}>
          {outcome === "SUCCESS" ? "✓ Success" : outcome === "FAILURE" ? "✗ Failure" : "— Stalled"}
        </div>
        {winningPolicy && crisis && (
          <div style={{ fontSize: 14, color: "var(--text-muted)" }}>
            Policy {winningPolicy}: {winningPolicy === "A" ? crisis.policyA?.title : crisis.policyB?.title}
          </div>
        )}
        {outcome !== "STALL" && (
          <div className="effort-line">
            Effort: {effort} (Support {totalSupport} − Disruption {totalDisruption})
          </div>
        )}
        <div className="delta-row">
          <span className="delta-stab">Stability {deltaStr(stabilityChange)}</span>
          <span className="delta-disc">Discord {deltaStr(discordChange)}</span>
        </div>
      </div>

      {Object.keys(counts).length > 0 && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="text-muted" style={{ fontSize: 12, marginBottom: 8, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Actions taken
          </div>
          <div className="action-breakdown">
            <span className="action-chip">⬆ Support ×{counts.SUPPORT ?? 0}</span>
            <span className="action-chip">⚡ Surge ×{counts.SURGE ?? 0}</span>
            <span className="action-chip">◦ Reserve ×{counts.RESERVE ?? 0}</span>
            <span className="action-chip" style={{ color: "var(--agent)" }}>⬇ Undermine ×{counts.UNDERMINE ?? 0}</span>
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: 16 }}>
        <div className="text-muted" style={{ fontSize: 12, marginBottom: 8, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Votes
        </div>
        {room.publicVoteTally && (
          <div className="action-breakdown">
            <span className="action-chip" style={{ color: "var(--guardian)" }}>A ×{room.publicVoteTally.A}</span>
            <span className="action-chip" style={{ color: "var(--gold)" }}>B ×{room.publicVoteTally.B}</span>
            <span className="action-chip">Abstain ×{room.publicVoteTally.abstain}</span>
          </div>
        )}
      </div>

      <p className="text-muted text-center mt-16" style={{ fontSize: 13 }}>Advancing automatically…</p>
    </div>
  );
}
