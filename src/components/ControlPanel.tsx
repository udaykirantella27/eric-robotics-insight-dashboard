import { useState, useCallback, useEffect } from "react";

export default function ControlPanel() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [isEstopHovered, setIsEstopHovered] = useState(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    if (["w", "a", "s", "d"].includes(key)) {
      setActiveKey(key);
    }
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    if (["w", "a", "s", "d"].includes(key)) {
      setActiveKey(null);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const dpadButton = (
    direction: string,
    label: string,
    className: string
  ) => {
    const isActive = activeKey === direction;
    return (
      <button
        id={`dpad-${direction}`}
        onMouseDown={() => setActiveKey(direction)}
        onMouseUp={() => setActiveKey(null)}
        onMouseLeave={() => activeKey === direction && setActiveKey(null)}
        className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold font-mono transition-all duration-100 ${className} ${
          isActive
            ? "bg-accent-green text-bg-primary scale-95 shadow-[0_0_12px_rgba(74,222,128,0.4)]"
            : "bg-bg-elevated text-text-secondary hover:bg-bg-hover hover:text-text-primary border border-border-default"
        }`}
        title={`Move ${label}`}
      >
        {label}
      </button>
    );
  };

  return (
    <div
      id="control-panel"
      className="absolute bottom-4 right-4 z-20 flex flex-col items-center gap-4 animate-slide-up"
    >
      {/* Emergency Stop Button */}
      <div className="relative">
        {/* Outer red ring */}
        <div
          className={`absolute -inset-2 rounded-full transition-all duration-300 ${
            isEstopHovered
              ? "bg-accent-red/20 shadow-[0_0_30px_rgba(239,68,68,0.4)]"
              : "bg-accent-red/5"
          }`}
        />
        <div className="absolute -inset-1 rounded-full border-2 border-accent-red/60" />
        <button
          id="btn-emergency-stop"
          onMouseEnter={() => setIsEstopHovered(true)}
          onMouseLeave={() => setIsEstopHovered(false)}
          className="relative w-[72px] h-[72px] rounded-full flex flex-col items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background:
              "repeating-linear-gradient(-45deg, #facc15, #facc15 4px, #1a1d27 4px, #1a1d27 8px)",
          }}
        >
          {/* Inner circle */}
          <div className="absolute inset-[6px] rounded-full bg-bg-primary border border-accent-red/40 flex flex-col items-center justify-center gap-0.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M15 9l-6 6M9 9l6 6" />
            </svg>
            <span className="text-[6px] font-extrabold text-accent-red tracking-widest leading-none">
              E-STOP
            </span>
          </div>
        </button>
      </div>

      {/* D-Pad Widget */}
      <div className="bg-bg-primary/80 backdrop-blur-sm border border-border-default rounded-2xl p-3 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
        <div className="flex flex-col items-center gap-1">
          {/* W (Forward) */}
          <div className="flex justify-center">
            {dpadButton("w", "W", "")}
          </div>

          {/* A (Left) + Center + D (Right) */}
          <div className="flex items-center gap-1">
            {dpadButton("a", "A", "")}

            {/* Center dot */}
            <div className="w-10 h-10 rounded-lg bg-bg-surface border border-border-default flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-text-muted/30 border border-text-muted/20" />
            </div>

            {dpadButton("d", "D", "")}
          </div>

          {/* S (Backward) */}
          <div className="flex justify-center">
            {dpadButton("s", "S", "")}
          </div>
        </div>

        {/* Label */}
        <div className="mt-2 text-center">
          <span className="text-[8px] font-mono text-text-muted tracking-widest">
            TELEOP · WASD
          </span>
        </div>
      </div>
    </div>
  );
}
