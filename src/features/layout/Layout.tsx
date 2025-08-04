import Sidebar from "../sidebar/Sidebar";
import MapView from "../map/MapView";
import TimelineSlider from "../timeline/TimelineSlider";
import ToggleThemeButton from "../../components/ToggleThemeButton";

const Layout = () => {
  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Header with Theme Toggle */}
        <header className="flex justify-end items-center p-4 border-b border-border">
          <ToggleThemeButton />
        </header>

        {/* Map View */}
        <main className="flex-1 overflow-hidden">
          <MapView />
        </main>

        {/* Timeline Slider */}
        <footer className="border-t border-border p-4">
          <TimelineSlider />
        </footer>
      </div>
    </div>
  );
};

export default Layout;
