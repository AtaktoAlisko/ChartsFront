import React from "react";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const TrackMap = ({ positions }) => {
  if (!positions || positions.length === 0) return null;

  return (
    <section className="card">
      <h2 className="card__title">Track Map</h2>
      <div className="map-container">
        <MapContainer
          center={positions[0]}
          zoom={13}
          style={{ height: "400px", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <Polyline positions={positions} color="#ef4444" />
        </MapContainer>
      </div>
    </section>
  );
};

export default TrackMap;
