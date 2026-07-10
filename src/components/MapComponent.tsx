"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface Station {
  day: string;
  name: string;
  coords: [number, number];
}

interface MapComponentProps {
  pathLocations: Station[];
  activeStation: Station | null;
  polylinePositions: [number, number][];
}

const createCustomIcon = (day: string, isHovered: boolean) => {
  return L.divIcon({
    className: "custom-map-marker-badge",
    html: `
      <div style="
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${isHovered ? "26px" : "22px"}; 
        height: ${isHovered ? "26px" : "22px"}; 
        background: ${isHovered ? "#12110F" : "#BA9444"}; 
        border: 2px solid #FCFAF7; 
        border-radius: 50%; 
        box-shadow: 0 4px 10px rgba(112,84,28,0.15);
        color: #FCFAF7;
        font-family: monospace;
        font-size: ${isHovered ? "10px" : "9px"};
        font-weight: 600;
        transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
      ">
        ${day}
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
};

function MapRecenter({ coords }: { coords: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.setView(coords, 7, { animate: true, duration: 0.8 });
    } else {
      map.setView([26.5, 81.5], 5.5, { animate: true, duration: 0.8 });
    }
  }, [coords, map]);
  return null;
}

export default function MapComponent({ pathLocations, activeStation, polylinePositions }: MapComponentProps) {
  return (
    <MapContainer 
      center={[26.5, 81.5]} 
      zoom={5.5} 
      className="w-full h-full"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      <MapRecenter coords={activeStation ? activeStation.coords : null} />

      <Polyline 
        positions={polylinePositions} 
        color="#BA9444" 
        weight={2} 
        dashArray="4, 6"
      />

      {pathLocations.map((loc) => {
        const isHovered = activeStation?.name === loc.name;
        return (
          <Marker
            key={loc.name}
            position={loc.coords}
            icon={createCustomIcon(loc.day, isHovered)}
          >
            <Popup className="font-sans text-xs">
              <strong className="font-serif text-sm block text-[#12110F]">{loc.name}</strong>
              <span className="text-[#927334] font-mono text-[10px]">Station Corridor — Day {loc.day}</span>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}