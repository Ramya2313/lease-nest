import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

export default function AddTenant() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
    rent: "",
    leaseDate: "",
    status: "Paid",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Tenant Added:", form);

    alert("Tenant Added Successfully!");

    navigate("/tenants");
  };

  return (
    <div style={{ display: "flex", background: "#f4f6f9" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={{ flex: 1 }}>
        {/* Topbar */}
        <Topbar />

        <div
          style={{
            padding: "30px",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "10px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
                color: "#0B2B5B",
              }}
            >
              Add Tenant
            </h2>

            <form onSubmit={handleSubmit}>
              {/* Tenant Name */}
              <div style={{ marginBottom: "15px" }}>
                <label>Tenant Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter Tenant Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />
              </div>

              {/* Email */}
              <div style={{ marginBottom: "15px" }}>
                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />
              </div>

              {/* Phone */}
              <div style={{ marginBottom: "15px" }}>
                <label>Phone Number</label>

                <input
                  type="text"
                  name="phone"
                  placeholder="Enter Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />
              </div>

              {/* Property */}
              <div style={{ marginBottom: "15px" }}>
                <label>Assigned Property</label>

                <input
                  type="text"
                  name="property"
                  placeholder="2BHK Apartment"
                  value={form.property}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />
              </div>

              {/* Rent */}
              <div style={{ marginBottom: "15px" }}>
                <label>Rent Amount</label>

                <input
                  type="text"
                  name="rent"
                  placeholder="₹15000"
                  value={form.rent}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />
              </div>

              {/* Lease Date */}
              <div style={{ marginBottom: "15px" }}>
                <label>Lease Start Date</label>

                <input
                  type="date"
                  name="leaseDate"
                  value={form.leaseDate}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />
              </div>

              {/* Status */}
              <div style={{ marginBottom: "20px" }}>
                <label>Rent Status</label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              {/* Button */}
              <button
                type="submit"
                style={{
                  background: "#0B2B5B",
                  color: "#fff",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  width: "100%",
                  fontSize: "16px",
                }}
              >
                Add Tenant
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "14px",
};