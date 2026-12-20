import React from "react";
import { useCountdown } from "../useCountdown";

const PHASE_LABELS = {
  CRISIS_REVEAL: "Crisis",
  DEBATE: "Debate",
  POLICY_VOTE: "Vote",
  INFLUENCE: "Influence",
  RESOLUTION: "Resolution",
  FINAL_DEBATE: "Final Council",
  ACCUSATION: "Accusation",
};

export default function PhaseHeader({ room }) {
  const remaining = useCountdown(room?.deadlineAt ?? null);
  const chapter = room?.chapterIndex ?? 0;
  const phase = room?.phase ?? "";
  const label = PHASE_LABELS[phase] ?? phase;

  return (
    <div className="phase-header">
      <span className="phase-chapter">Chapter {Math.min(chapter + 1, 4)}</span>
      <span className="phase-name">{label}</span>
      {remaining != null && (
        <span className={`phase-timer${remaining <= 10 ? " urgent" : ""}`}>{remaining}s</span>
      )}
    </div>
  );
}
