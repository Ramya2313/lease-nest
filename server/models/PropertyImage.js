const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const PropertyImage = sequelize.define('PropertyImage', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  propertyId: { type: DataTypes.INTEGER, allowNull: false, field: 'property_id' },
  imageUrl: { type: DataTypes.STRING, allowNull: false, field: 'image_url' }
});

module.exports = PropertyImage;