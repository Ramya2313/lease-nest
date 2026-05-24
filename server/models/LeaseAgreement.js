const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const LeaseAgreement = sequelize.define('LeaseAgreement', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  tenantId: { type: DataTypes.INTEGER, allowNull: false, field: 'tenant_id' },
  propertyId: { type: DataTypes.INTEGER, allowNull: false, field: 'property_id' },
  startDate: { type: DataTypes.DATEONLY, allowNull: false, field: 'start_date' },
  endDate: { type: DataTypes.DATEONLY, allowNull: false, field: 'end_date' },
  monthlyRent: { type: DataTypes.DECIMAL(10, 2), allowNull: false, field: 'monthly_rent' },
  status: { type: DataTypes.ENUM('active', 'expired', 'terminated'), defaultValue: 'active' }
});

module.exports = LeaseAgreement;