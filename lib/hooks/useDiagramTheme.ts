"use client";

import { useSyncExternalStore } from "react";

export type DiagramTheme = "light" | "dark";

const storageKey = "cryomap:diagram-theme";
const themeChange = "cryomap:diagram-theme-change";
let sessionTheme: DiagramTheme | undefined;

function readTheme(): DiagramTheme {
  if (sessionTheme) return sessionTheme;
  try {
    return localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function serverTheme(): DiagramTheme {
  return "light";
}

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) {
      sessionTheme = undefined;
      onChange();
    }
  }

  window.addEventListener("storage", onStorage);
  window.addEventListener(themeChange, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(themeChange, onChange);
  };
}

function toggleTheme() {
  const next = readTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(storageKey, next);
    sessionTheme = undefined;
  } catch {
    // Keep the toggle usable when browser storage is unavailable.
    sessionTheme = next;
  }
  window.dispatchEvent(new Event(themeChange));
}

export function useDiagramTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);
  return { theme, toggleTheme };
}
