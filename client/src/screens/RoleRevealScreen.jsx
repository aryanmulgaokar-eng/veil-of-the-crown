import React from "react";
import { useGame } from "../GameContext";
import { useCountdown } from "../useCountdown";
import { ROLES } from "../roles";

export default function RoleRevealScreen() {
  const { room, me, emit } = useGame();
  const remaining = useCountdown(room?.deadlineAt ?? null);

  const faction = room?.myFaction;
  const roleId = room?.myRoleId;
  const tokens = room?.myTokens ?? 4;
  const teammates = room?.agentTeammates ?? [];
  const isAgent = faction === "AGENT";
  const role = ROLES[roleId] ?? (isAgent ? ROLES.VEILED_AGENT : ROLES.COUNCIL_MEMBER);
  const isSpecial = role.ability != null;

  function ready() { emit("player_ready"); }

  return (
    <div className="screen">
      <div className="role-reveal">
        <h2 style={{ textAlign: "center" }}>Your Role</h2>

        <div className={`role-card role-card--${faction?.toLowerCase() ?? "guardian"}`}>
          {isSpecial && (
            <div className="role-special-badge">
              {role.icon} Special Role
            </div>
          )}
          <div className={`role-faction role-faction--${faction?.toLowerCase() ?? "guardian"}`}>
            {role.icon} {role.name}
          </div>

          <p className="role-desc">{role.description}</p>

          {isSpecial && (
            <div className="role-ability-card">
              <div className="role-ability-label">{role.abilityLabel}</div>
              <div className="role-ability-desc">{role.abilityDesc}</div>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Starting tokens:</span>
            <div style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: Math.max(4, tokens) }).map((_, i) => (
                <div key={i} className={`token-pip${i < tokens ? "" : " empty"}`} />
              ))}
            </div>
            {tokens > 4 && <span style={{ fontSize: 12, color: "var(--gold)", fontWeight: 600 }}>+{tokens - 4} bonus</span>}
          </div>

          {isAgent && teammates.length > 0 && (
            <div className="role-teammates">
              Fellow agent{teammates.length > 1 ? "s" : ""}: {teammates.join(", ")}
            </div>
          )}
        </div>

        {remaining != null && (
          <p className="text-muted text-center">Auto-advance in {remaining}s</p>
        )}

        {me?.isReady ? (
          <p className="text-muted text-center" style={{ color: "var(--success)" }}>✓ Ready</p>
        ) : (
          <button className="btn btn-primary btn-lg" onClick={ready}>I understand — ready</button>
        )}

        <div className="card" style={{ maxWidth: 360 }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
            <strong style={{ color: "var(--gold-dim)" }}>Goal recap:</strong>{" "}
            {faction === "GUARDIAN"
              ? "Stability ≥ 8 after the Final Council → Guardians win."
              : "Discord = 5 at any time, or Stability < 8 after the Final Council → Agents win."}
          </p>
        </div>

        <div className="card" style={{ maxWidth: 360 }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
            <strong style={{ color: "var(--gold-dim)" }}>Actions:</strong>{" "}
            SUPPORT (1 token, +1 effort) · SURGE (2 tokens, +2 effort) · RESERVE (free){" "}
            · UNDERMINE ({role.undermineCost === 0 ? "0 tokens (Shadow Network)" : "1 token"}, +1 disruption)
          </p>
        </div>
      </div>
    </div>
  );
}
