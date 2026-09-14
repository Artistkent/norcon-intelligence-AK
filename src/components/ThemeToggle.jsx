import { useSyncExternalStore } from "react";
import { getThemeMode, subscribeTheme, toggleThemeMode, C } from "../theme.js";

export function useThemeMode() {
  return useSyncExternalStore(subscribeTheme, getThemeMode, getThemeMode);
}

export default function ThemeToggle({ compact = false }) {
  const mode = useThemeMode();
  const isDark = mode === "dark";
  return (
    <button
      onClick={toggleThemeMode}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        display:"flex", alignItems:"center", gap:6,
        padding: compact ? "3px 8px" : "6px 12px",
        fontSize: compact ? 10 : 12, fontWeight:600,
        background:"none", border:`1px solid ${C.border}`, borderRadius:6,
        color:C.muted, cursor:"pointer", transition:"all .2s", whiteSpace:"nowrap",
      }}>
      <span aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>
      {!compact && (isDark ? "Light" : "Dark")}
    </button>
  );
}
