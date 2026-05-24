import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white fixed p-5">
      <h1 className="text-2xl font-bold mb-8">LeaseNest</h1>

      <nav className="space-y-4">
        <Link to="/" className="block hover:text-blue-400">Dashboard</Link>
        <Link to="/properties" className="block hover:text-blue-400">Properties</Link>
        <Link to="/payments" className="block hover:text-blue-400">Payments</Link>
        <Link to="/tenants" className="block hover:text-blue-400">Tenants</Link>
        <Link to="/bookings" className="block hover:text-blue-400">Bookings</Link>
        <Link to="/maintenance" className="block hover:text-blue-400">Maintenance</Link>
      </nav>
    </div>
  );
}