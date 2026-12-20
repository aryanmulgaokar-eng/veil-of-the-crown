import React from "react";
import { useGame } from "../GameContext";
import MeterBars from "../components/MeterBars";
import PhaseHeader from "../components/PhaseHeader";
import PlayerRoster from "../components/PlayerRoster";
import ChatDrawer from "../components/ChatDrawer";

export default function VoteScreen() {
  const { room, me, emit, myId } = useGame();
  const crisis = room?.currentCrisis;
  const myVote = room?.myVote;
  const locked = me?.voteLocked ?? false;
  const lockedCount = room?.players?.filter((p) => p.voteLocked).length ?? 0;
  const totalCount = room?.players?.filter((p) => p.connected).length ?? 0;

  function vote(v) {
    if (locked) return;
    emit("submit_vote", { vote: v });
  }

  function lock() {
    if (locked) return;
    emit("lock_vote");
  }

  return (
    <div className="screen">
      <PhaseHeader room={room} />
      <MeterBars stability={room.stability} discord={room.discord} />

      {crisis && (
        <div className="card card-gold" style={{ marginBottom: 16 }}>
          <div className="crisis-name" style={{ fontSize: "1.2rem" }}>{crisis.name}</div>
          <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>
            Vote for a policy, or abstain. The majority wins.
          </p>
        </div>
      )}

      <div className="vote-options">
        {["A", "B", "ABSTAIN"].map((v) => (
          <button
            key={v}
            className={`vote-btn${myVote === v ? ` selected-${v.toLowerCase()}` : ""}`}
            onClick={() => vote(v)}
            disabled={locked}
          >
            {v === "ABSTAIN" ? "Abstain" : `Policy ${v}`}
          </button>
        ))}
      </div>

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

      <PlayerRoster players={room.players} myId={myId} showLock lockField="voteLocked" />
      <ChatDrawer />
    </div>
  );
}
