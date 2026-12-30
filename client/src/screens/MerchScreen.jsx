const ITEMS = [
  {
    name: "Royal Tee",
    desc: "Crown mark on heavyweight dark cotton",
    bg: "#0d2520",
    accent: "#EAC46A",
    glyph: "👑",
  },
  {
    name: "Council Hoodie",
    desc: "Embroidered crest, chest + sleeve wordmark",
    bg: "#122820",
    accent: "#c9a84c",
    glyph: "🎭",
  },
  {
    name: "Crown Cap",
    desc: "Embroidered patch on structured snapback",
    bg: "#0d1f1c",
    accent: "#EAC46A",
    glyph: "🧢",
  },
  {
    name: "Sticker Pack",
    desc: "6 die-cut vinyl stickers, premium finish",
    bg: "#1a3530",
    accent: "#c9a84c",
    glyph: "🌟",
  },
  {
    name: "Role Card Set",
    desc: "Guardian & Agent cards, premium card stock",
    bg: "#0e2420",
    accent: "#EAC46A",
    glyph: "🃏",
  },
  {
    name: "Court Plushie",
    desc: "Soft plush throne room character",
    bg: "#122820",
    accent: "#c9a84c",
    glyph: "🧸",
  },
];

function CrownMark({ size = 32 }) {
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

export default function MerchScreen({ onBack }) {
  return (
    <div className="cz-home-screen cz-merch-page">
      {/* Nav — matches home header */}
      <header className="cz-nav">
        <div className="cz-nav-brand">
          <CrownMark size={32} />
          <span>CROWNZY</span>
        </div>
        <nav className="cz-nav-links">
          <button type="button" className="cz-nav-link" onClick={onBack}>
            ← Back
          </button>
        </nav>
      </header>

      <div className="cz-merch-inner">
        {/* Hero */}
        <div className="cz-merch-hero">
          <div className="cz-merch-hero-crown" aria-hidden="true">
            <CrownMark size={56} />
          </div>
          <h1 className="cz-merch-hero-title">Official Merch</h1>
          <p className="cz-merch-hero-sub">
            The court awaits — drop coming soon
          </p>
        </div>

        {/* Product grid */}
        <div className="cz-merch-grid">
          {ITEMS.map((item) => (
            <div className="cz-merch-card" key={item.name}>
              <div className="cz-merch-preview" style={{ background: item.bg }}>
                <span className="cz-merch-preview-glyph" aria-hidden="true"
                  style={{ color: item.accent }}>{item.glyph}</span>
                <span className="cz-merch-preview-wordmark"
                  style={{ color: item.accent }}>CROWNZY</span>
                <div className="cz-merch-preview-glow"
                  style={{ background: `radial-gradient(circle, ${item.accent}18 0%, transparent 70%)` }} />
              </div>
              <div className="cz-merch-body">
                <p className="cz-merch-item-name">{item.name}</p>
                <p className="cz-merch-item-desc">{item.desc}</p>
                <span className="cz-merch-badge">Coming soon</span>
              </div>
            </div>
          ))}
        </div>

        {/* Shop CTA */}
        <div className="cz-merch-cta">
          <p className="cz-merch-cta-text">
            Visit the official store when it opens — follow for the launch
          </p>
          <a
            className="cz-btn-primary cz-merch-shop-btn"
            href="https://crownzy.myshopify.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            🛍️ Visit the Shop
          </a>
        </div>
      </div>
    </div>
  );
}
