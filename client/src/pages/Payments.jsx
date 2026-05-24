import { useEffect, useState } from "react";
import axios from "axios";

export default function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/payments")
      .then((res) => setPayments(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ background: "#F3F4F6", minHeight: "100vh", padding: "24px" }}>
      <h1 style={{ marginBottom: "20px" }}>Payment History</h1>

      <table
        border="1"
        cellPadding="12"
        style={{
          width: "100%",
          background: "white",
          borderCollapse: "collapse",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead style={{ background: "#0A2A5E", color: "white" }}>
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
          {payments.map((item) => (
            <tr key={item.id}>
              <td>#{item.id}</td>
              <td>{item.tenant}</td>
              <td>{item.property}</td>
              <td>₹ {item.amount}</td>
              <td>{item.date}</td>
              <td>
                <span style={{
                  padding: "6px 12px",
                  borderRadius: "5px",
                  color: "white",
                  background:
                    item.status === "Paid" ? "green" :
                    item.status === "Pending" ? "orange" : "red",
                }}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}