import React from "react";

export default function TermsModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box modal-box--scroll" onClick={(e) => e.stopPropagation()}>
        <h2>Terms of Service</h2>
        <p className="text-muted" style={{ marginBottom: 16 }}>Last updated: December 2026</p>

        <h3>Use of the Game</h3>
        <p>
          Veil of the Crown is a free multiplayer game. By playing, you agree not to abuse,
          cheat, harass other players, or attempt to disrupt the service.
        </p>

        <h3>No Account Required</h3>
        <p>
          No personal account is required to play. Player names and room codes are ephemeral
          and not stored after a game session ends.
        </p>

        <h3>Intellectual Property</h3>
        <p>
          All game content, design, and code are owned by Veil of the Crown. You may not
          reproduce, distribute, or create derivative works without written permission.
        </p>

        <h3>Disclaimer of Warranties</h3>
        <p>
          The game is provided "as is" without warranty of any kind. We are not liable for
          any damages arising from use of the service.
        </p>

        <h3>Changes to Terms</h3>
        <p>
          We may update these terms at any time. Continued use of the game constitutes
          acceptance of the updated terms.
        </p>

        <h3>Contact</h3>
        <p>Questions? Email us at support@veilofthecrown.io</p>

        <button className="btn btn-primary mt-16" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
