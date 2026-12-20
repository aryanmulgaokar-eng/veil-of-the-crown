import React from "react";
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

function PolicyVoteCard({ policy, label, n, selected, locked, onClick }) {
  const L = Math.ceil(n / 2);
  const threshold = policy.threshold === 0 ? L : L + 1;
  const sS = effectStr(policy.successStab);
  const sD = effectStr(policy.successDisc);
  const fS = effectStr(policy.failStab);
  const fD = effectStr(policy.failDisc);

  return (
    <button
      className={`policy-card policy-vote-card${selected ? " selected" : ""}`}
      onClick={onClick}
      disabled={locked}
      style={{ width: "100%", textAlign: "left", cursor: locked ? "default" : "pointer" }}
    >
      <div className="policy-label">Policy {label}</div>
      <div className="policy-title">{policy.title}</div>
      <div className="policy-threshold">Needs {threshold} net effort to succeed</div>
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
    </button>
  );
}

export default function VoteScreen() {
  const { room, me, emit, myId } = useGame();
  const crisis = room?.currentCrisis;
  const myVote = room?.myVote;
  const locked = me?.voteLocked ?? false;
  const lockedCount = room?.players?.filter((p) => p.voteLocked).length ?? 0;
  const totalCount = room?.players?.filter((p) => p.connected).length ?? 0;
  const n = totalCount;

  function vote(v) {
    if (locked) return;
    emit("submit_vote", { vote: v });
  }

  function lock() {
    if (locked) return;
    emit("lock_vote");
  }

  return (
    <div className="screen screen--with-chat">
      <div className="screen-main">
        <PhaseHeader room={room} />
        <MeterBars stability={room.stability} discord={room.discord} />

        <p className="text-muted" style={{ fontSize: 13, marginBottom: 12, textAlign: "center" }}>
          A or B with more votes wins. A tie or all-abstain stalls the policy.
        </p>

        {crisis && (
          <div style={{ width: "100%", marginBottom: 14 }}>
            <div className="crisis-name" style={{ fontSize: "1.2rem", marginBottom: 10 }}>{crisis.name}</div>
            <div className="policy-row">
              <PolicyVoteCard
                policy={crisis.policyA}
                label="A"
                n={n}
                selected={myVote === "A"}
                locked={locked}
                onClick={() => vote("A")}
              />
              <PolicyVoteCard
                policy={crisis.policyB}
                label="B"
                n={n}
                selected={myVote === "B"}
                locked={locked}
                onClick={() => vote("B")}
              />
            </div>
            <button
              className={`vote-btn${myVote === "ABSTAIN" ? " selected-abstain" : ""}`}
              style={{ width: "100%", marginTop: 8 }}
              onClick={() => vote("ABSTAIN")}
              disabled={locked}
            >
              Abstain
            </button>
          </div>
        )}

        <div className="lock-bar">
          <span>{lockedCount}/{totalCount} locked</span>
          <div className="spacer" />
          <button
            className="btn btn-primary"
            onClick={lock}
            disabled={locked || !myVote}
          >
            {locked ? "✓ Locked in" : "Lock Vote"}
          </button>
        </div>

        <EvidenceBoard />
        <PlayerRoster players={room.players} myId={myId} showLock lockField="voteLocked" />
        <div className="chat-spacer" />
      </div>
      <ChatDrawer />
    </div>
  );
}
