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

function DiscordIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.743l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  );
}

function CrownMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#102B2B"/>
      <path d="M5 26 L5 16 L11 21 L18 7 L25 21 L31 16 L31 26 Z" fill="#EAC46A"/>
      <rect x="5" y="24" width="26" height="4" rx="2" fill="#c9a040"/>
      <circle cx="18" cy="16" r="3" fill="#102B2B"/>
      <circle cx="18" cy="16" r="1.6" fill="#EAC46A"/>
      <circle cx="18" cy="16" r="0.8" fill="#9B4C48"/>
    </svg>
  );
}

function CourtArt() {
  return (
    <svg viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crownzy throne room illustration">
      <defs>
        <radialGradient id="cz-chamber" cx="50%" cy="52%" r="55%">
          <stop offset="0%" stopColor="#1E4D43"/>
          <stop offset="70%" stopColor="#132e29"/>
          <stop offset="100%" stopColor="#102B2B"/>
        </radialGradient>
        {/* Warmer, stronger torch glow */}
        <radialGradient id="cz-torch-l" cx="18%" cy="40%" r="52%">
          <stop offset="0%" stopColor="#e08030" stopOpacity="0.44"/>
          <stop offset="40%" stopColor="#c97830" stopOpacity="0.22"/>
          <stop offset="100%" stopColor="#c9843a" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="cz-torch-r" cx="82%" cy="40%" r="52%">
          <stop offset="0%" stopColor="#e08030" stopOpacity="0.44"/>
          <stop offset="40%" stopColor="#c97830" stopOpacity="0.22"/>
          <stop offset="100%" stopColor="#c9843a" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="cz-crown-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EAC46A" stopOpacity="0.65"/>
          <stop offset="60%" stopColor="#EAC46A" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#EAC46A" stopOpacity="0"/>
        </radialGradient>
        {/* Vignette that bleeds into page background */}
        <radialGradient id="cz-vignette" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stopColor="transparent"/>
          <stop offset="75%" stopColor="#102B2B" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#0d1f1c" stopOpacity="0.92"/>
        </radialGradient>
        {/* Atmospheric haze — mid-ground depth layer */}
        <linearGradient id="cz-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E4D43" stopOpacity="0"/>
          <stop offset="40%" stopColor="#1E4D43" stopOpacity="0.1"/>
          <stop offset="100%" stopColor="#132e29" stopOpacity="0.3"/>
        </linearGradient>
        <filter id="cz-glow-sm">
          <feGaussianBlur stdDeviation="3" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="cz-glow-lg">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
        <filter id="cz-glow-xl">
          <feGaussianBlur stdDeviation="20"/>
        </filter>
        <filter id="cz-flame-blur">
          <feGaussianBlur stdDeviation="1.5"/>
        </filter>
        <filter id="cz-ember-glow">
          <feGaussianBlur stdDeviation="1.2"/>
        </filter>
      </defs>

      {/* Chamber background */}
      <rect width="400" height="520" fill="url(#cz-chamber)"/>

      {/* Torch warm light — wider, warmer */}
      <rect width="400" height="520" fill="url(#cz-torch-l)"/>
      <rect width="400" height="520" fill="url(#cz-torch-r)"/>

      {/* Light cones from torch positions */}
      <path d="M73 220 L20 400 L130 400 Z" fill="#c9843a" opacity="0.04"/>
      <path d="M327 220 L270 400 L380 400 Z" fill="#c9843a" opacity="0.04"/>

      {/* Arch / vault ceiling */}
      <path d="M0 0 L0 100 Q200 -10 400 100 L400 0 Z" fill="#0d2520"/>
      <path d="M20 100 Q200 15 380 100" stroke="#2a4a42" strokeWidth="1.5" fill="none"/>
      <path d="M50 110 Q200 30 350 110" stroke="#1E4D43" strokeWidth="0.8" fill="none"/>
      {/* Ceiling cross-rib detail */}
      <path d="M200 0 Q200 50 200 100" stroke="#1a3832" strokeWidth="1" fill="none" opacity="0.6"/>

      {/* Left pillar — added depth highlight */}
      <rect x="22" y="90" width="34" height="430" fill="#152e28" stroke="#234038" strokeWidth="1"/>
      <rect x="14" y="90" width="10" height="430" fill="#102B2B"/>
      <rect x="56" y="90" width="8" height="430" fill="#1E4D43" opacity="0.3"/>
      {/* Torch-lit pillar edge highlight */}
      <rect x="56" y="90" width="3" height="280" fill="#c9843a" opacity="0.08"/>
      {/* Pillar capital */}
      <ellipse cx="39" cy="90" rx="26" ry="9" fill="#2a4a42"/>
      <ellipse cx="39" cy="90" rx="22" ry="6" fill="#1E4D43"/>

      {/* Right pillar — added depth highlight */}
      <rect x="344" y="90" width="34" height="430" fill="#152e28" stroke="#234038" strokeWidth="1"/>
      <rect x="376" y="90" width="10" height="430" fill="#102B2B"/>
      <rect x="336" y="90" width="8" height="430" fill="#1E4D43" opacity="0.3"/>
      {/* Torch-lit pillar edge highlight */}
      <rect x="337" y="90" width="3" height="280" fill="#c9843a" opacity="0.08"/>
      {/* Pillar capital */}
      <ellipse cx="361" cy="90" rx="26" ry="9" fill="#2a4a42"/>
      <ellipse cx="361" cy="90" rx="22" ry="6" fill="#1E4D43"/>

      {/* Left banner — swaying via CSS */}
      <g className="cz-banner-left" style={{ transformOrigin: '72px 95px' }}>
        <path d="M62 95 L62 232 L72 221 L82 232 L82 95 Z" fill="#1E4D43"/>
        <path d="M62 95 L82 95" stroke="#2a5a4a" strokeWidth="2"/>
        <line x1="66" y1="118" x2="78" y2="118" stroke="#2a6050" strokeWidth="0.8"/>
        <line x1="66" y1="140" x2="78" y2="140" stroke="#2a6050" strokeWidth="0.8"/>
        <line x1="66" y1="162" x2="78" y2="162" stroke="#2a6050" strokeWidth="0.8"/>
        <line x1="66" y1="184" x2="78" y2="184" stroke="#2a6050" strokeWidth="0.8"/>
        {/* Crown emblem on banner — brighter */}
        <path d="M66 150 L72 141 L78 150 L82 141" stroke="#EAC46A" strokeWidth="1" fill="none" opacity="0.75"/>
        {/* Torch-lit left edge of banner */}
        <rect x="62" y="95" width="3" height="137" fill="#c9843a" opacity="0.1"/>
      </g>

      {/* Right banner — swaying via CSS (delayed) */}
      <g className="cz-banner-right" style={{ transformOrigin: '328px 95px' }}>
        <path d="M318 95 L318 232 L328 221 L338 232 L338 95 Z" fill="#1E4D43"/>
        <path d="M318 95 L338 95" stroke="#2a5a4a" strokeWidth="2"/>
        <line x1="322" y1="118" x2="334" y2="118" stroke="#2a6050" strokeWidth="0.8"/>
        <line x1="322" y1="140" x2="334" y2="140" stroke="#2a6050" strokeWidth="0.8"/>
        <line x1="322" y1="162" x2="334" y2="162" stroke="#2a6050" strokeWidth="0.8"/>
        <line x1="322" y1="184" x2="334" y2="184" stroke="#2a6050" strokeWidth="0.8"/>
        <path d="M320 150 L326 141 L332 150 L336 141" stroke="#EAC46A" strokeWidth="1" fill="none" opacity="0.75"/>
        {/* Torch-lit right edge of banner */}
        <rect x="335" y="95" width="3" height="137" fill="#c9843a" opacity="0.1"/>
      </g>

      {/* Stone floor */}
      <path d="M0 430 L400 430 L440 520 L-40 520 Z" fill="#0c2018"/>
      <path d="M0 430 L400 430" stroke="#234038" strokeWidth="1.5"/>
      {/* Floor tile lines */}
      <line x1="80" y1="430" x2="60" y2="520" stroke="#132820" strokeWidth="1"/>
      <line x1="200" y1="430" x2="200" y2="520" stroke="#132820" strokeWidth="1"/>
      <line x1="320" y1="430" x2="340" y2="520" stroke="#132820" strokeWidth="1"/>
      <line x1="0" y1="455" x2="400" y2="455" stroke="#132820" strokeWidth="0.8"/>
      <line x1="0" y1="480" x2="400" y2="480" stroke="#132820" strokeWidth="0.8"/>
      <line x1="0" y1="505" x2="400" y2="505" stroke="#132820" strokeWidth="0.8"/>
      {/* Floor torch reflection pools */}
      <ellipse cx="73" cy="470" rx="40" ry="10" fill="#c9843a" opacity="0.05"/>
      <ellipse cx="327" cy="470" rx="40" ry="10" fill="#c9843a" opacity="0.05"/>

      {/* Dais / throne platform — 3 steps */}
      <rect x="90" y="395" width="220" height="38" rx="2" fill="#132d28" stroke="#234038" strokeWidth="1"/>
      <rect x="90" y="393" width="220" height="4" rx="1" fill="#8a6830" opacity="0.5"/>
      <rect x="110" y="362" width="180" height="36" rx="2" fill="#182e28" stroke="#2a4040" strokeWidth="1"/>
      <rect x="110" y="360" width="180" height="4" rx="1" fill="#8a6830" opacity="0.4"/>
      <rect x="130" y="334" width="140" height="32" rx="2" fill="#1c3530" stroke="#2e4a44" strokeWidth="1"/>
      <rect x="130" y="332" width="140" height="4" rx="1" fill="#8a6830" opacity="0.4"/>

      {/* Throne silhouette */}
      <rect x="162" y="250" width="76" height="84" rx="3" fill="#0e2420"/>
      <path d="M162 250 L162 160 Q200 148 238 160 L238 250 Z" fill="#0d1e1a"/>
      <path d="M172 165 Q200 150 228 165 Q220 155 200 148 Q180 155 172 165 Z" fill="#122820"/>
      {/* Three crown finials on throne back */}
      <circle cx="185" cy="158" r="6" fill="#152a24" stroke="#234038" strokeWidth="1"/>
      <path d="M182 155 L185 149 L188 155" fill="#1E4D43" stroke="#234038" strokeWidth="0.5"/>
      <circle cx="200" cy="153" r="7" fill="#152a24" stroke="#234038" strokeWidth="1"/>
      <path d="M197 150 L200 143 L203 150" fill="#1E4D43" stroke="#234038" strokeWidth="0.5"/>
      <circle cx="215" cy="158" r="6" fill="#152a24" stroke="#234038" strokeWidth="1"/>
      <path d="M212 155 L215 149 L218 155" fill="#1E4D43" stroke="#234038" strokeWidth="0.5"/>
      {/* Throne armrests */}
      <rect x="155" y="265" width="14" height="30" rx="3" fill="#0e2420"/>
      <rect x="231" y="265" width="14" height="30" rx="3" fill="#0e2420"/>
      {/* Throne seat cushion */}
      <rect x="163" y="295" width="74" height="20" rx="4" fill="#1E4D43" opacity="0.6"/>
      {/* Throne torchlight catchlight */}
      <path d="M162 160 L162 220" stroke="#c9843a" strokeWidth="1.5" opacity="0.1" strokeLinecap="round"/>
      <path d="M238 160 L238 220" stroke="#c9843a" strokeWidth="1.5" opacity="0.1" strokeLinecap="round"/>

      {/* Crown glow aura — enhanced */}
      <circle cx="200" cy="145" r="90" fill="url(#cz-crown-aura)" filter="url(#cz-glow-xl)"/>

      {/* Crown */}
      <g transform="translate(165, 100)" filter="url(#cz-glow-sm)">
        <path d="M0 55 L0 24 L13 40 L35 2 L57 40 L70 24 L70 55 Z" fill="#EAC46A"/>
        <path d="M0 55 L0 36 L13 48 L35 18 L57 48 L70 36 L70 55 Z" fill="#c9a040" opacity="0.4"/>
        <rect x="0" y="52" width="70" height="10" rx="3" fill="#b08830"/>
        <rect x="0" y="52" width="70" height="4" rx="2" fill="#EAC46A" opacity="0.5"/>
        {/* Center gem */}
        <circle cx="35" cy="20" r="6" fill="#9B4C48" stroke="#c9a040" strokeWidth="1"/>
        <circle cx="35" cy="20" r="3" fill="#c06060" opacity="0.8"/>
        {/* Side gems */}
        <circle cx="8" cy="38" r="3.5" fill="#FAECCC" stroke="#c9a040" strokeWidth="0.8"/>
        <circle cx="62" cy="38" r="3.5" fill="#FAECCC" stroke="#c9a040" strokeWidth="0.8"/>
        {/* Crown shine highlights */}
        <path d="M14 22 L20 15" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M50 22 L56 15" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinecap="round"/>
        <ellipse cx="35" cy="30" rx="30" ry="10" fill="white" opacity="0" className="cz-crown-gleam"/>
      </g>

      {/* Left councillor — slow sway via CSS */}
      <g className="cz-councillor-left" transform="translate(44, 285)" style={{ transformOrigin: '74px 285px' }}>
        <ellipse cx="30" cy="52" rx="18" ry="22" fill="#0d1e1a"/>
        <path d="M12 48 Q30 30 48 48" fill="#102B2B"/>
        <path d="M14 55 Q30 42 46 55" stroke="#182e28" strokeWidth="1" fill="none"/>
        <path d="M12 70 Q0 90 0 130 L60 130 Q60 90 48 70 Q38 64 30 65 Q22 64 12 70 Z" fill="#0d1e1a"/>
        <path d="M20 80 Q28 100 24 130" stroke="#122820" strokeWidth="1" fill="none"/>
        <path d="M40 80 Q32 100 36 130" stroke="#122820" strokeWidth="1" fill="none"/>
        {/* Torch-lit left edge */}
        <path d="M12 70 Q6 90 4 130" stroke="#c9843a" strokeWidth="1" opacity="0.12" fill="none"/>
        <ellipse cx="25" cy="55" rx="3" ry="2" fill="#122820"/>
        <circle cx="25" cy="55" r="1" fill="#EAC46A" opacity="0.4"/>
      </g>

      {/* Right councillor — slow sway via CSS (staggered) */}
      <g className="cz-councillor-right" transform="translate(296, 278)" style={{ transformOrigin: '326px 278px' }}>
        <ellipse cx="30" cy="58" rx="18" ry="24" fill="#0d1e1a"/>
        <path d="M12 54 Q30 34 48 54" fill="#102B2B"/>
        <path d="M14 61 Q30 48 46 61" stroke="#182e28" strokeWidth="1" fill="none"/>
        <path d="M12 76 Q0 96 2 136 L58 136 Q60 96 48 76 Q38 70 30 71 Q22 70 12 76 Z" fill="#0d1e1a"/>
        <path d="M20 86 Q28 108 24 136" stroke="#122820" strokeWidth="1" fill="none"/>
        <path d="M40 86 Q33 108 37 136" stroke="#122820" strokeWidth="1" fill="none"/>
        {/* Torch-lit right edge */}
        <path d="M48 76 Q54 96 56 136" stroke="#c9843a" strokeWidth="1" opacity="0.12" fill="none"/>
        <path d="M42 100 L48 118" stroke="#2a4a42" strokeWidth="2" strokeLinecap="round"/>
        <ellipse cx="34" cy="62" rx="3" ry="2" fill="#122820"/>
        <circle cx="34" cy="62" r="1" fill="#EAC46A" opacity="0.4"/>
      </g>

      {/* Left torch bracket */}
      <rect x="68" y="230" width="10" height="44" rx="2" fill="#8a6830"/>
      <rect x="60" y="224" width="26" height="12" rx="3" fill="#8a6830"/>
      <circle cx="73" cy="216" r="22" fill="#c9843a" opacity="0.18" filter="url(#cz-flame-blur)"/>
      <ellipse cx="73" cy="210" rx="9" ry="16" fill="#c9843a" opacity="0.9" className="cz-flame-left"/>
      <ellipse cx="73" cy="206" rx="5" ry="11" fill="#EAC46A" opacity="0.85" className="cz-flame-left"/>
      <ellipse cx="73" cy="204" rx="2.5" ry="6" fill="#FAECCC" opacity="0.65" className="cz-flame-left"/>

      {/* Right torch bracket */}
      <rect x="322" y="230" width="10" height="44" rx="2" fill="#8a6830"/>
      <rect x="314" y="224" width="26" height="12" rx="3" fill="#8a6830"/>
      <circle cx="327" cy="216" r="22" fill="#c9843a" opacity="0.18" filter="url(#cz-flame-blur)"/>
      <ellipse cx="327" cy="210" rx="9" ry="16" fill="#c9843a" opacity="0.9" className="cz-flame-right"/>
      <ellipse cx="327" cy="206" rx="5" ry="11" fill="#EAC46A" opacity="0.85" className="cz-flame-right"/>
      <ellipse cx="327" cy="204" rx="2.5" ry="6" fill="#FAECCC" opacity="0.65" className="cz-flame-right"/>

      {/* Atmospheric mid-ground haze */}
      <rect width="400" height="520" fill="url(#cz-haze)"/>

      {/* Ember / dust particles — more and varied */}
      <circle cx="110" cy="310" r="1.5" fill="#EAC46A" opacity="0.5" className="cz-mote cz-mote-1"/>
      <circle cx="88" cy="260" r="1" fill="#EAC46A" opacity="0.4" className="cz-mote cz-mote-2"/>
      <circle cx="310" cy="295" r="1.5" fill="#EAC46A" opacity="0.5" className="cz-mote cz-mote-3"/>
      <circle cx="330" cy="250" r="1" fill="#EAC46A" opacity="0.3" className="cz-mote cz-mote-4"/>
      <circle cx="195" cy="380" r="1" fill="#EAC46A" opacity="0.3" className="cz-mote cz-mote-5"/>
      <circle cx="210" cy="300" r="1.5" fill="#EAC46A" opacity="0.4" className="cz-mote cz-mote-6"/>
      {/* Additional embers near torches */}
      <circle cx="95" cy="195" r="1.2" fill="#ff9040" opacity="0.6" className="cz-mote cz-mote-7" filter="url(#cz-ember-glow)"/>
      <circle cx="80" cy="175" r="0.9" fill="#ffb060" opacity="0.5" className="cz-mote cz-mote-8"/>
      <circle cx="315" cy="188" r="1.2" fill="#ff9040" opacity="0.6" className="cz-mote cz-mote-9" filter="url(#cz-ember-glow)"/>
      <circle cx="345" cy="172" r="0.9" fill="#ffb060" opacity="0.5" className="cz-mote cz-mote-10"/>
      <circle cx="156" cy="230" r="1" fill="#EAC46A" opacity="0.25" className="cz-mote cz-mote-11"/>
      <circle cx="244" cy="215" r="1" fill="#EAC46A" opacity="0.2" className="cz-mote cz-mote-12"/>

      {/* Floor fog / mist — slow drifting layers */}
      <ellipse cx="200" cy="435" rx="180" ry="18" fill="#1E4D43" opacity="0.18" className="cz-fog-a" aria-hidden="true"/>
      <ellipse cx="140" cy="448" rx="130" ry="12" fill="#132e29" opacity="0.22" className="cz-fog-b" aria-hidden="true"/>
      <ellipse cx="280" cy="455" rx="110" ry="10" fill="#1E4D43" opacity="0.15" className="cz-fog-c" aria-hidden="true"/>

      {/* Vignette overlay — blends scene into page bg */}
      <rect width="400" height="520" fill="url(#cz-vignette)"/>
    </svg>
  );
}

/* ── Heraldic mode icons ───────────────────────────────────────── */
function ClassicCrestIcon() {
  return (
    <svg width="36" height="40" viewBox="0 0 36 40" fill="none" aria-hidden="true">
      {/* Shield */}
      <path d="M4 4 L32 4 L32 24 Q32 36 18 40 Q4 36 4 24 Z" fill="#1E4D43" stroke="#2a6050" strokeWidth="1.5"/>
      <path d="M7 7 L29 7 L29 24 Q29 34 18 37 Q7 34 7 24 Z" fill="#132e29"/>
      {/* Crossed swords */}
      <line x1="10" y1="10" x2="26" y2="30" stroke="#EAC46A" strokeWidth="2" strokeLinecap="round"/>
      <line x1="26" y1="10" x2="10" y2="30" stroke="#EAC46A" strokeWidth="2" strokeLinecap="round"/>
      {/* Sword hilts */}
      <line x1="8" y1="10" x2="12" y2="10" stroke="#EAC46A" strokeWidth="2" strokeLinecap="round"/>
      <line x1="24" y1="10" x2="28" y2="10" stroke="#EAC46A" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function ArchiveScrollIcon() {
  return (
    <svg width="34" height="40" viewBox="0 0 34 40" fill="none" aria-hidden="true">
      {/* Scroll body */}
      <rect x="6" y="6" width="22" height="28" rx="2" fill="#c9a84c" opacity="0.15" stroke="#8a6830" strokeWidth="1.5"/>
      <rect x="8" y="8" width="18" height="24" rx="1" fill="#FAECCC" opacity="0.08"/>
      {/* Scroll rollers top/bottom */}
      <rect x="2" y="4" width="30" height="6" rx="3" fill="#8a6830" stroke="#c9a040" strokeWidth="1"/>
      <rect x="2" y="30" width="30" height="6" rx="3" fill="#8a6830" stroke="#c9a040" strokeWidth="1"/>
      {/* Writing lines */}
      <line x1="10" y1="14" x2="24" y2="14" stroke="#c9a040" strokeWidth="1" opacity="0.6"/>
      <line x1="10" y1="19" x2="24" y2="19" stroke="#c9a040" strokeWidth="1" opacity="0.4"/>
      <line x1="10" y1="24" x2="20" y2="24" stroke="#c9a040" strokeWidth="1" opacity="0.4"/>
      {/* Wax seal */}
      <circle cx="17" cy="21" r="5" fill="#9B4C48" stroke="#c9a040" strokeWidth="1"/>
      <path d="M15 20 L17 17 L19 20 L22 20 L20 22 L21 25 L17 23 L13 25 L14 22 L12 20 Z" fill="#c06060" opacity="0.7"/>
    </svg>
  );
}

function ShadowMaskIcon() {
  return (
    <svg width="40" height="32" viewBox="0 0 40 32" fill="none" aria-hidden="true">
      {/* Mask base */}
      <path d="M4 8 Q4 2 20 2 Q36 2 36 8 L38 18 Q38 28 20 30 Q2 28 2 18 Z" fill="#0d1e1a" stroke="#2a4a42" strokeWidth="1.5"/>
      {/* Eye cutouts */}
      <ellipse cx="12" cy="14" rx="6" ry="4" fill="#132e29" stroke="#2a6050" strokeWidth="1"/>
      <ellipse cx="28" cy="14" rx="6" ry="4" fill="#132e29" stroke="#2a6050" strokeWidth="1"/>
      {/* Inner eye glow */}
      <ellipse cx="12" cy="14" rx="3" ry="2" fill="#EAC46A" opacity="0.15"/>
      <ellipse cx="28" cy="14" rx="3" ry="2" fill="#EAC46A" opacity="0.15"/>
      {/* Mask ornament top */}
      <path d="M14 4 Q20 0 26 4" stroke="#c9a040" strokeWidth="1.5" fill="none" opacity="0.7"/>
      {/* Mask hint of a smile */}
      <path d="M14 24 Q20 28 26 24" stroke="#2a6050" strokeWidth="1" fill="none"/>
      {/* Mystery shimmer */}
      <circle cx="20" cy="8" r="2" fill="#EAC46A" opacity="0.2"/>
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

  function closeView() {
    setView("home");
    setErrorMsg(null);
  }

  return (
    <div className="cz-home-screen">

      {/* ── Navigation ───────────────────────────────────────── */}
      <header className="cz-nav">
        <div className="cz-nav-brand">
          <CrownMark size={32} />
          <span>CROWNZY</span>
        </div>
        <nav className="cz-nav-links">
          <button className="cz-nav-link" onClick={() => setShowHow(true)}>How to Play</button>
          {isPro ? (
            <span className="cz-nav-pro-active">👑 Pro</span>
          ) : (
            <SubscribeButton className="cz-nav-link cz-nav-pro-btn" />
          )}
        </nav>
      </header>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="cz-hero" aria-label="Game introduction">
        <div className="cz-hero-inner">
          <div className="cz-hero-copy">
            <p className="cz-hero-genre">Social Deduction · 5–10 Players</p>
            <h1 className="cz-hero-title">
              Betray your friends.
              <span className="cz-hero-title-gold">Win the crown.</span>
            </h1>
            <p className="cz-hero-desc">
              A council of rivals. Vote on crises, wield secret influence, and unmask
              the traitor before Aurelia falls.
            </p>
            <div className="cz-hero-ctas">
              <button className="cz-btn-primary" onClick={() => setView("create")}>
                Create Room
              </button>
              <button className="cz-btn-secondary" onClick={() => setView("join")}>
                Join Room
              </button>
            </div>
            <button className="cz-how-link" onClick={() => setShowHow(true)}>
              How to Play →
            </button>
          </div>
          <div className="cz-hero-art" aria-hidden="true">
            <CourtArt />
          </div>
        </div>
      </section>

      {/* ── Error banner ─────────────────────────────────────── */}
      {errorMsg && (
        <div className="cz-error-banner" role="alert">
          {errorMsg}
          <button aria-label="Dismiss" onClick={() => setErrorMsg(null)}>✕</button>
        </div>
      )}

      {/* ── Create / Join modal ───────────────────────────────── */}
      {view !== "home" && (
        <div
          className="cz-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={view === "create" ? "Create Room" : "Join Room"}
          onClick={closeView}
        >
          <div className="cz-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="cz-modal-header">
              <CrownMark size={28} />
              <h2>{view === "create" ? "Create Room" : "Join Room"}</h2>
            </div>

            <label className="cz-label">
              Your name
              <input
                placeholder="Enter your name…"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={20}
                autoFocus
                onKeyDown={(e) => e.key === "Enter" && (view === "create" ? create() : join())}
              />
            </label>

            <div className="cz-label">
              <span>Choose your emblem</span>
              <div className="cz-emblem-grid">
                {FREE_EMOJIS.map((e) => (
                  <button
                    key={e}
                    type="button"
                    className={`cz-emblem-btn${emoji === e ? " selected" : ""}`}
                    aria-label={e}
                    aria-pressed={emoji === e}
                    onClick={() => setEmoji(e)}
                  >
                    {e}
                  </button>
                ))}
                {PRO_EMOJIS.map((e) =>
                  isPro ? (
                    <button
                      key={e}
                      type="button"
                      className={`cz-emblem-btn${emoji === e ? " selected" : ""}`}
                      aria-label={e}
                      aria-pressed={emoji === e}
                      onClick={() => setEmoji(e)}
                    >
                      {e}
                    </button>
                  ) : (
                    <span key={e} className="cz-emblem-locked" title="Requires Crownzy Pro" aria-label={`${e} — Pro only`}>
                      {e}<span aria-hidden="true">🔒</span>
                    </span>
                  )
                )}
              </div>
            </div>

            {view === "join" && (
              <label className="cz-label">
                Room code
                <input
                  placeholder="e.g. ABCD1"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  maxLength={5}
                  style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}
                  onKeyDown={(e) => e.key === "Enter" && join()}
                />
              </label>
            )}

            {errorMsg && (
              <p className="cz-modal-error" role="alert">{errorMsg}</p>
            )}

            <div className="cz-modal-footer">
              <button className="cz-btn-ghost" onClick={closeView}>Cancel</button>
              <button
                className="cz-btn-primary"
                onClick={view === "create" ? create : join}
                disabled={!name.trim() || (view === "join" && !code.trim())}
              >
                {view === "create" ? "Create" : "Join"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Game Modes ───────────────────────────────────────── */}
      <section className="cz-modes-section" aria-label="Game modes">
        <div className="cz-section-inner">
          <h2 className="cz-section-title">Choose Your Battle</h2>
          <div className="cz-modes-grid">
            <div className="cz-mode-card">
              <div className="cz-mode-icon"><ClassicCrestIcon /></div>
              <h3>Classic</h3>
              <p>Four crises. Debate, vote, and spend secret influence. Guardians hold the line; Agents tear it down.</p>
              <span className="cz-mode-badge cz-badge-free">Free</span>
            </div>
            <div className={`cz-mode-card${!isPro ? " cz-mode-locked" : ""}`}>
              <div className="cz-mode-icon"><ArchiveScrollIcon /></div>
              <h3>Secrets of the Archive {!isPro && <span className="cz-lock-icon" aria-label="Pro only">🔒</span>}</h3>
              <p>Special roles awaken. The Archivist hoards power; the Whisperer undermines for free. Trust unravels faster.</p>
              <span className="cz-mode-badge cz-badge-pro">👑 Pro</span>
            </div>
            <div className={`cz-mode-card${!isPro ? " cz-mode-locked" : ""}`}>
              <div className="cz-mode-icon"><ShadowMaskIcon /></div>
              <h3>Shadow Court {!isPro && <span className="cz-lock-icon" aria-label="Pro only">🔒</span>}</h3>
              <p>An extra Agent joins the shadows. Guardians are outnumbered before they know it. Trust no one.</p>
              <span className="cz-mode-badge cz-badge-pro">👑 Pro</span>
            </div>
          </div>

          {!isPro && (
            <div className="cz-pro-cta">
              <div className="cz-pro-cta-text">
                <p className="cz-pro-cta-title">Unlock Crownzy Pro</p>
                <p className="cz-pro-cta-desc">
                  All modes, exclusive Crown Emblems, and more. $5.99/mo.
                </p>
              </div>
              <SubscribeButton className="cz-btn-gold" />
            </div>
          )}
        </div>
      </section>

      {/* ── How to Play (3-step) ─────────────────────────────── */}
      <section className="cz-steps-section" aria-label="How to play">
        <div className="cz-section-inner">
          <h2 className="cz-section-title">How It Works</h2>
          <div className="cz-steps-grid">
            <div className="cz-step">
              <div className="cz-step-num" aria-hidden="true">01</div>
              <h3>Debate the Crisis</h3>
              <p>Read the crisis facing Aurelia. Argue for Policy A or B — make promises, forge alliances, cast suspicion.</p>
            </div>
            <div className="cz-step">
              <div className="cz-step-num" aria-hidden="true">02</div>
              <h3>Vote &amp; Spend Influence</h3>
              <p>Cast your public vote, then secretly choose how to spend your influence tokens. Support, surge, reserve, or undermine.</p>
            </div>
            <div className="cz-step">
              <div className="cz-step-num" aria-hidden="true">03</div>
              <h3>Accuse the Agent</h3>
              <p>After four chapters, the Final Council convenes. Point fingers, weigh evidence, and name the traitor.</p>
            </div>
          </div>
        </div>
      </section>

      <AdBanner slot={AD_SLOTS.HOME_BOTTOM} style={{ margin: "0 auto 16px", maxWidth: 740, width: "100%" }} />

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="cz-footer">
        <div className="cz-section-inner cz-footer-inner">
          <div className="cz-footer-social">
            <a href="https://discord.gg/crownzy" target="_blank" rel="noopener noreferrer"
              className="cz-social-link cz-social-discord" aria-label="Discord">
              <DiscordIcon /><span>Discord</span>
            </a>
            <a href="https://x.com/crownzy" target="_blank" rel="noopener noreferrer"
              className="cz-social-link cz-social-x" aria-label="X / Twitter">
              <XIcon /><span>X</span>
            </a>
            <a href="https://instagram.com/crownzy" target="_blank" rel="noopener noreferrer"
              className="cz-social-link cz-social-ig" aria-label="Instagram">
              <InstagramIcon /><span>Instagram</span>
            </a>
          </div>

          <a href="https://crownzy.myshopify.com" target="_blank" rel="noopener noreferrer" className="cz-merch-link">
            <ShopIcon /><span>Official Merch</span>
          </a>

          <p className="cz-footer-copy">© 2026 Crownzy · A game of political intrigue</p>
          <p className="cz-footer-legal">
            <button className="cz-footer-btn" onClick={() => setShowPrivacy(true)}>Privacy Policy</button>
            {" · "}
            <button className="cz-footer-btn" onClick={() => setShowTerms(true)}>Terms of Service</button>
          </p>
        </div>
      </footer>

      {showHow     && <HowToPlayModal onClose={() => setShowHow(false)} />}
      {showPrivacy && <PrivacyModal onClose={() => setShowPrivacy(false)} />}
      {showTerms   && <TermsModal onClose={() => setShowTerms(false)} />}
    </div>
  );
}
