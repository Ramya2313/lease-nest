import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { getDashboardSummary } from "../api/dashboard";

export default function AdminDashboard() {
  const [data, setData] = useState({
    totalProperties: 0,
    totalTenants: 0,
    revenue: 0,
  });

  useEffect(() => {
    getDashboardSummary().then((res) => setData(res.data));
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-64 w-full p-6">

        {/* REAL DATA CARDS */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-5 rounded-xl shadow">
            <h2>Total Properties</h2>
            <p className="text-2xl font-bold">{data.totalProperties}</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <h2>Total Tenants</h2>
            <p className="text-2xl font-bold">{data.totalTenants}</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <h2>Total Revenue</h2>
            <p className="text-2xl font-bold">₹{data.revenue}</p>
          </div>

        </div>
      </div>
    </div>
  );
}