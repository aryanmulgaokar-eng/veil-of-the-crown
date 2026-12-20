import React, { useState } from "react";
import { useGame } from "../GameContext";

const OUTCOME_LABELS = { SUCCESS: "Passed", FAILURE: "Failed", STALL: "Stalled" };
const VOTE_COLORS = { A: "var(--guardian)", B: "var(--gold)", ABSTAIN: "var(--text-faint)" };

export default function EvidenceBoard() {
  const { room } = useGame();
  const [open, setOpen] = useState(false);

  const log = room?.chapterLog ?? [];
  if (log.length === 0) return null;

  return (
    <div className="evidence-board">
      <div className="evidence-header" onClick={() => setOpen((o) => !o)}>
        <span className="evidence-title">Chapter Record</span>
        <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 11 }}>{log.length} chapter{log.length !== 1 ? "s" : ""}</span>
          <span>{open ? "▴" : "▾"}</span>
        </span>
      </div>
      <div className={`evidence-body${open ? " open" : ""}`}>
        {log.map((ch, i) => (
          <div key={i} className="evidence-chapter">
            <div className="evidence-ch-title">
              Ch.{ch.chapterIndex + 1}: {ch.crisisName}
              <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 400, color: ch.outcome === "SUCCESS" ? "var(--success)" : ch.outcome === "FAILURE" ? "var(--agent)" : "var(--gold)" }}>
                {OUTCOME_LABELS[ch.outcome] ?? ch.outcome}
                {ch.winningPolicy ? ` (Policy ${ch.winningPolicy})` : ""}
              </span>
            </div>
            {ch.individualVotes && ch.individualVotes.length > 0 && (
              <div className="evidence-row">
                <span style={{ color: "var(--text-faint)", fontSize: 11 }}>Votes:</span>
                <div className="evidence-vote-list">
                  {ch.individualVotes.map((v, j) => (
                    <span
                      key={j}
                      className="evidence-vote-chip"
                      style={{ color: VOTE_COLORS[v.vote] ?? "var(--text-muted)" }}
                    >
                      {v.name}: {v.vote ?? "—"}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {ch.publicActionCounts && (
              <div className="evidence-row">
                <span style={{ color: "var(--text-faint)", fontSize: 11 }}>Influence:</span>
                {Object.entries(ch.publicActionCounts)
                  .filter(([, n]) => n > 0)
                  .map(([k, n]) => (
                    <span key={k} className="evidence-vote-chip">{k} ×{n}</span>
                  ))}
              </div>
            )}
            <div className="evidence-row" style={{ fontSize: 11 }}>
              <span>Stability: {ch.stabilityBefore} → {ch.stabilityBefore + (ch.actualStabilityChange ?? ch.stabilityChange ?? 0)}</span>
              <span>Discord: {ch.discordBefore} → {ch.discordBefore + (ch.actualDiscordChange ?? ch.discordChange ?? 0)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
