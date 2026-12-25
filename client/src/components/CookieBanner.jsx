import React, { useState, useEffect } from "react";

const KEY = "crownzy_cookies_accepted";

export default function CookieBanner({ onShowPrivacy }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem(KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <p>
        We use cookies and analytics to improve your experience. See our{" "}
        <button className="cookie-link" onClick={onShowPrivacy}>Privacy Policy</button>.
      </p>
      <button className="btn btn-primary btn-sm" onClick={accept}>Accept</button>
    </div>
  );
}
