import { NavLink } from "react-router-dom";
import {
  IconLayoutDashboard,
  IconBuilding,
  IconCreditCard,
  IconUsers,
  IconCalendarCheck,
  IconTool,
  IconLogout,
  IconBuildingEstate,
} from "@tabler/icons-react";

const navItems = [
  { to: "/", icon: IconLayoutDashboard, label: "Dashboard" },
  { to: "/properties", icon: IconBuilding, label: "Properties" },
  { to: "/payments", icon: IconCreditCard, label: "Payments" },
  { to: "/tenants", icon: IconUsers, label: "Tenants" },
  { to: "/bookings", icon: IconCalendarCheck, label: "Bookings" },
  { to: "/maintenance", icon: IconTool, label: "Maintenance" },
];

export default function Sidebar() {
  return (
    <aside style={{
      position: "fixed",
      top: 0,
      left: 0,
      height: "100vh",
      width: "224px",
      background: "#581c87",
      display: "flex",
      flexDirection: "column",
      zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{
        padding: "24px 20px",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "600",
      }}>
        <IconBuildingEstate size={22} color="#c084fc" />
        LeaseNest
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: "2px" }}>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              borderRadius: "8px",
              fontSize: "14px",
              textDecoration: "none",
              color: isActive ? "#c084fc" : "rgba(255,255,255,0.55)",
              background: isActive ? "rgba(192,132,252,0.15)" : "transparent",
              transition: "all 0.15s",
            })}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Sign out */}
      <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <button
          onClick={() => {
            localStorage.removeItem("isLoggedIn");
            window.location.href = "/login";
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 12px",
            borderRadius: "8px",
            fontSize: "14px",
            color: "rgba(248,113,113,0.8)",
            background: "none",
            border: "none",
            cursor: "pointer",
            width: "100%",
          }}
        >
          <IconLogout size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
}