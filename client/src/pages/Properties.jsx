import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

export default function Properties() {
  const properties = [
    {
      id: 1,
      name: "2BHK Apartment",
      location: "Hyderabad",
      rent: "₹15,000",
      beds: 2,
      baths: 2,
      image:
        "https://images.unsplash.com/photo-1560185007-cde436f6a4d0",
    },
    {
      id: 2,
      name: "3BHK Villa",
      location: "Bangalore",
      rent: "₹35,000",
      beds: 3,
      baths: 3,
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    },
    {
      id: 3,
      name: "1BHK Flat",
      location: "Chennai",
      rent: "₹12,000",
      beds: 1,
      baths: 1,
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156",
    },
    {
      id: 4,
      name: "Luxury Penthouse",
      location: "Mumbai",
      rent: "₹75,000",
      beds: 4,
      baths: 4,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    },
    {
      id: 5,
      name: "Studio Apartment",
      location: "Pune",
      rent: "₹10,000",
      beds: 1,
      baths: 1,
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858",
    },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Topbar />

        <div style={{ padding: "20px" }}>
          <h2>Properties</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            {properties.map((property) => (
              <div
                key={property.id}
                style={{
                  background: "#fff",
                  borderRadius: "10px",
                  overflow: "hidden",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={property.image}
                  alt={property.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                  }}
                />

                <div style={{ padding: "15px" }}>
                  <h3>{property.name}</h3>

                  <p>📍 {property.location}</p>

                  <h2 style={{ color: "#0B2B5B" }}>
                    {property.rent}
                  </h2>

                  <p>
                    {property.beds} Beds | {property.baths} Baths
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}