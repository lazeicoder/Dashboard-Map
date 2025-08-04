import {
  MapContainer,
  TileLayer,
  useMap,
  FeatureGroup,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';
import { EditControl } from 'react-leaflet-draw';
import { useState, useRef } from 'react';
import L from 'leaflet';
import { Button } from '../../components/ui/button';

const DEFAULT_CENTER: [number, number] = [22.5726, 88.3639]; // Kolkata

const ResetMapView = () => {
  const map = useMap();
  const handleReset = () => {
    map.setView(DEFAULT_CENTER, 12);
  };

  return (
    <Button
      onClick={handleReset}
      className="absolute top-4 right-4 z-[1000]"
      variant="outline"
    >
      Reset View
    </Button>
  );
};

const MapView = () => {
  const [polygons, setPolygons] = useState<L.Polygon[]>([]);
  const featureGroupRef = useRef<L.FeatureGroup>(null);

  const onCreated = (e: any) => {
    const layer = e.layer as L.Polygon;
    const latlngs = layer.getLatLngs()[0] as L.LatLng[];

    if (latlngs.length < 3) {
      alert('Polygon must have at least 3 points.');
      layer.remove();
      return;
    }

    if (latlngs.length > 12) {
      alert('Polygon cannot have more than 12 points.');
      layer.remove();
      return;
    }

    setPolygons((prev) => [...prev, layer]);
  };

  const onDeleted = (e: any) => {
    const layers = e.layers;
    layers.eachLayer((layer: any) => {
      setPolygons((prev) =>
        prev.filter((poly) => poly !== layer)
      );
    });
  };

  return (
    <div className="relative flex items-center justify-center flex-1 p-4 bg-background">
      <div className="w-[80vw] h-[80vh] max-w-6xl border rounded-lg overflow-hidden shadow relative">
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={12}
          className="w-full h-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>'
            url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
          />

          <FeatureGroup ref={featureGroupRef}>
            <EditControl
              position="topright"
              onCreated={onCreated}
              onDeleted={onDeleted}
              draw={{
                rectangle: false,
                circle: false,
                circlemarker: false,
                marker: false,
                polyline: false,
                polygon: {
                  shapeOptions: {
                    color: '#1d4ed8',
                    fillOpacity: 0.3,
                  },
                  allowIntersection: false,
                  showArea: true,
                },
              }}
            />
          </FeatureGroup>

          <ResetMapView />
        </MapContainer>
      </div>
    </div>
  );
};

export default MapView;
