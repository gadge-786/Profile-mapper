import type { Profile } from "../types";
import { Link } from "react-router-dom";

export default function ProfileCard({ profile, onShowSummary }: { profile: Profile, onShowSummary: () => void }) {
  return (
    <div className="bg-white p-4 rounded shadow flex flex-col">
      <img src={profile.photo} alt={profile.name} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-2 font-semibold">{profile.name}</h3>
      <p className="text-sm text-slate-600">{profile.description}</p>
      <p className="text-xs text-slate-400 mt-2">{profile.address}</p>

      <div className="mt-auto flex gap-2">
        <button onClick={onShowSummary} className="px-3 py-1 bg-blue-600 text-white rounded">Summary</button>
        <Link to={`/profile/${profile.id}`} className="px-3 py-1 border rounded text-slate-700">Details</Link>
      </div>
    </div>
  );
}
