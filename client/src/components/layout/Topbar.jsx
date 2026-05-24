import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div style={{
      background: "#fff",
      padding: "12px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid #e5e7eb",
      position: "sticky",
      top: 0,
      zIndex: 10,
    }}>
      <input
        type="text"
        placeholder="Search..."
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "8px 16px",
          width: "300px",
          fontSize: "14px",
          outline: "none",
          background: "#f9fafb",
        }}
      />
      <button
        onClick={handleLogout}
        style={{
          background: "#7e22ce",
          color: "#fff",
          border: "none",
          padding: "8px 20px",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "500",
        }}
      >
        Logout
      </button>
    </div>
  );
}