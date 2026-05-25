import { useState } from "react";

export default function PaymentHistory() {
  const [filter, setFilter] = useState("ALL");

  const payments = [
    {
      id: "PAY001",
      tenant: "John Doe",
      property: "Green Villa",
      amount: 12000,
      date: "2026-05-10",
      status: "Paid",
    },
    {
      id: "PAY002",
      tenant: "Sara Smith",
      property: "Sunrise Apartments",
      amount: 8000,
      date: "2026-05-12",
      status: "Pending",
    },
    {
      id: "PAY003",
      tenant: "Ravi Kumar",
      property: "Blue Heights",
      amount: 15000,
      date: "2026-05-01",
      status: "Overdue",
    },
    {
      id: "PAY004",
      tenant: "Anjali Verma",
      property: "Lake View Homes",
      amount: 10000,
      date: "2026-05-18",
      status: "Paid",
    },
  ];

  const filteredPayments =
    filter === "ALL"
      ? payments
      : payments.filter((p) => p.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return "#2ecc71";
      case "Pending":
        return "#f39c12";
      case "Overdue":
        return "#e74c3c";
      default:
        return "#7f8c8d";
    }
  };

  return (
    <div style={styles.container}>
      <h2>💳 Payment History</h2>

      {/* FILTER BUTTONS */}
      <div style={styles.filterBox}>
        {["ALL", "Paid", "Pending", "Overdue"].map((item) => (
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
              <th>Payment ID</th>
              <th>Tenant</th>
              <th>Property</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredPayments.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.tenant}</td>
                <td>{p.property}</td>
                <td>₹{p.amount}</td>
                <td>{p.date}</td>
                <td>
                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "5px",
                      color: "#fff",
                      background: getStatusColor(p.status),
                      fontSize: "12px",
                    }}
                  >
                    {p.status}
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