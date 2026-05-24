const db = require('../config/db');
const User = require('./User');
const Tenant = require('./Tenant');
const Property = require('./Property');
const PropertyImage = require('./PropertyImage');
const RentalRequest = require('./RentalRequest');
const LeaseAgreement = require('./LeaseAgreement');
const RentalPayment = require('./RentalPayment');
const Notification = require('./Notification');

// Relationships
User.hasOne(Tenant, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Tenant.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Property, { foreignKey: 'owner_id', onDelete: 'CASCADE' });
Property.belongsTo(User, { as: 'Owner', foreignKey: 'owner_id' });

Property.hasMany(PropertyImage, { as: 'images', foreignKey: 'property_id', onDelete: 'CASCADE' });
PropertyImage.belongsTo(Property, { foreignKey: 'property_id' });

User.hasMany(RentalRequest, { foreignKey: 'tenant_id', onDelete: 'CASCADE' });
RentalRequest.belongsTo(User, { as: 'Tenant', foreignKey: 'tenant_id' });

Property.hasMany(RentalRequest, { foreignKey: 'property_id', onDelete: 'CASCADE' });
RentalRequest.belongsTo(Property, { foreignKey: 'property_id' });

User.hasMany(LeaseAgreement, { foreignKey: 'tenant_id', onDelete: 'CASCADE' });
LeaseAgreement.belongsTo(User, { as: 'Tenant', foreignKey: 'tenant_id' });

Property.hasMany(LeaseAgreement, { foreignKey: 'property_id', onDelete: 'CASCADE' });
LeaseAgreement.belongsTo(Property, { foreignKey: 'property_id' });

LeaseAgreement.hasMany(RentalPayment, { as: 'payments', foreignKey: 'lease_id', onDelete: 'CASCADE' });
RentalPayment.belongsTo(LeaseAgreement, { foreignKey: 'lease_id' });

User.hasMany(Notification, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Notification.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
  db,
  User,
  Tenant,
  Property,
  PropertyImage,
  RentalRequest,
  LeaseAgreement,
  RentalPayment,
  Notification
};

module.exports = { db };