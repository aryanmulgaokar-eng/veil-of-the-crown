import React, { useState } from "react";
import { useGame } from "../GameContext";
import PrivacyModal from "../components/PrivacyModal";
import TermsModal from "../components/TermsModal";
import SubscribeButton from "../components/SubscribeButton";
import AdBanner from "../components/AdBanner";
import { AD_SLOTS } from "../adConfig";

function HowToPlayModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2>How to Play</h2>
        <h3>The City of Aurelia</h3>
        <p>
          Aurelia faces four political crises. The council must work together to resolve them —
          but some among you are <strong style={{ color: "var(--agent)" }}>Veiled Agents</strong> who want
          the city to fall.
        </p>
        <h3>Factions</h3>
        <p>
          <span style={{ color: "var(--guardian)" }}>Guardians</span> need Stability to reach 8 by the end.
          <br />
          <span style={{ color: "var(--agent)" }}>Veiled Agents</span> win if Discord reaches 5 at any point,
          or Stability stays below 8 after the final vote.
        </p>
        <h3>Each Chapter</h3>
        <p>
          1. Read the <strong>crisis</strong> and its two policy options.<br />
          2. <strong>Debate</strong> openly — make promises, build alliances.<br />
          3. <strong>Vote</strong> for Policy A, Policy B, or Abstain. The majority wins.<br />
          4. <strong>Secretly spend influence</strong>: Support (+1 effort), Surge (+2 effort),
          Reserve (save tokens), or Undermine (+1 disruption).<br />
          5. <strong>Resolution</strong>: If effort ≥ threshold, the policy succeeds.
          Otherwise it fails. No winning vote = stall.
        </p>
        <h3>Influence Tokens</h3>
        <p>
          You start with 4 tokens. SUPPORT costs 1, SURGE costs 2, UNDERMINE costs 1, RESERVE is free.
          You gain 1 token after chapters 1–3.
        </p>
        <h3>Special Roles (Secrets of the Archive) 👑 Pro</h3>
        <p>
          <strong style={{ color: "var(--guardian)" }}>Archivist</strong> — A Guardian who starts with 5 tokens.<br />
          <strong style={{ color: "var(--agent)" }}>Whisperer</strong> — An Agent whose UNDERMINE costs 0 tokens.
        </p>
        <h3>Shadow Court 👑 Pro</h3>
        <p>
          An extra Veiled Agent lurks in the council. The faction split shifts — Guardians are outnumbered. Trust no one.
        </p>
        <h3>The Final Council</h3>
        <p>
          After chapter 4, the council accuses a suspect. A unique majority accusation is needed.
          Catching an Agent: Stability +2. Wrongly accusing a Guardian: Stability −1.
        </p>
        <button className="btn btn-primary mt-16" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}

// SVG icon components
function DiscordIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.743l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  );
}

export default function HomeScreen() {
  const { emit, errorMsg, setErrorMsg, isPro, getProToken } = useGame();
  const [view, setView] = useState("home"); // 'home' | 'join' | 'create'
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("🎭");
  const [code, setCode] = useState("");
  const [showHow, setShowHow] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const FREE_EMOJIS = ["🎭","🦅","🐺","🦁","🐉","⚔️","🛡️","🌙","🌿","🔱","🌊","🗡️"];
  const PRO_EMOJIS  = ["👑","💎","🏆","✨","🌟","🃏"];
  const EMOJIS = isPro ? [...FREE_EMOJIS, ...PRO_EMOJIS] : FREE_EMOJIS;

  function create() {
    const n = name.trim();
    if (!n) return setErrorMsg("Enter your name");
    emit("create_room", { playerName: n, emoji, proToken: getProToken() });
  }

  function join() {
    const n = name.trim();
    const c = code.trim().toUpperCase();
    if (!n) return setErrorMsg("Enter your name");
    if (!c) return setErrorMsg("Enter room code");
    emit("join_room", { roomCode: c, playerName: n, emoji, proToken: getProToken() });
  }

  return (
    <div className="screen">
      <div className="home-hero">
        <div className="home-crown">
          {/* SVG crown emblem */}
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
            <rect width="72" height="72" rx="14" fill="#122820"/>
            <path d="M10 52 L10 32 L21 43 L36 14 L51 43 L62 32 L62 52 Z" fill="#c9a84c"/>
            <rect x="10" y="49" width="52" height="6" rx="3" fill="#8a7035"/>
            <circle cx="36" cy="33" r="5" fill="#0d1f1c"/>
            <circle cx="36" cy="33" r="2.8" fill="#e8c060"/>
            <path d="M18 56 Q36 66 54 56 L54 70 Q36 62 18 70 Z" fill="#0d1f1c" opacity="0.8"/>
            <path d="M18 56 Q36 64 54 56" stroke="#2a4a42" fill="none" strokeWidth="1.5"/>
          </svg>
        </div>
        <h1 className="home-title">Crownzy</h1>
        <p className="home-tagline">Betray your friends. Win the crown.</p>
      </div>

      {errorMsg && (
        <div className="error-banner" style={{ marginBottom: 12 }}>
          {errorMsg}
          <button className="btn btn-sm btn-ghost" style={{ marginLeft: 10 }} onClick={() => setErrorMsg(null)}>✕</button>
        </div>
      )}

      {view === "home" && (
        <div className="home-actions">
          <button className="btn btn-primary btn-lg btn-full" onClick={() => setView("create")}>Create Room</button>
          <button className="btn btn-secondary btn-lg btn-full" onClick={() => setView("join")}>Join Room</button>
          <button className="btn btn-ghost btn-full" onClick={() => setShowHow(true)}>How to Play</button>
          {!isPro && (
            <div className="pro-home-banner">
              <p className="pro-home-title">👑 Crownzy Pro</p>
              <p className="pro-home-desc">
                Unlock <strong>Secrets of the Archive</strong> &amp; <strong>Shadow Court</strong> modes, plus exclusive Crown Emblems for your roster.
              </p>
              <SubscribeButton className="btn btn-gold btn-full" />
            </div>
          )}
          {isPro && (
            <div className="pro-home-active">
              <span>👑 Pro Active — Crown Emblems &amp; Pro Modes Unlocked</span>
            </div>
          )}
        </div>
      )}

      {(view === "create" || view === "join") && (
        <div className="card flex-col" style={{ maxWidth: 360 }}>
          <h3>{view === "create" ? "Create Room" : "Join Room"}</h3>

          <div>
            <label className="text-muted" style={{ display: "block", marginBottom: 6 }}>Your name</label>
            <input
              placeholder="Your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              onKeyDown={(e) => e.key === "Enter" && (view === "create" ? create() : join())}
            />
          </div>

          <div>
            <label className="text-muted" style={{ display: "block", marginBottom: 6 }}>Choose an emblem</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {FREE_EMOJIS.map((e) => (
                <button
                  key={e}
                  className="btn"
                  style={{
                    fontSize: 22, padding: "6px 10px",
                    border: `2px solid ${emoji === e ? "var(--gold)" : "var(--border)"}`,
                    background: emoji === e ? "var(--gold-faint)" : "var(--surface-raised)",
                  }}
                  onClick={() => setEmoji(e)}
                >
                  {e}
                </button>
              ))}
              {PRO_EMOJIS.map((e) => (
                isPro ? (
                  <button
                    key={e}
                    className="btn"
                    style={{
                      fontSize: 22, padding: "6px 10px",
                      border: `2px solid ${emoji === e ? "var(--gold)" : "var(--gold-dim)"}`,
                      background: emoji === e ? "var(--gold-faint)" : "var(--surface-raised)",
                    }}
                    onClick={() => setEmoji(e)}
                  >
                    {e}
                  </button>
                ) : (
                  <span key={e} className="emblem-locked" title="Requires Crownzy Pro">
                    {e}<span className="emblem-lock-icon">🔒</span>
                  </span>
                )
              ))}
            </div>
          </div>

          {view === "join" && (
            <div>
              <label className="text-muted" style={{ display: "block", marginBottom: 6 }}>Room code</label>
              <input
                placeholder="XXXXX"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={5}
                style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}
                onKeyDown={(e) => e.key === "Enter" && join()}
              />
            </div>
          )}

          <div className="flex-row">
            <button className="btn btn-ghost" onClick={() => { setView("home"); setErrorMsg(null); }}>Back</button>
            <div className="spacer" />
            <button className="btn btn-primary" onClick={view === "create" ? create : join}>
              {view === "create" ? "Create" : "Join"}
            </button>
          </div>
        </div>
      )}

      <AdBanner slot={AD_SLOTS.HOME_BOTTOM} style={{ marginTop: 16, marginBottom: 8 }} />

      {/* Social + Merch footer */}
      <div className="home-footer">
        <div className="home-social">
          <a
            href="https://discord.gg/crownzy"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link social-link--discord"
            aria-label="Discord"
          >
            <DiscordIcon />
            <span>Discord</span>
          </a>
          <a
            href="https://x.com/crownzy"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link social-link--x"
            aria-label="X / Twitter"
          >
            <XIcon />
            <span>X</span>
          </a>
          <a
            href="https://instagram.com/crownzy"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link social-link--instagram"
            aria-label="Instagram"
          >
            <InstagramIcon />
            <span>Instagram</span>
          </a>
        </div>

        <a
          href="https://crownzy.myshopify.com"
          target="_blank"
          rel="noopener noreferrer"
          className="merch-btn"
        >
          <ShopIcon />
          <span>Official Merch</span>
        </a>

        <p className="home-footer-copy">© 2026 Crownzy · A game of political intrigue</p>
        <p className="home-footer-legal">
          <button className="footer-link" onClick={() => setShowPrivacy(true)}>Privacy Policy</button>
          {" · "}
          <button className="footer-link" onClick={() => setShowTerms(true)}>Terms of Service</button>
        </p>
      </div>

      {showHow && <HowToPlayModal onClose={() => setShowHow(false)} />}
      {showPrivacy && <PrivacyModal onClose={() => setShowPrivacy(false)} />}
      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
    </div>
  );
}
