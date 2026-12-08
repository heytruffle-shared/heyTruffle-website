"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { OPEN_CONSENT_EVENT, setConsent, useConsent } from "@/lib/consent";

// Both buttons share one class string on purpose: rejecting must be exactly as
// easy and as prominent as accepting (EU/ePrivacy requirement).
const BUTTON =
  "flex-1 rounded-full border border-[#251f21]/30 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#251f21] transition-colors hover:bg-[#251f21]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#251f21]";

export default function ConsentBanner() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  if (consent === "loading" || (consent !== "unset" && !reopened)) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-[90] rounded-2xl border border-[#251f21]/15 bg-[#fbf6f1] p-5 text-[#251f21] shadow-[0_8px_32px_rgba(37,31,33,0.18)] md:inset-x-auto md:bottom-5 md:left-5 md:max-w-[420px]"
    >
      <p className="font-body text-[14px] leading-[140%]">
        We use cookies and similar tools to see how visitors use this site
        (analytics, session recordings and visitor identification). They only
        load if you accept. See our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className={BUTTON} onClick={() => choose("denied")}>
          Reject all
        </button>
        <button type="button" className={BUTTON} onClick={() => choose("granted")}>
          Accept all
        </button>
      </div>
    </div>
  );
}
