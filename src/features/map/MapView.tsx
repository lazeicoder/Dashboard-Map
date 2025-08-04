'use client';

import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Button } from '../../components/ui/button';

const DEFAULT_CENTER: [number, number] = [22.5726, 88.3639]; // Kolkata
const DEFAULT_ZOOM = 10;

// Reset button component using Leaflet map instance
const ResetViewButton = () => {
  const map = useMap();

  const handleReset = () => {
    map.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
  };

  return (
    <div className="absolute top-4 right-4 z-[1000]">
      <Button onClick={handleReset} size="sm" variant="outline">
        Reset View
      </Button>
    </div>
  );
};

const MapView = () => {
  return (
    <div className="flex items-center justify-center flex-1 p-4 bg-background relative">
      <div className="w-[80vw] h-[80vh] max-w-6xl border rounded-lg overflow-hidden shadow relative">
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={DEFAULT_ZOOM}
          scrollWheelZoom={false}
          zoomControl={false}
          doubleClickZoom={false}
          dragging={true}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>'
            url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
          />
          <ResetViewButton />
        </MapContainer>
      </div>
    </div>
  );
};

export default MapView;
