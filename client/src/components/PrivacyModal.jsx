import React from "react";

export default function PrivacyModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box modal-box--scroll" onClick={(e) => e.stopPropagation()}>
        <h2>Privacy Policy</h2>
        <p className="text-muted" style={{ marginBottom: 16 }}>Last updated: December 2026</p>

        <h3>Information We Collect</h3>
        <p>
          Veil of the Crown does not require account creation. We collect anonymous usage data
          through Google Analytics 4 (GA4) to understand how players use the game, including
          pages visited and session duration.
        </p>

        <h3>Google AdSense</h3>
        <p>
          We display ads served by Google AdSense. Google may use cookies to serve ads based
          on your prior visits to this website or other websites. You can opt out of personalised
          advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
            Google Ad Settings
          </a>.
        </p>

        <h3>Cookies</h3>
        <p>
          We use cookies for analytics (Google Analytics) and advertising (Google AdSense).
          No personal information is stored. You can control cookies through your browser settings.
        </p>

        <h3>Third-Party Services</h3>
        <p>
          This site uses Google Analytics and Google AdSense. Their privacy policies are available
          at <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a>.
        </p>

        <h3>Children's Privacy</h3>
        <p>
          This game is not directed at children under 13. We do not knowingly collect personal
          information from children.
        </p>

        <h3>Contact</h3>
        <p>Questions? Email us at support@veilofthecrown.io</p>

        <button className="btn btn-primary mt-16" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
