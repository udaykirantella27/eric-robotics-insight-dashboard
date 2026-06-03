import TopBar from "./components/TopBar";
import LeftSidebar from "./components/LeftSidebar";
import MapCanvas from "./components/MapCanvas";
import CameraOverlay from "./components/CameraOverlay";
import ControlPanel from "./components/ControlPanel";

export default function App() {
  return (
    <div
      id="app-root"
      className="h-screen w-screen flex flex-col bg-bg-primary overflow-hidden"
    >
      {/* Top Bar — fixed 52px height */}
      <TopBar />

      {/* Main Content — sidebar + canvas */}
      <div className="flex flex-1 min-h-0">
        {/* Left Sidebar — 56px wide */}
        <LeftSidebar />

        {/* Map Canvas — fills remaining space, contains overlays */}
        <div className="relative flex-1 min-w-0">
          <MapCanvas />

          {/* Bottom-left: Camera Overlay */}
          <CameraOverlay />

          {/* Bottom-right: Control Panel */}
          <ControlPanel />
        </div>
      </div>
    </div>
  );
}
