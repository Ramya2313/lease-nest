import Topbar from "../components/layout/Topbar";
import Card from "../components/Card";

export default function Dashboard() {
  const owner = {
    name: "Masangari Ramyakrishna",
    phone: "987654321",
    email: "ramya@gmail.com",
  };

  const properties = [
    { id: 1, name: "2BHK Apartment", location: "Hyderabad", rent: "₹15,000" },
  ];

  const payments = [
    { id: 1, tenant: "Ramya", property: "2BHK Apartment", amount: "₹15,000", status: "Paid" },
  ];

  return (
    <div style={{ background: "#f4f6f9", minHeight: "100vh" }}>
      <Topbar />
      <div style={{ padding: "24px" }}>
        <h2 style={{ marginBottom: "20px", color: "#1f2937" }}>Dashboard</h2>

        {/* Owner Details */}
        <div style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          marginBottom: "20px",
        }}>
          <h3 style={{ marginBottom: "12px", color: "#374151" }}>Owner Details</h3>
          <p><strong>Name:</strong> {owner.name}</p>
          <p><strong>Phone:</strong> {owner.phone}</p>
          <p><strong>Email:</strong> {owner.email}</p>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}>
          <Card title="Total Properties" value="5" />
          <Card title="Active Rentals" value="3" />
          <Card title="Payments" value="5" />
          <Card title="Available Properties" value="2" />
        </div>

        {/* Recent Properties */}
        <div style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          marginBottom: "24px",
        }}>
          <h3 style={{ marginBottom: "12px", color: "#374151" }}>Recent Properties</h3>
          {properties.map((p) => (
            <div key={p.id} style={{ padding: "12px 0", borderBottom: "1px solid #f3f4f6" }}>
              <h4>{p.name}</h4>
              <p style={{ color: "#6b7280", fontSize: "14px" }}>{p.location}</p>
              <strong style={{ color: "#7e22ce" }}>{p.rent}</strong>
            </div>
          ))}
        </div>

        {/* Payment History */}
        <div style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        }}>
          <h3 style={{ marginBottom: "12px", color: "#374151" }}>Payment History</h3>
          <table width="100%" style={{ borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #f3f4f6" }}>
                <th align="left" style={{ padding: "8px 0", color: "#6b7280" }}>Tenant</th>
                <th align="left" style={{ padding: "8px 0", color: "#6b7280" }}>Property</th>
                <th align="left" style={{ padding: "8px 0", color: "#6b7280" }}>Amount</th>
                <th align="left" style={{ padding: "8px 0", color: "#6b7280" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} style={{ borderBottom: "1px solid #f9fafb" }}>
                  <td style={{ padding: "10px 0" }}>{payment.tenant}</td>
                  <td style={{ padding: "10px 0" }}>{payment.property}</td>
                  <td style={{ padding: "10px 0" }}>{payment.amount}</td>
                  <td style={{ padding: "10px 0", color: "green", fontWeight: "500" }}>{payment.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}