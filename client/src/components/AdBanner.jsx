import React, { useEffect } from "react";
import { AD_CLIENT } from "../adConfig";

export default function AdBanner({ slot, style }) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  }, []);

  if (!slot || slot === "REPLACE_WITH_SLOT_ID") return null;

  return (
    <div className="ad-banner-wrap" style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
