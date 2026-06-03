import { useState } from "react";

export default function CameraOverlay() {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <div
      id="camera-overlay"
      className="absolute bottom-4 left-4 z-20 flex items-stretch gap-2 animate-slide-up"
    >
      {/* Vertical Slider */}
      <div className="flex flex-col items-center justify-between py-2">
        <span className="text-[8px] font-mono text-text-muted mb-1">+</span>
        <div className="relative w-5 h-[128px] flex items-center justify-center">
          <div className="absolute w-1 h-full bg-bg-elevated rounded-full overflow-hidden">
            <div
              className="absolute bottom-0 w-full bg-accent-green/60 rounded-full transition-all duration-150"
              style={{ height: `${sliderValue}%` }}
            />
          </div>
          <input
            id="camera-zoom-slider"
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="absolute w-[128px] h-5 opacity-0 cursor-pointer"
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "center center",
            }}
            title="Camera Zoom"
          />
          {/* Thumb indicator */}
          <div
            className="absolute w-3 h-3 bg-accent-green rounded-full border-2 border-bg-primary shadow-[0_0_8px_rgba(74,222,128,0.4)] pointer-events-none transition-all duration-150"
            style={{ bottom: `calc(${sliderValue}% - 6px)` }}
          />
        </div>
        <span className="text-[8px] font-mono text-text-muted mt-1">−</span>
      </div>

      {/* Camera Feed */}
      <div className="relative w-[240px] h-[160px] rounded-xl overflow-hidden border border-border-bright bg-bg-primary shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
        {/* Simulated camera feed background */}
        <div className="absolute inset-0 bg-gradient-to-br from-bg-surface via-bg-elevated to-bg-surface">
          {/* Scan lines effect */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
          }} />

          {/* Camera perspective grid */}
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 240 160">
            {/* Horizon line */}
            <line x1="0" y1="70" x2="240" y2="70" stroke="#4ade80" strokeWidth="0.5" />
            {/* Perspective lines */}
            <line x1="120" y1="70" x2="0" y2="160" stroke="#4ade80" strokeWidth="0.3" />
            <line x1="120" y1="70" x2="240" y2="160" stroke="#4ade80" strokeWidth="0.3" />
            <line x1="120" y1="70" x2="60" y2="160" stroke="#4ade80" strokeWidth="0.3" />
            <line x1="120" y1="70" x2="180" y2="160" stroke="#4ade80" strokeWidth="0.3" />
            {/* Ground grid */}
            <line x1="0" y1="100" x2="240" y2="100" stroke="#4ade80" strokeWidth="0.3" />
            <line x1="0" y1="130" x2="240" y2="130" stroke="#4ade80" strokeWidth="0.3" />
          </svg>

          {/* Simulated detected object box */}
          <div className="absolute top-[45%] left-[35%] w-12 h-14 border border-accent-yellow/50 rounded-sm">
            <div className="absolute -top-4 left-0 text-[7px] font-mono text-accent-yellow bg-accent-yellow/10 px-1 rounded">
              OBJ 87%
            </div>
          </div>
        </div>

        {/* Camera label */}
        <div className="absolute top-2 left-2 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-red animate-pulse-glow" />
          <span className="text-[9px] font-mono font-semibold text-text-primary/80 tracking-wider">
            CAM-01
          </span>
        </div>

        {/* Timestamp */}
        <div className="absolute top-2 right-2">
          <span className="text-[8px] font-mono text-text-muted">
            1080p · 30fps
          </span>
        </div>

        {/* Bottom info bar */}
        <div className="absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-black/60 to-transparent flex items-end px-2 pb-1">
          <span className="text-[8px] font-mono text-text-muted">
            Front Camera · IR Off
          </span>
          <div className="flex-1" />
          <button
            id="btn-cam-expand"
            className="text-text-muted hover:text-text-primary transition-colors"
            title="Expand Camera"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>

        {/* Center crosshair */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-6 h-6">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-1.5 bg-text-primary/30" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-1.5 bg-text-primary/30" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-px w-1.5 bg-text-primary/30" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-px w-1.5 bg-text-primary/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
