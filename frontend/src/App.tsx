import { Routes, Route, Link } from "react-router-dom";
import ProfileList from "./components/ProfileList";
import ProfileDetails from "./components/ProfileDetails";
import AdminDashboard from "./admin/AdminDashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4 flex justify-between">
        <h1 className="text-xl font-semibold">Profile Mapper</h1>
        <nav className="space-x-4">
          <Link to="/" className="text-slate-600">Home</Link>
          <Link to="/admin" className="text-slate-600">Admin</Link>
        </nav>
      </header>

      <main className="p-4">
        <Routes>
          <Route path="/" element={<ProfileList />} />
          <Route path="/profile/:id" element={<ProfileDetails />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
    </div>
  );
}