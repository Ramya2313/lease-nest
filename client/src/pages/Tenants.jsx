import { useState } from "react";

export default function Tenants() {
  const [tenants, setTenants] = useState([
    { id: 1, name: "Ramya", email: "ramya@gmail.com", phone: "9876543210", property: "2BHK Apartment", rent: "15000", status: "Paid", joinDate: "2025-05-01" },
    { id: 2, name: "Sai Kiran", email: "Sai@gmail.com", phone: "9876501234", property: "Villa House", rent: "25000", status: "Pending", joinDate: "2025-05-02" },
  ]);

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", property: "", rent: "", status: "Paid", joinDate: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const addTenant = () => {
    setTenants([...tenants, { id: tenants.length + 1, ...formData }]);
    setFormData({ name: "", email: "", phone: "", property: "", rent: "", status: "Paid", joinDate: "" });
  };

  return (
    <div style={{ background: "#f4f6f9", minHeight: "100vh", padding: "24px" }}>
      <h1>Tenants Management</h1>

      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", marginBottom: "20px" }}>
        <h2>Add Tenant</h2>
        <input type="text" name="name" placeholder="Tenant Name" value={formData.name} onChange={handleChange} style={inputStyle} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={inputStyle} />
        <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} style={inputStyle} />
        <input type="text" name="property" placeholder="Assigned Property" value={formData.property} onChange={handleChange} style={inputStyle} />
        <input type="text" name="rent" placeholder="Rent Amount" value={formData.rent} onChange={handleChange} style={inputStyle} />
        <input type="date" name="joinDate" value={formData.joinDate} onChange={handleChange} style={inputStyle} />
        <select name="status" value={formData.status} onChange={handleChange} style={inputStyle}>
          <option>Paid</option>
          <option>Pending</option>
        </select>
        <button onClick={addTenant} style={buttonStyle}>Add Tenant</button>
      </div>

      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px" }}>
        <h2>Tenant List</h2>
        <table width="100%" border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
          <thead style={{ background: "#0A2A5E", color: "white" }}>
            <tr>
              <th>Name</th><th>Email</th><th>Phone</th><th>Property</th><th>Rent</th><th>Status</th><th>Join Date</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td><td>{t.email}</td><td>{t.phone}</td><td>{t.property}</td>
                <td>₹ {t.rent}</td>
                <td><span style={{ padding: "4px 10px", borderRadius: "5px", color: "white", background: t.status === "Paid" ? "green" : "orange" }}>{t.status}</span></td>
                <td>{t.joinDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const inputStyle = { width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" };
const buttonStyle = { background: "#581c87", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "5px", cursor: "pointer" };