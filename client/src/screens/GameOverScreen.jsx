import React from "react";
import { useGame } from "../GameContext";
import MeterBars from "../components/MeterBars";
import { ROLES } from "../roles";
import AdBanner from "../components/AdBanner";
import { AD_SLOTS } from "../adConfig";

export default function GameOverScreen() {
  const { room, me, emit } = useGame();
  const winner = room?.gameWinner;
  const guardianWin = winner === "GUARDIANS";
  const accusation = room?.accusationResult;
  const finalRoles = room?.finalRoles ?? [];
  const log = room?.chapterLog ?? [];

  function playAgain() { emit("play_again"); }

  function deltaStr(v) {
    if (v > 0) return `+${v}`;
    return `${v}`;
  }

  return (
    <div className="screen">
      <div className={`outcome-banner outcome-banner--${guardianWin ? "guardians" : "agents"}`}>
        <div className={`outcome-winner${guardianWin ? "" : " outcome-winner--agents"}`}>
          {guardianWin ? "⚔️ Guardians Prevail" : "🕵️ Agents Triumph"}
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 6 }}>
          {guardianWin
            ? `Stability reached ${room?.stability} — Aurelia endures.`
            : room?.discord >= 5
            ? "Discord overwhelmed the city before the Final Council."
            : `Stability was only ${room?.stability} — the city falls to shadow.`}
        </p>
      </div>

      <MeterBars stability={room?.stability} discord={room?.discord} />

      {/* Accusation result */}
      {accusation && (
        <div className="accusation-result" style={{ marginBottom: 16 }}>
          <div className="section-title">The Accusation</div>
          {accusation.accusedId ? (
            <>
              <div className="accused-name">{accusation.accusedName}</div>
              <p className="text-muted" style={{ fontSize: 13 }}>
                Received {accusation.votes} vote{accusation.votes !== 1 ? "s" : ""} ·{" "}
                Was a <strong style={{ color: accusation.accusedFaction === "AGENT" ? "var(--agent)" : "var(--guardian)" }}>
                  {accusation.accusedFaction === "AGENT" ? "Veiled Agent" : "Guardian"}
                </strong>
                {" "} · Stability {deltaStr(accusation.stabilityChange)}
              </p>
            </>
          ) : (
            <p className="text-muted" style={{ fontSize: 14 }}>
              No valid accusation was made. {accusation.votes > 0 ? `Highest vote: ${accusation.votes}.` : "All abstained."}
            </p>
          )}
        </div>
      )}

      {/* Role reveal */}
      {finalRoles.length > 0 && (
        <>
          <div className="section-title">True Allegiances</div>
          <div className="role-reveal-list" style={{ marginBottom: 16 }}>
            {finalRoles.map((r) => {
              const role = ROLES[r.roleId] ?? (r.faction === "GUARDIAN" ? ROLES.COUNCIL_MEMBER : ROLES.VEILED_AGENT);
              return (
                <div key={r.id} className={`role-item role-item--${r.faction?.toLowerCase()}`}>
                  <span style={{ fontSize: 18 }}>{r.emoji}</span>
                  <span className="role-item-name">{r.name}</span>
                  <span className={`role-item-faction role-item-faction--${r.faction?.toLowerCase()}`}>
                    {role.icon} {role.name}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Chapter log */}
      {log.length > 0 && (
        <>
          <div className="section-title">Chronicle of Crises</div>
          <div className="flex-col" style={{ marginBottom: 16 }}>
            {log.map((entry) => (
              <div key={entry.chapterIndex} className="chapter-log-item">
                <div className="log-crisis-name">
                  Ch.{entry.chapterIndex + 1} — {entry.crisisName}
                </div>
                <div className="log-row">
                  <span className={`log-tag log-tag--${entry.outcome.toLowerCase()}`}>{entry.outcome}</span>
                  {entry.winningPolicy ? <span>Policy {entry.winningPolicy}</span> : <span>No policy</span>}
                  <span style={{ marginLeft: "auto", color: "var(--gold)", fontSize: 12 }}>
                    Stab {deltaStr(entry.actualStabilityChange ?? 0)} / Disc {deltaStr(entry.actualDiscordChange ?? 0)}
                  </span>
                </div>
                {entry.publicActionCounts && (
                  <div className="action-breakdown" style={{ marginTop: 6 }}>
                    <span className="action-chip">⬆ {entry.publicActionCounts.SUPPORT}</span>
                    <span className="action-chip">⚡ {entry.publicActionCounts.SURGE}</span>
                    <span className="action-chip">◦ {entry.publicActionCounts.RESERVE}</span>
                    <span className="action-chip" style={{ color: "var(--agent)" }}>⬇ {entry.publicActionCounts.UNDERMINE}</span>
                    <span className="action-chip">Effort: {entry.effort}</span>
                  </div>
                )}
                {entry.individualVotes && (
                  <details style={{ marginTop: 6 }}>
                    <summary style={{ cursor: "pointer", fontSize: 12, color: "var(--gold-dim)" }}>Ballots</summary>
                    <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                      {entry.individualVotes.map((v, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                          <span style={{ color: "var(--text-muted)" }}>{v.name}</span>
                          <span style={{ fontWeight: 600, color: v.vote === "A" ? "var(--guardian)" : v.vote === "B" ? "var(--gold)" : "var(--text-faint)" }}>
                            {v.vote === "ABSTAIN" ? "—" : v.vote}
                          </span>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
                {entry.individualActions && (
                  <details style={{ marginTop: 4 }}>
                    <summary style={{ cursor: "pointer", fontSize: 12, color: "var(--gold-dim)" }}>Influence actions</summary>
                    <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                      {entry.individualActions.map((a, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                          <span style={{ color: "var(--text-muted)" }}>{a.name}</span>
                          <span style={{ fontWeight: 600, color: a.action === "UNDERMINE" ? "var(--agent)" : a.action === "SURGE" ? "var(--gold)" : "var(--text-muted)" }}>
                            {a.action}
                          </span>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      <AdBanner slot={AD_SLOTS.RESULTS_BOTTOM} style={{ marginBottom: 16 }} />

      <div className="flex-col">
        {me?.isHost && (
          <button className="btn btn-primary btn-lg btn-full" onClick={playAgain}>Play Again</button>
        )}
        <button className="btn btn-ghost btn-full" onClick={() => { emit("leave_room"); }}>
          Leave
        </button>
      </div>
    </div>
  );
}
