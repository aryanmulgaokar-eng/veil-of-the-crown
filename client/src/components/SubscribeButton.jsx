import React, { useState } from "react";

export default function SubscribeButton({ className = "btn btn-primary btn-full" }) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch("/create-checkout-session", { method: "POST" });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setLoading(false);
    } catch {
      setLoading(false);
    }
  }

  return (
    <button className={className} onClick={handleClick} disabled={loading}>
      {loading ? "Redirecting…" : "Upgrade to Crownzy Pro — $5.99/mo"}
    </button>
  );
}
