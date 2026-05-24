import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import Payments from "./pages/Payments";
import Tenants from "./pages/Tenants";
import Bookings from "./pages/Bookings";
import Maintenance from "./pages/Maintenance";
import PaymentHistory from "./pages/PaymentHistory";
import Sidebar from "./components/layout/Sidebar";

function Layout() {
  const location = useLocation();
  const hideSidebar = ["/login", "/register"].includes(location.pathname);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {!hideSidebar && <Sidebar />}
      <main style={{
        flex: 1,
        marginLeft: hideSidebar ? "0" : "224px",
        background: "#f4f6f9",
        minHeight: "100vh",
      }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/tenants" element={<Tenants />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/payment-history" element={<PaymentHistory />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;