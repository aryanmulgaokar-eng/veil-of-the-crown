import React from "react";

export default function MeterBars({ stability, discord }) {
  const stabPct = (stability / 12) * 100;
  const discPct = (discord / 5) * 100;
  const goalPct = (8 / 12) * 100;
  const discWarn = discord >= 3;

  return (
    <div className="meters">
      <div className="meter-row">
        <span className="meter-label">Stability</span>
        <div className="meter-track">
          <div className="meter-fill meter-fill--stab" style={{ width: `${stabPct}%` }} />
          <div className="meter-goal-tick" style={{ left: `${goalPct}%` }} title="Win threshold: 8" />
        </div>
        <span className="meter-value">{stability}/12</span>
      </div>
      <div className="meter-row">
        <span className="meter-label">Discord</span>
        <div className="meter-track">
          <div
            className={`meter-fill meter-fill--disc${discWarn ? " warn" : ""}`}
            style={{ width: `${discPct}%` }}
          />
        </div>
        <span className="meter-value" style={{ color: discWarn ? "var(--warn)" : undefined }}>{discord}/5</span>
      </div>
    </div>
  );
}
