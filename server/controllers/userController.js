const { User } = require('../models');

exports.listUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (error) { next(error); }
};

exports.updateRole = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    await user.update({ role: req.body.role });
    res.json({ message: 'Role updated contextually', user });
  } catch (error) { next(error); }
};