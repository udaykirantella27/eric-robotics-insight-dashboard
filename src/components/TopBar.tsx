import { useState } from "react";

export default function TopBar() {
  const [mode, setMode] = useState<"AUTO" | "MANUAL">("AUTO");
  const batteryPercent = 87;

  return (
    <header
      id="top-bar"
      className="h-[52px] bg-bg-primary border-b border-border-default flex items-center justify-between px-4 select-none z-50"
    >
      {/* ─── Left Section ─── */}
      <div className="flex items-center gap-3">
        {/* ERIC Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-accent-green to-accent-cyan flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f1117" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
            </svg>
          </div>
          <span className="text-[15px] font-extrabold tracking-wider text-text-primary">
            ERIC
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-border-default" />

        {/* Status Pill */}
        <div className="flex items-center gap-2 bg-bg-surface rounded-full px-3 py-1.5 border border-border-default">
          <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse-glow" />
          <span className="text-xs font-medium text-text-secondary">
            On Mission
          </span>
          <span className="text-xs font-mono font-semibold text-accent-green">
            1234
          </span>
          {/* Pause Icon */}
          <button
            id="btn-pause-mission"
            className="ml-1 w-5 h-5 rounded flex items-center justify-center hover:bg-bg-hover transition-colors"
            title="Pause Mission"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="#94a3b8">
              <rect x="1" y="1" width="3" height="8" rx="0.5" />
              <rect x="6" y="1" width="3" height="8" rx="0.5" />
            </svg>
          </button>
        </div>

        {/* Quick Goal Button */}
        <button
          id="btn-quick-goal"
          className="flex items-center gap-1.5 bg-bg-surface hover:bg-bg-hover border border-border-default text-text-secondary hover:text-text-primary text-xs font-semibold rounded-lg px-3 py-1.5 transition-all duration-200 hover:border-accent-green/40"
        >
          QUICK GOAL
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6h8M7 3l3 3-3 3" />
          </svg>
        </button>
      </div>

      {/* ─── Center Section ─── */}
      <div className="flex items-center gap-4">
        {/* Battery */}
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-4 rounded-sm border border-text-muted p-[2px]">
            <div
              className="h-full rounded-[1px] bg-accent-green transition-all duration-500"
              style={{ width: `${batteryPercent}%` }}
            />
            <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[3px] h-2 rounded-r-[1px] bg-text-muted" />
          </div>
          <span className="text-xs font-mono font-semibold text-accent-green">
            {batteryPercent}%
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-4 bg-border-default" />

        {/* Signal Strength */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-end gap-[2px] h-3.5">
            {[3, 5, 7, 9, 11].map((h, i) => (
              <div
                key={i}
                className={`w-[3px] rounded-[1px] transition-colors ${
                  i < 4 ? "bg-accent-green" : "bg-text-muted/30"
                }`}
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-text-secondary">4G</span>
        </div>

        {/* Divider */}
        <div className="w-px h-4 bg-border-default" />

        {/* Failsafe Badge */}
        <div className="flex items-center gap-1.5 bg-accent-green/10 border border-accent-green/20 rounded-full px-2.5 py-1">
          <span className="text-[10px] font-semibold text-accent-green tracking-wide">
            Failsafe Okay
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse-glow" />
        </div>

        {/* System Badge */}
        <div className="flex items-center gap-1.5 bg-accent-green/10 border border-accent-green/20 rounded-full px-2.5 py-1">
          <span className="text-[10px] font-semibold text-accent-green tracking-wide">
            System Okay
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse-glow" />
        </div>
      </div>

      {/* ─── Right Section ─── */}
      <div className="flex items-center gap-3">
        {/* Map View Label */}
        <div className="flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
            <line x1="8" y1="2" x2="8" y2="18" />
            <line x1="16" y1="6" x2="16" y2="22" />
          </svg>
          <span className="text-xs font-medium text-text-secondary">
            Map View
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-border-default" />

        {/* Mode Toggle */}
        <div
          id="mode-toggle"
          className="flex items-center bg-bg-surface rounded-lg border border-border-default overflow-hidden"
        >
          <button
            id="btn-mode-auto"
            onClick={() => setMode("AUTO")}
            className={`text-[11px] font-bold tracking-wider px-3 py-1.5 transition-all duration-200 ${
              mode === "AUTO"
                ? "bg-accent-green text-bg-primary"
                : "text-text-muted hover:text-text-secondary"
            }`}
          >
            AUTO
          </button>
          <button
            id="btn-mode-manual"
            onClick={() => setMode("MANUAL")}
            className={`text-[11px] font-bold tracking-wider px-3 py-1.5 transition-all duration-200 ${
              mode === "MANUAL"
                ? "bg-accent-green text-bg-primary"
                : "text-text-muted hover:text-text-secondary"
            }`}
          >
            MANUAL
          </button>
        </div>

        {/* Initiate Button */}
        <button
          id="btn-initiate"
          className="flex items-center gap-1.5 bg-gradient-to-r from-accent-green to-emerald-500 hover:from-accent-green hover:to-emerald-400 text-bg-primary text-xs font-bold tracking-wider rounded-lg px-4 py-2 transition-all duration-200 shadow-[0_0_20px_rgba(74,222,128,0.2)] hover:shadow-[0_0_30px_rgba(74,222,128,0.35)]"
        >
          INITIATE
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6h8M7 3l3 3-3 3" />
          </svg>
        </button>
      </div>
    </header>
  );
}
