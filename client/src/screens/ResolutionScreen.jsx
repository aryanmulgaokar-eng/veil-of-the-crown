import React from "react";
import { useGame } from "../GameContext";
import MeterBars from "../components/MeterBars";
import PhaseHeader from "../components/PhaseHeader";

export default function ResolutionScreen() {
  const { room } = useGame();
  const log = room?.chapterLog ?? [];
  const latest = log[log.length - 1];
  const counts = latest?.publicActionCounts; // null when stall (no influence phase)
  const outcome = latest?.outcome ?? "STALL";
  const crisis = room?.currentCrisis;
  const winningPolicy = room?.winningPolicy ?? latest?.winningPolicy;

  const effort = latest?.effort;
  const totalSupport = latest?.totalSupport;
  const totalDisruption = latest?.totalDisruption;
  const stabilityChange = latest?.actualStabilityChange ?? 0;
  const discordChange = latest?.actualDiscordChange ?? 0;

  function deltaStr(v) {
    if (v > 0) return `+${v}`;
    return `${v}`;
  }

  const prevLog = log.length >= 2 ? log.slice(0, -1) : [];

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
        {winningPolicy && crisis && outcome !== "STALL" && (
          <div style={{ fontSize: 14, color: "var(--text-muted)" }}>
            Policy {winningPolicy}: {winningPolicy === "A" ? crisis.policyA?.title : crisis.policyB?.title}
          </div>
        )}
        {outcome === "STALL" && (
          <div style={{ fontSize: 14, color: "var(--text-muted)" }}>
            No policy passed — no influence phase occurred
          </div>
        )}
        {outcome !== "STALL" && effort != null && (
          <div className="effort-line">
            Effort: {effort} (Support {totalSupport} − Disruption {totalDisruption})
          </div>
        )}
        <div className="delta-row">
          <span className="delta-stab">
            Stability {deltaStr(stabilityChange)}
            {latest?.nominalStabilityChange !== stabilityChange && (
              <span style={{ fontSize: 11, color: "var(--text-faint)", marginLeft: 4 }}>
                (capped)
              </span>
            )}
          </span>
          <span className="delta-disc">
            Discord {deltaStr(discordChange)}
            {latest?.nominalDiscordChange !== discordChange && (
              <span style={{ fontSize: 11, color: "var(--text-faint)", marginLeft: 4 }}>
                (capped)
              </span>
            )}
          </span>
        </div>
        <div style={{ fontSize: 12, color: "var(--text-faint)" }}>
          {room.stability}/12 Stability · {room.discord}/5 Discord
        </div>
      </div>

      {/* Vote tally */}
      {room.publicVoteTally && (
        <div className="card" style={{ marginTop: 14 }}>
          <div className="text-muted" style={{ fontSize: 12, marginBottom: 8, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Public Vote
          </div>
          <div className="action-breakdown" style={{ marginBottom: 8 }}>
            <span className="action-chip" style={{ color: "var(--guardian)" }}>A ×{room.publicVoteTally.A}</span>
            <span className="action-chip" style={{ color: "var(--gold)" }}>B ×{room.publicVoteTally.B}</span>
            <span className="action-chip">Abstain ×{room.publicVoteTally.abstain}</span>
          </div>
          {latest?.individualVotes && (
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {latest.individualVotes.map((v, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "var(--text-muted)" }}>{v.name}</span>
                  <span style={{
                    fontWeight: 600,
                    color: v.vote === "A" ? "var(--guardian)" : v.vote === "B" ? "var(--gold)" : "var(--text-faint)"
                  }}>
                    {v.vote}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Influence breakdown */}
      {counts && (
        <div className="card" style={{ marginTop: 10 }}>
          <div className="text-muted" style={{ fontSize: 12, marginBottom: 8, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Influence actions
          </div>
          <div className="action-breakdown">
            <span className="action-chip">⬆ Support ×{counts.SUPPORT ?? 0}</span>
            <span className="action-chip">⚡ Surge ×{counts.SURGE ?? 0}</span>
            <span className="action-chip">◦ Reserve ×{counts.RESERVE ?? 0}</span>
            <span className="action-chip" style={{ color: "var(--agent)" }}>⬇ Undermine ×{counts.UNDERMINE ?? 0}</span>
          </div>
          <p style={{ fontSize: 12, color: "var(--text-faint)", marginTop: 6 }}>
            Aggregate counts only — individual choices revealed at game end.
          </p>
        </div>
      )}

      {/* Chapter history */}
      {prevLog.length > 0 && (
        <div style={{ width: "100%", marginTop: 14 }}>
          <div className="section-title" style={{ fontSize: "1rem", marginBottom: 8 }}>Chapter History</div>
          <div className="flex-col">
            {prevLog.map((entry) => (
              <div key={entry.chapterIndex} className="chapter-log-item">
                <div className="log-crisis-name">Ch.{entry.chapterIndex + 1} — {entry.crisisName}</div>
                <div className="log-row">
                  <span className={`log-tag log-tag--${entry.outcome.toLowerCase()}`}>{entry.outcome}</span>
                  {entry.winningPolicy ? <span>Policy {entry.winningPolicy}</span> : <span>Stall</span>}
                  <span style={{ marginLeft: "auto", fontSize: 12 }}>
                    Stab {deltaStr(entry.actualStabilityChange ?? 0)} / Disc {deltaStr(entry.actualDiscordChange ?? 0)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-muted text-center mt-16" style={{ fontSize: 13 }}>Advancing automatically…</p>
    </div>
  );
}
