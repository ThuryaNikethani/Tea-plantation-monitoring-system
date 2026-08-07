"use client";

import "leaflet/dist/leaflet.css";
import { useRouter } from "next/navigation";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import { regions, type Region } from "@/lib/mockData";

const riskColor: Record<Region["risk"], string> = {
  Low: "#0ca30c",
  Medium: "#fab219",
  High: "#d03b3b",
};

export default function PlantationMap() {
  const router = useRouter();
  const center: [number, number] = [6.5, 80.5];

  return (
    <MapContainer center={center} zoom={8} className="h-full w-full" scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {regions.map((r) => (
        <CircleMarker
          key={r.id}
          center={[r.lat, r.lng]}
          radius={10 + r.diseaseActivity / 6}
          pathOptions={{
            color: riskColor[r.risk],
            fillColor: riskColor[r.risk],
            fillOpacity: 0.55,
            weight: 2,
          }}
          eventHandlers={{ click: () => router.push(`/regions/${r.id}`) }}
        >
          <Tooltip direction="top" offset={[0, -6]} opacity={1}>
            <div className="text-xs">
              <p className="font-semibold">{r.name}</p>
              <p>{r.district} · {r.zone}</p>
              <p>Risk: {r.risk} · {r.diseaseActivity} cases</p>
              <p>Rainfall (7d): {r.rainfall7d}mm</p>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
