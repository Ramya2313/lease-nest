const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const RentalRequest = sequelize.define('RentalRequest', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  tenantId: { type: DataTypes.INTEGER, allowNull: false, field: 'tenant_id' },
  propertyId: { type: DataTypes.INTEGER, allowNull: false, field: 'property_id' },
  status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' }
});

module.exports = RentalRequest;