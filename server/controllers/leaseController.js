const { LeaseAgreement, Property } = require('../models');

exports.createLease = async (req, res, next) => {
  try {
    const { tenantId, propertyId, startDate, endDate, monthlyRent } = req.body;
    
    const property = await Property.findByPk(propertyId);
    if (!property || property.ownerId !== req.user.id) return res.status(403).json({ error: 'Unauthorized' });

    const activeLease = await LeaseAgreement.findOne({ where: { propertyId, status: 'active' } });
    if (activeLease) return res.status(400).json({ error: 'Property already has an active lease.' });

    const lease = await LeaseAgreement.create({ tenantId, propertyId, startDate, endDate, monthlyRent });
    await property.update({ status: 'rented' });

    res.status(201).json(lease);
  } catch (error) { next(error); }
};

exports.getLease = async (req, res, next) => {
  try {
    const lease = await LeaseAgreement.findByPk(req.params.id, { include: [Property] });
    if (!lease) return res.status(404).json({ error: 'Lease not found' });
    res.json(lease);
  } catch (error) { next(error); }
};