import { useEffect, useState } from "react";
import axios from "axios";

export default function PaymentHistory() {
  const [payments, setPayments] = useState([]);

  // ✅ THIS IS CORRECT PLACE (inside component)
  useEffect(() => {
    axios.get("http://localhost:5000/api/payments")
      .then((res) => setPayments(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>💰 Payment History</h2>

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tenant ID</th>
            <th>Property ID</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.tenant_id}</td>
              <td>{p.property_id}</td>
              <td>{p.amount}</td>
              <td>{p.payment_date}</td>
              <td style={{ color: p.status === "Paid" ? "green" : "red" }}>
                {p.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}