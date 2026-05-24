const { RentalRequest, Property, Notification } = require('../models');

exports.createRequest = async (req, res, next) => {
  try {
    const { propertyId } = req.body;
    const property = await Property.findByPk(propertyId);
    if (!property || property.status !== 'available') return res.status(400).json({ error: 'Property not available.' });

    const request = await RentalRequest.create({ propertyId, tenantId: req.user.id });
    
    await Notification.create({ userId: property.ownerId, message: `New application received for your property: ${property.title}` });
    res.status(201).json(request);
  } catch (error) { next(error); }
};

exports.updateRequestStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const request = await RentalRequest.findByPk(req.params.id, { include: [Property] });
    if (!request) return res.status(404).json({ error: 'Request not found' });

    if (request.Property.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await request.update({ status });
    await Notification.create({ userId: request.tenantId, message: `Your application status for property ID ${request.propertyId} was updated to ${status}.` });

    res.json(request);
  } catch (error) { next(error); }
};