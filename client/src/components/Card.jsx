export default function Card({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        width: "250px",
        margin: "10px",
      }}
    >
      <h3 style={{ color: "#0B2B5B" }}>{title}</h3>

      <h1 style={{ marginTop: "10px" }}>{value}</h1>
    </div>
  );
}