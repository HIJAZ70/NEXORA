const bcrypt = require('bcryptjs');
const User = require('../models/User');

const seedAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminName = process.env.ADMIN_NAME || 'NEXORA Admin';

    if (!adminEmail || !adminPassword) {
      return;
    }

    const normalizedEmail = adminEmail.toLowerCase().trim();
    const existingAdmin = await User.findOne({ email: normalizedEmail });

    if (existingAdmin) {
      if (existingAdmin.role !== 'admin') {
        existingAdmin.role = 'admin';
        await existingAdmin.save();
      }
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    await User.create({
      name: adminName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: 'admin',
      isActive: true,
    });

    console.log('Admin account seeded successfully');
  } catch (error) {
    console.error(`Admin seed error: ${error.message}`);
  }
};

module.exports = seedAdmin;