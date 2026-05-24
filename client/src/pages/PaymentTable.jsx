import { useEffect, useState } from "react";
import API from "../services/api";

export default function PaymentTable() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    API.get("/api/payments").then((res) => {
      setPayments(res.data);
    });
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Tenant</th>
          <th>Property</th>
          <th>Amount</th>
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
            <td>{p.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}