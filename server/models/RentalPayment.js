const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const RentalPayment = sequelize.define('RentalPayment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  leaseId: { type: DataTypes.INTEGER, allowNull: false, field: 'lease_id' },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  status: { type: DataTypes.ENUM('pending', 'paid', 'failed'), defaultValue: 'pending' }
});

module.exports = RentalPayment;