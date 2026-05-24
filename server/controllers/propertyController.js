// Placeholder data to test with (Replace this with your Database/Mongoose models if you have them)
let mockProperties = [
  { id: "1", title: "Cozy Apartment", price: 1200 },
  { id: "2", title: "Modern Studio", price: 950 }
];

// 1. Define getAllProperties
const getAllProperties = async (req, res) => {
  try {
    // If you use MongoDB, change this to: const properties = await Property.find();
    res.status(200).json(mockProperties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Define getPropertyById
const getPropertyById = async (req, res) => {
  try {
    const property = mockProperties.find(p => p.id === req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.status(200).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Export BOTH functions cleanly in an object
module.exports = {
  getAllProperties,
  getPropertyById
};