import { useEffect, useState } from "react";
import { getProfiles, createProfile, deleteProfile } from "../Services/api";
import type { Profile } from "../types";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AdminDashboard() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getProfiles();
      setProfiles(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id: number) => {
    if(!confirm("Delete this profile?")) return;
    await deleteProfile(id);
    load();
  };

  const addSample = async () => {
    await createProfile({
      name: "New Person",
      photo: "https://i.pravatar.cc/150",
      description: "Add details then edit",
      address: "Delhi, India"
    });
    load();
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h2 className="text-lg font-semibold">Admin Dashboard</h2>
        <div>
          <button onClick={addSample} className="px-3 py-1 bg-green-600 text-white rounded">Add sample</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profiles.map(p => (
          <div key={p.id} className="p-3 bg-white rounded shadow">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-xs text-slate-500">{p.address}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => remove(p.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}