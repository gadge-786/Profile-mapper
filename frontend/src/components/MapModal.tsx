// src/components/MapModal.tsx
import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { Profile } from "../types";
import LoadingSpinner from "./LoadingSpinner";
import L from "leaflet";

// Fix for default marker icon issues with Vite+Leaflet
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapModal({ profile, onClose }: { profile: Profile; onClose: () => void }) {
  const [coord, setCoord] = useState<{ lat: number; lng: number } | null>(
    profile.lat && profile.lng ? { lat: profile.lat, lng: profile.lng } : null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // UseMemo for a concise map center initial position
  const center = useMemo(() => (coord ? [coord.lat, coord.lng] : [20, 0]), [coord]);

  useEffect(() => {
    if (coord) return; // already have lat/lng

    if (!profile.address) {
      setError("No address provided");
      return;
    }

    let mounted = true;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        // Nominatim geocoding (OpenStreetMap). It is free but rate-limited.
        // Optionally you can add &email=your@email to respect their policy.
        const q = encodeURIComponent(profile.address);
        const url = `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`;
        const res = await fetch(url, {
          headers: {
            // Nominatim wants a referer or user agent. Browser adds referer automatically.
            "Accept-Language": "en",
          },
        });
        const data = await res.json();
        if (!mounted) return;
        if (data && data[0]) {
          const lat = parseFloat(data[0].lat);
          const lng = parseFloat(data[0].lon);
          setCoord({ lat, lng });
        } else {
          setError("Address not found (Nominatim)");
        }
      } catch (err) {
        if (!mounted) return;
        setError(String(err));
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [coord, profile.address]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded shadow-lg w-full max-w-3xl h-3/4 overflow-hidden">
        <div className="p-3 flex justify-between items-center">
          <h2 className="font-semibold">{profile.name} — {profile.address}</h2>
          <button onClick={onClose} className="text-slate-600">Close</button>
        </div>

        <div className="h-[calc(100%-64px)]">
          {loading && <LoadingSpinner />}
          {error && <div className="p-4 text-red-600">{error}</div>}

          {coord && (
            <MapContainer center={center as [number, number]} zoom={13} style={{ height: "100%", width: "100%" }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[coord.lat, coord.lng] as [number, number]}>
                <Popup>
                  <div className="text-sm">
                    <strong>{profile.name}</strong>
                    <div>{profile.address}</div>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          )}
        </div>
      </div>
    </div>
  );
}