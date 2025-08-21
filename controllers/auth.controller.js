const User = require('../models/user.model');
const generateToken = require('../utils/generateToken');

exports.registerUser = async (req, res, next) => {
  try {
    const { fullName, address, phone, username, email, password } = req.body;

    const userExists = await User.findOne({ $or: [{ email }, { username }] });

    if (userExists) {
      throw new Error('User already exists with this email or username');
    }

    const user = await User.create({ fullName, address, phone, username, email, password });

    res.status(201).json({
      message: 'User registered successfully',
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

exports.loginUser = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;

    const user = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (!user || !(await user.matchPassword(password))) {
      throw new Error('Invalid email/username or password');
    }

    res.json({
      message: 'Login successful',
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new Error('No token provided');
    }

    const token = authHeader.split(' ')[1];
    const decoded = require('jsonwebtoken').verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      throw new Error('User not found');
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};