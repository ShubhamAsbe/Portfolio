"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isLightNow = () => document.documentElement.dataset.theme === "light";

export function ThemeToggle() {
  const isLight = useSyncExternalStore(subscribe, isLightNow, () => false);

  function toggle() {
    const next = isLight ? "dark" : "light";
    if (next === "light") document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }

  const Icon = isLight ? Moon : Sun;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      className="grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-text"
    >
      <Icon className="size-[1.125rem]" aria-hidden="true" />
    </button>
  );
}
