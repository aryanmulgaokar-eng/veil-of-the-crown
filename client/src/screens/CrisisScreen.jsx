import React, { useState } from "react";
import { useGame } from "../GameContext";
import MeterBars from "../components/MeterBars";
import PhaseHeader from "../components/PhaseHeader";
import PlayerRoster from "../components/PlayerRoster";
import ChatDrawer from "../components/ChatDrawer";
import EvidenceBoard from "../components/EvidenceBoard";

function effectStr(val) {
  if (val > 0) return { label: `+${val}`, cls: "pos" };
  if (val < 0) return { label: `${val}`, cls: "neg" };
  return { label: "0", cls: "zero" };
}

function PolicyCard({ policy, label, n, selected }) {
  const L = Math.ceil(n / 2);
  const threshold = policy.threshold === 0 ? L : L + 1;
  const sS = effectStr(policy.successStab);
  const sD = effectStr(policy.successDisc);
  const fS = effectStr(policy.failStab);
  const fD = effectStr(policy.failDisc);

  return (
    <div className={`policy-card${selected ? " selected" : ""}`}>
      <div className="policy-label">Policy {label}</div>
      <div className="policy-title">{policy.title}</div>
      <div className="policy-threshold">Needs {threshold} support</div>
      <div className="policy-effects">
        <div className="effect-row">
          <span className="effect-label">On success:</span>
          <span className={`effect-val ${sS.cls}`}>Stab {sS.label}</span>
          <span className={`effect-val ${sD.cls}`}>Disc {sD.label}</span>
        </div>
        <div className="effect-row">
          <span className="effect-label">On failure:</span>
          <span className={`effect-val ${fS.cls}`}>Stab {fS.label}</span>
          <span className={`effect-val ${fD.cls}`}>Disc {fD.label}</span>
        </div>
      </div>
    </div>
  );
}

export default function CrisisScreen() {
  const { room, me, emit, myId } = useGame();
  const [promise, setPromise] = useState("NONE");

  const crisis = room?.currentCrisis;
  const phase = room?.phase;
  const n = room?.players?.filter((p) => p.connected).length ?? 5;
  const myPromise = room?.myPromise ?? "NONE";
  const isDebate = phase === "DEBATE";

  function savePromise(p) {
    setPromise(p);
    emit("set_promise", { promise: p });
  }

  if (!crisis) return <div className="screen"><p className="text-muted">Loading crisis…</p></div>;

  return (
    <div className="screen screen--with-chat">
      <div className="screen-main">
        <PhaseHeader room={room} />
        <MeterBars stability={room.stability} discord={room.discord} />

        <div className="crisis-card" style={{ marginBottom: 16 }}>
          <div className="crisis-name">{crisis.name}</div>
          <div className="crisis-narrative">{crisis.narrative}</div>
          <div className="policy-row">
            <PolicyCard policy={crisis.policyA} label="A" n={n} />
            <PolicyCard policy={crisis.policyB} label="B" n={n} />
          </div>
        </div>

        {isDebate && (
          <div className="card flex-col" style={{ marginBottom: 16 }}>
            <h3 style={{ fontSize: "1rem" }}>Your pledge (optional)</h3>
            <p className="text-muted" style={{ fontSize: 13 }}>
              Signal your intended influence action. Others can see your promise.
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["NONE", "SUPPORT", "SURGE", "RESERVE", "UNDERMINE"].map((p) => (
                <button
                  key={p}
                  className="btn btn-sm"
                  style={{
                    borderColor: myPromise === p ? "var(--gold)" : "var(--border)",
                    background: myPromise === p ? "var(--gold-faint)" : "var(--surface-raised)",
                    color: p === "UNDERMINE" ? "var(--agent)" : myPromise === p ? "var(--gold)" : "var(--text-muted)",
                  }}
                  onClick={() => savePromise(p)}
                >
                  {p === "NONE" ? "No pledge" : p}
                </button>
              ))}
            </div>
          </div>
        )}

        <EvidenceBoard />
        <PlayerRoster players={room.players} myId={myId} />
        <div className="chat-spacer" />
      </div>
      <ChatDrawer defaultOpen={isDebate} />
    </div>
  );
}
