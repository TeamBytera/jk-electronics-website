"use client";

import { currentTheme, setTheme } from "@/lib/theme";

// Sun shows in dark mode (switch to light), moon in light mode. Which icon
// shows is decided by CSS from <html data-theme>, so the server-rendered
// HTML never disagrees with the browser.
export function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => { setTheme(currentTheme() === "dark" ? "light" : "dark"); }}
      aria-label="Switch between light and dark mode"
      title="Light / dark mode"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-slate-300 transition hover:border-white/25 hover:text-white ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 light-mode:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg viewBox="0 0 24 24" className="hidden h-5 w-5 light-mode:block" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}
