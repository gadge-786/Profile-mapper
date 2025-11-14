// src/components/ProfileList.tsx
import { useEffect, useMemo, useState } from "react";
import { getProfiles } from "../Services/api";
import type { Profile } from "../types";
import ProfileCard from "./ProfileCard";
import LoadingSpinner from "./LoadingSpinner";
import MapModal from "./MapModal";

export default function ProfileList() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState<string>("");
  const [selected, setSelected] = useState<Profile | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const data = await getProfiles();
        if (!mounted) return;
        // Ensure it's an array
        if (!Array.isArray(data)) {
          console.error("ProfileList: expected array from getProfiles(), got:", data);
          setError("Invalid data from server. Check console.");
          setProfiles([]);
        } else {
          setProfiles(data);
        }
      } catch (err) {
        if (!mounted) return;
        console.error("ProfileList: getProfiles error", err);
        setError(String(err));
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!ql) return profiles;
    return profiles.filter((p) => {
      const inName = p.name?.toLowerCase().includes(ql);
      const inAddress = (p.address || "").toLowerCase().includes(ql);
      const inInterests = (p.interests || []).some((i) => i.toLowerCase().includes(ql));
      return inName || inAddress || inInterests;
    });
  }, [q, profiles]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600 p-4">Error: {error}</div>;

  // Defensive: ensure filtered is an array
  const safeFiltered = Array.isArray(filtered) ? filtered : [];

  // If filtered wasn't an array, show debug hint
  if (!Array.isArray(filtered)) {
    console.error("ProfileList: filtered is not an array", filtered);
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name, address, interests..."
          className="border p-2 rounded flex-1"
        />
      </div>

      {safeFiltered.length === 0 ? (
        <div className="text-center text-slate-500">
          No profiles to show. {profiles.length === 0 ? "Try seeding your backend / check API." : null}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {safeFiltered.map((p) => (
            <ProfileCard key={p.id} profile={p} onShowSummary={() => setSelected(p)} />
          ))}
        </div>
      )}

      {selected && <MapModal profile={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}