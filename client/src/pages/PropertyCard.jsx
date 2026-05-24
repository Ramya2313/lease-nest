export default function PropertyCard({ property, onBook }) {
  return (
    <div style={{ border: "1px solid gray", padding: 10 }}>
      <h3>{property.title}</h3>
      <p>{property.location}</p>
      <p>₹{property.price}</p>

      <button onClick={() => onBook(property.id)}>
        Book Now
      </button>
    </div>
  );
}