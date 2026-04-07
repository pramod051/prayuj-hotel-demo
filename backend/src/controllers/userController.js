const User = require('../models/userModel');

const getProfile = (req, res) => res.json(req.user);

const updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone },
      { new: true, select: '-password' }
    );
    res.json(user);
  } catch (err) { next(err); }
};

module.exports = { getProfile, updateProfile };
