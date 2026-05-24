import { useEffect, useState } from "react";
import { getBookings, updateBookingStatus, deleteBooking } from "../api/booking";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const res = await getBookings();
      setBookings(res.data);
    } catch (error) {
      console.log("Error loading bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBookings(); }, []);

  return (
    <div style={{ background: "#f4f6f9", minHeight: "100vh", padding: "24px" }}>
      <h1 style={{ marginBottom: "20px" }}>Bookings Management</h1>

      {loading ? (
        <p>Loading bookings...</p>
      ) : (
        <div style={{ background: "#fff", borderRadius: "10px", padding: "20px", overflowX: "auto" }}>
          <table width="100%" style={{ borderCollapse: "collapse" }}>
            <thead style={{ background: "#0A2A5E", color: "white" }}>
              <tr>
                <th style={{ padding: "10px" }}>ID</th>
                <th style={{ padding: "10px" }}>Property ID</th>
                <th style={{ padding: "10px" }}>Tenant</th>
                <th style={{ padding: "10px" }}>Start Date</th>
                <th style={{ padding: "10px" }}>End Date</th>
                <th style={{ padding: "10px" }}>Status</th>
                <th style={{ padding: "10px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr><td colSpan="7" style={{ textAlign: "center", padding: "20px", color: "#999" }}>No bookings found</td></tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "10px" }}>{b.id}</td>
                    <td style={{ padding: "10px" }}>{b.property_id}</td>
                    <td style={{ padding: "10px" }}>{b.tenant_name}</td>
                    <td style={{ padding: "10px" }}>{b.start_date}</td>
                    <td style={{ padding: "10px" }}>{b.end_date}</td>
                    <td style={{ padding: "10px", color: b.status === "approved" ? "green" : b.status === "rejected" ? "red" : "orange", fontWeight: "600" }}>{b.status}</td>
                    <td style={{ padding: "10px" }}>
                      <button onClick={async () => { await updateBookingStatus(b.id, "approved"); loadBookings(); }} style={{ background: "green", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer", marginRight: "5px" }}>Approve</button>
                      <button onClick={async () => { await updateBookingStatus(b.id, "rejected"); loadBookings(); }} style={{ background: "red", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer", marginRight: "5px" }}>Reject</button>
                      <button onClick={async () => { await deleteBooking(b.id); loadBookings(); }} style={{ background: "#333", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}