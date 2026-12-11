"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState } from "react";

const CONSENT_KEY = "cookie-consent";
const CONSENT_EVENT = "numeros-claritos:cookie-consent";

export default function ConsentGoogleAnalytics({ gaId }: { gaId: string }) {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      try {
        setAccepted(window.localStorage.getItem(CONSENT_KEY) === "accepted");
      } catch {
        setAccepted(false);
      }
    };

    syncConsent();
    window.addEventListener(CONSENT_EVENT, syncConsent);
    return () => window.removeEventListener(CONSENT_EVENT, syncConsent);
  }, []);

  return accepted ? <GoogleAnalytics gaId={gaId} /> : null;
}
