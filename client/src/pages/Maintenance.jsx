import { useEffect, useState } from "react";
import axios from "axios";

export default function Maintenance() {
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({ property_id: "", tenant_id: "", issue: "" });

  const fetchIssues = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/maintenance");
      setIssues(res.data || []);
    } catch (err) { console.log(err); }
  };

  useEffect(() => { fetchIssues(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/maintenance/request", form);
      alert("Request Created");
      setForm({ property_id: "", tenant_id: "", issue: "" });
      fetchIssues();
    } catch (err) { alert("Error creating request"); }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/maintenance/update/${id}`, { status });
      fetchIssues();
    } catch (err) { console.log(err); }
  };

  return (
    <div style={{ background: "#f4f6f9", minHeight: "100vh", padding: "24px" }}>
      <h1>🏠 Maintenance Dashboard</h1>

      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
        <h3>Create Maintenance Request</h3>
        <form onSubmit={handleSubmit}>
          <input placeholder="Property ID" value={form.property_id} onChange={(e) => setForm({ ...form, property_id: e.target.value })} style={inputStyle} />
          <input placeholder="Tenant ID" value={form.tenant_id} onChange={(e) => setForm({ ...form, tenant_id: e.target.value })} style={inputStyle} />
          <input placeholder="Issue" value={form.issue} onChange={(e) => setForm({ ...form, issue: e.target.value })} style={inputStyle} />
          <button style={btnStyle}>Submit Request</button>
        </form>
      </div>

      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
        <h3>All Maintenance Requests</h3>
        <table width="100%" style={{ borderCollapse: "collapse", marginTop: "10px" }}>
          <thead style={{ background: "#0A2A5E", color: "white" }}>
            <tr>
              <th style={{ padding: "10px" }}>ID</th>
              <th style={{ padding: "10px" }}>Property</th>
              <th style={{ padding: "10px" }}>Tenant</th>
              <th style={{ padding: "10px" }}>Issue</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px" }}>{item.id}</td>
                <td style={{ padding: "10px" }}>{item.property_id}</td>
                <td style={{ padding: "10px" }}>{item.tenant_id}</td>
                <td style={{ padding: "10px" }}>{item.issue}</td>
                <td style={{ padding: "10px", color: item.status === "Resolved" ? "green" : item.status === "In Progress" ? "orange" : "red" }}>{item.status}</td>
                <td style={{ padding: "10px" }}>
                  <button onClick={() => updateStatus(item.id, "In Progress")} style={{ background: "orange", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer", marginRight: "5px" }}>Progress</button>
                  <button onClick={() => updateStatus(item.id, "Resolved")} style={{ background: "green", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>Resolve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const inputStyle = { display: "block", width: "300px", padding: "10px", margin: "10px 0", border: "1px solid #ccc", borderRadius: "5px" };
const btnStyle = { padding: "10px 15px", background: "#581c87", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" };