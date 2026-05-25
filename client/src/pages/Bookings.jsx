import { useState } from "react";

export default function Bookings() {
  const [filter, setFilter] = useState("ALL");

  const bookings = [
    {
      id: "BKG001",
      tenant: "John Doe",
      property: "Green Villa",
      date: "2026-05-10",
      status: "Confirmed",
    },
    {
      id: "BKG002",
      tenant: "Sara Smith",
      property: "Sunrise Apartments",
      date: "2026-05-12",
      status: "Pending",
    },
    {
      id: "BKG003",
      tenant: "Ravi Kumar",
      property: "Blue Heights",
      date: "2026-05-15",
      status: "Cancelled",
    },
    {
      id: "BKG004",
      tenant: "Anjali Verma",
      property: "Lake View Homes",
      date: "2026-05-18",
      status: "Confirmed",
    },
  ];

  const filteredBookings =
    filter === "ALL"
      ? bookings
      : bookings.filter((b) => b.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "#2ecc71";
      case "Pending":
        return "#f39c12";
      case "Cancelled":
        return "#e74c3c";
      default:
        return "#7f8c8d";
    }
  };

  return (
    <div style={styles.container}>
      <h2>🏠 Booking Management</h2>

      {/* FILTER BUTTONS */}
      <div style={styles.filterBox}>
        {["ALL", "Confirmed", "Pending", "Cancelled"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            style={{
              ...styles.filterBtn,
              background: filter === item ? "#0B2B5B" : "#eee",
              color: filter === item ? "#fff" : "#000",
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Tenant</th>
              <th>Property</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredBookings.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.tenant}</td>
                <td>{b.property}</td>
                <td>{b.date}</td>
                <td>
                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "5px",
                      color: "#fff",
                      background: getStatusColor(b.status),
                      fontSize: "12px",
                    }}
                  >
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ========== STYLES ========== */

const styles = {
  container: {
    padding: "20px",
  },

  filterBox: {
    margin: "15px 0",
    display: "flex",
    gap: "10px",
  },

  filterBtn: {
    padding: "8px 12px",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },

  tableWrapper: {
    marginTop: "20px",
    background: "#fff",
    padding: "10px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};