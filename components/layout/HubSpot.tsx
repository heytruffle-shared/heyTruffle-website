"use client";

import Script from "next/script";
import { useConsent } from "@/lib/consent";

/**
 * HubSpot tracking code (marketing analytics), portal 51953974. Loaded only
 * after the visitor accepts cookies; after hydration so it stays off the
 * critical path. https instead of the snippet's protocol-relative URL.
 */
export default function HubSpot() {
  const consent = useConsent();
  if (consent !== "granted") return null;
  return (
    <Script
      id="hs-script-loader"
      src="https://js.hs-scripts.com/51953974.js"
      strategy="afterInteractive"
    />
  );
}
