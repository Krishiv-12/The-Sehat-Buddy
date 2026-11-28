require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

const seedSuperAdmin = async () => {
  try {
    await connectDB();

    const { SUPER_ADMIN_EMAIL, SUPER_ADMIN_MOBILE, SUPER_ADMIN_PASSWORD } = process.env;

    if (!SUPER_ADMIN_EMAIL || !SUPER_ADMIN_PASSWORD) {
      console.error('Super Admin credentials not found in environment variables');
      process.exit(1);
    }

    const adminExists = await User.findOne({ email: SUPER_ADMIN_EMAIL });

    if (adminExists) {
      console.log('Super Admin already exists.');
      process.exit(0);
    }

    await User.create({
      name: 'Super Admin',
      email: SUPER_ADMIN_EMAIL,
      mobile: SUPER_ADMIN_MOBILE,
      password: SUPER_ADMIN_PASSWORD,
      role: 'SUPER_ADMIN',
      isEmailVerified: true,
      isMobileVerified: true,
    });

    console.log('Super Admin created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Super Admin:', error);
    process.exit(1);
  }
};

seedSuperAdmin();
