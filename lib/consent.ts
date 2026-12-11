"use client";

import { useSyncExternalStore } from "react";

/**
 * Cookie / tracking consent. Single source of truth for every third-party
 * tracker on the site (Clarity, Reb2b, graph8, HubSpot): none of them load
 * until the visitor accepts. The choice is kept in localStorage.
 *
 *   "loading"  server render / first hydration pass — unknown yet, so the
 *              banner must NOT render (it would flash for returning visitors)
 *   "unset"    no choice made yet — show the banner, load nothing
 *   "granted"  accepted — trackers may load
 *   "denied"   rejected — nothing loads
 */
export type ConsentState = "loading" | "unset" | "granted" | "denied";

const KEY = "ht-consent";
const CHANGE_EVENT = "ht:consent-change";
/** Fired by the footer's "Cookie settings" link to reopen the banner. */
export const OPEN_CONSENT_EVENT = "ht:open-consent";

function read(): ConsentState {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : "unset";
  } catch {
    // Storage blocked (private mode etc.): treat as no consent, ask every time.
    return "unset";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribe, read, () => "loading");
}

export function setConsent(value: "granted" | "denied") {
  const previous = read();
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* blocked: the choice only lasts this page view */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  // Trackers that already loaded can't be unloaded: reload so none of them
  // keeps running after the visitor withdraws consent.
  if (previous === "granted" && value === "denied") window.location.reload();
}
