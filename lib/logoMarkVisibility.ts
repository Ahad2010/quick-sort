"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny external store (no new dependency) that lets the home page intro
 * take over rendering of the header's logo mark image for exactly as long
 * as it needs to: the header keeps its own image hidden (but still reserves
 * the same layout space, via Logo's `slot` prop) while a single floating
 * <img> glides from the intro's centered logo to the header's position, so
 * there is never a second copy of the mark on screen or a fade/resize swap
 * at hand-off.
 */
let hidden = false;
const listeners = new Set<() => void>();

export function setLogoMarkHidden(value: boolean) {
  if (hidden === value) return;
  hidden = value;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return hidden;
}

function getServerSnapshot() {
  return false;
}

export function useLogoMarkHidden() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
