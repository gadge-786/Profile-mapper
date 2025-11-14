import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProfile } from "../Services/api";
import type { Profile } from "../types";
import LoadingSpinner from "./LoadingSpinner";
import MapModal from "./MapModal";

export default function ProfileDetails() {
  const { id } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    if (!id) return;

    let mounted = true;

    setLoading(true);
    setError(null);

    (async () => {
      try {
        const p = await getProfile(Number(id));
        if (mounted) setProfile(p);
      } catch (err) {
        if (mounted) setError(String(err));
      } finally {
        // DON'T return from finally — just set state conditionally
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600">Error: {error}</div>;
  if (!profile) return <div>Not found</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
      <div className="flex gap-4">
        <img src={profile.photo} alt={profile.name} className="w-32 h-32 object-cover rounded" />
        <div>
          <h2 className="text-xl font-semibold">{profile.name}</h2>
          <p className="text-slate-600">{profile.description}</p>
          <p className="text-sm mt-2">{profile.address}</p>
          <p className="text-sm mt-1">Email: {profile.email}</p>
          <div className="mt-4">
            <button onClick={() => setShowMap(true)} className="px-3 py-1 bg-blue-600 text-white rounded">
              Show on map
            </button>
          </div>
        </div>
      </div>

      {showMap && <MapModal profile={profile} onClose={() => setShowMap(false)} />}
    </div>
  );
}