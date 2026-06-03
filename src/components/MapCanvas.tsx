export default function MapCanvas() {
  return (
    <main
      id="map-canvas"
      className="relative flex-1 bg-bg-surface overflow-hidden"
    >
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="grid-pattern"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      {/* Coordinate axes */}
      <div className="absolute left-6 bottom-6 flex items-end gap-0 opacity-30">
        <div className="flex flex-col items-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#4ade80" strokeWidth="1.5">
            <path d="M6 10V2M3 5l3-3 3 3" />
          </svg>
          <div className="w-px h-12 bg-accent-green" />
        </div>
        <div className="flex items-center">
          <div className="h-px w-12 bg-accent-red" />
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#ef4444" strokeWidth="1.5">
            <path d="M2 6h8M7 3l3 3-3 3" />
          </svg>
        </div>
      </div>

      {/* Center crosshair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="relative w-16 h-16">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border border-accent-green/20" />
          {/* Cross lines */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-accent-green/15" />
          <div className="absolute left-1/2 top-0 h-full w-px bg-accent-green/15" />
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-green/40" />
        </div>
      </div>

      {/* Robot position marker */}
      <div className="absolute top-[45%] left-[52%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {/* Ping ring animation */}
          <div className="absolute inset-0 w-10 h-10 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full border border-accent-green/30 animate-ping" />
          {/* Robot icon */}
          <div className="relative w-8 h-8 rounded-full bg-accent-green/20 border-2 border-accent-green flex items-center justify-center shadow-[0_0_16px_rgba(74,222,128,0.3)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L19 7v10l-7 5-7-5V7l7-5z" />
              <circle cx="12" cy="12" r="2" fill="#4ade80" />
            </svg>
          </div>
          {/* Direction indicator */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <svg width="8" height="6" viewBox="0 0 8 6" fill="#4ade80">
              <polygon points="4,0 8,6 0,6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Map Canvas label */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-16">
        <div className="bg-bg-primary/60 backdrop-blur-sm border border-border-default rounded-xl px-6 py-3 flex flex-col items-center gap-1">
          <span className="text-sm font-semibold text-text-secondary tracking-wide">
            Map Canvas
          </span>
          <span className="text-[10px] text-text-muted font-mono">
            SLAM · Occupancy Grid
          </span>
        </div>
      </div>

      {/* Top-left info badge */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 animate-slide-up">
        <div className="bg-bg-primary/80 backdrop-blur-sm border border-border-default rounded-lg px-3 py-2 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse-glow" />
          <span className="text-[10px] font-mono text-text-secondary">
            LAT 37.7749 · LNG -122.4194
          </span>
        </div>
        <div className="bg-bg-primary/80 backdrop-blur-sm border border-border-default rounded-lg px-3 py-2 flex items-center gap-2">
          <span className="text-[10px] font-mono text-text-muted">HEADING</span>
          <span className="text-[10px] font-mono font-semibold text-accent-cyan">
            045.2°
          </span>
          <span className="text-[10px] font-mono text-text-muted ml-2">SPD</span>
          <span className="text-[10px] font-mono font-semibold text-accent-green">
            1.2 m/s
          </span>
        </div>
      </div>

      {/* Top-right zoom controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-1 animate-slide-up">
        <button
          id="btn-zoom-in"
          className="w-8 h-8 bg-bg-primary/80 backdrop-blur-sm border border-border-default rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 3v8M3 7h8" />
          </svg>
        </button>
        <button
          id="btn-zoom-out"
          className="w-8 h-8 bg-bg-primary/80 backdrop-blur-sm border border-border-default rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 7h8" />
          </svg>
        </button>
        <div className="w-8 h-px bg-border-default my-1" />
        <button
          id="btn-recenter"
          className="w-8 h-8 bg-bg-primary/80 backdrop-blur-sm border border-border-default rounded-lg flex items-center justify-center text-text-secondary hover:text-accent-green hover:bg-bg-hover transition-colors"
          title="Re-center"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
          </svg>
        </button>
      </div>

      {/* Scale bar */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-40">
        <div className="h-px w-16 bg-text-secondary" />
        <span className="text-[9px] font-mono text-text-muted">10m</span>
      </div>
    </main>
  );
}
