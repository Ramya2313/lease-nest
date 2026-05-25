import { useState } from "react";

export default function Maintenance() {
  const [filter, setFilter] = useState("ALL");

  const requests = [
    {
      id: "MNT001",
      tenant: "John Doe",
      property: "Green Villa",
      issue: "Leaking tap in kitchen",
      date: "2026-05-10",
      status: "Pending",
    },
    {
      id: "MNT002",
      tenant: "Sara Smith",
      property: "Sunrise Apartments",
      issue: "AC not working",
      date: "2026-05-12",
      status: "In Progress",
    },
    {
      id: "MNT003",
      tenant: "Ravi Kumar",
      property: "Blue Heights",
      issue: "Broken window",
      date: "2026-05-14",
      status: "Resolved",
    },
  ];

  const filteredRequests =
    filter === "ALL"
      ? requests
      : requests.filter((r) => r.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case "Resolved":
        return "#2ecc71";
      case "In Progress":
        return "#f39c12";
      case "Pending":
        return "#e74c3c";
      default:
        return "#7f8c8d";
    }
  };

  return (
    <div style={styles.container}>
      <h2>🛠 Maintenance Requests</h2>

      {/* FILTER BUTTONS */}
      <div style={styles.filterBox}>
        {["ALL", "Pending", "In Progress", "Resolved"].map((item) => (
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

      {/* TABLE OR EMPTY STATE */}
      <div style={styles.tableWrapper}>
        {filteredRequests.length === 0 ? (
          <p style={styles.emptyText}>No maintenance requests found</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Tenant</th>
                <th>Property</th>
                <th>Issue</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.tenant}</td>
                  <td>{r.property}</td>
                  <td>{r.issue}</td>
                  <td>{r.date}</td>
                  <td>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "6px",
                        color: "#fff",
                        background: getStatusColor(r.status),
                        fontSize: "12px",
                      }}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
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
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  emptyText: {
    textAlign: "center",
    padding: "20px",
    color: "#888",
  },
};