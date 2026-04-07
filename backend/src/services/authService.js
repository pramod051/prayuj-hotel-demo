const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const generateOTP = require('../utils/otpGenerator');
const sendEmail = require('../utils/sendEmail');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const register = async ({ name, email, password, phone }) => {
  const existing = await User.findOne({ email });
  if (existing) throw Object.assign(new Error('Email already registered'), { statusCode: 400 });

  const otp = generateOTP();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

  const user = await User.create({ name, email, password, phone, otp, otpExpiry });

  await sendEmail({
    to: email,
    subject: 'Verify your Prayuj Hotel account',
    html: `<p>Your OTP is <strong>${otp}</strong>. It expires in 10 minutes.</p>`,
  });

  return { message: 'Registration successful. Please verify your email with the OTP sent.' };
};

const verifyOTP = async ({ email, otp }) => {
  const user = await User.findOne({ email });
  if (!user) throw Object.assign(new Error('User not found'), { statusCode: 404 });
  if (user.isVerified) throw Object.assign(new Error('Already verified'), { statusCode: 400 });
  if (user.otp !== otp || user.otpExpiry < new Date()) {
    throw Object.assign(new Error('Invalid or expired OTP'), { statusCode: 400 });
  }

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpiry = undefined;
  await user.save();

  return { token: generateToken(user._id), user: { id: user._id, name: user.name, email: user.email, role: user.role } };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    throw Object.assign(new Error('Invalid credentials'), { statusCode: 401 });
  }
  if (!user.isVerified) throw Object.assign(new Error('Please verify your email first'), { statusCode: 403 });

  return { token: generateToken(user._id), user: { id: user._id, name: user.name, email: user.email, role: user.role } };
};

module.exports = { register, verifyOTP, login };
