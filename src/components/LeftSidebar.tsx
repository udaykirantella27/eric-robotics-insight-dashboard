import { useState } from "react";

const sidebarItems = [
  {
    id: "nav-grid",
    label: "Dashboard",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "nav-map",
    label: "Map",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
        <line x1="8" y1="2" x2="8" y2="18" />
        <line x1="16" y1="6" x2="16" y2="22" />
      </svg>
    ),
  },
  {
    id: "nav-waypoint",
    label: "Waypoints",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: "nav-zone",
    label: "Zones",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l9 4.5v7L12 22l-9-8.5v-7L12 2z" />
      </svg>
    ),
  },
  {
    id: "nav-timeline",
    label: "Timeline",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id: "nav-operator",
    label: "Operator",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

export default function LeftSidebar() {
  const [active, setActive] = useState("nav-map");

  return (
    <aside
      id="left-sidebar"
      className="w-[56px] bg-bg-primary border-r border-border-default flex flex-col items-center py-3 gap-1 select-none"
    >
      {sidebarItems.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            id={item.id}
            title={item.label}
            onClick={() => setActive(item.id)}
            className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group ${
              isActive
                ? "bg-accent-green/15 text-accent-green shadow-[0_0_12px_rgba(74,222,128,0.1)]"
                : "text-text-muted hover:text-text-secondary hover:bg-bg-hover"
            }`}
          >
            {isActive && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-accent-green" />
            )}
            {item.icon}
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-bg-elevated text-text-primary text-[10px] font-medium rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 border border-border-default shadow-lg z-50">
              {item.label}
            </div>
          </button>
        );
      })}

      {/* Bottom spacer + settings */}
      <div className="flex-1" />
      <div className="w-8 h-px bg-border-default mb-2" />
      <button
        id="nav-settings"
        title="Settings"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-text-muted hover:text-text-secondary hover:bg-bg-hover transition-all duration-200 group relative"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
        <div className="absolute left-full ml-2 px-2 py-1 bg-bg-elevated text-text-primary text-[10px] font-medium rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 border border-border-default shadow-lg z-50">
          Settings
        </div>
      </button>
    </aside>
  );
}
