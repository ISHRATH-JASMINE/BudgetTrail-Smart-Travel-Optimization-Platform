import User from '../models/User.js';

/**
 * Automatically seeds or updates the default System Admin user using environment variables.
 * Gracefully handles missing environment configurations without crashing the application.
 */
const seedAdmin = async () => {
  try {
    // 1. Fetch configurations from environment variables
    const adminName = process.env.ADMIN_NAME;
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    // 2. Gracefully skip seeding if environment variables are not configured
    if (!adminName || !adminEmail || !adminPassword) {
      console.warn(
        '⚠️ Warning: ADMIN_NAME, ADMIN_EMAIL, or ADMIN_PASSWORD is not configured in backend .env. Skipping admin seeding.'
      );
      return;
    }

    const normalizedEmail = adminEmail.trim().toLowerCase();

    // 3. Verify if the configured admin email already exists in the database
    const adminUser = await User.findOne({ email: normalizedEmail });

    if (!adminUser) {
      // 4. Create the new System Admin user if they do not exist
      const newAdmin = new User({
        name: adminName.trim(),
        email: normalizedEmail,
        password: adminPassword,
        role: 'admin',
      });

      await newAdmin.save();
      console.log(`🎉 Success: System Admin seeded successfully with email: ${normalizedEmail}`);
      return;
    }

    // 5. If the admin user already exists, verify and align credentials with .env
    let isModified = false;

    // Verify and align name
    if (adminUser.name !== adminName.trim()) {
      adminUser.name = adminName.trim();
      isModified = true;
    }

    // Verify and align role
    if (adminUser.role !== 'admin') {
      adminUser.role = 'admin';
      isModified = true;
    }

    // Verify and align password using the matchPassword model method
    const isPasswordMatch = await adminUser.matchPassword(adminPassword);
    if (!isPasswordMatch) {
      adminUser.password = adminPassword; // Hashing is handled by User model pre-save hook
      isModified = true;
    }

    // Save modifications if any credentials in .env were updated
    if (isModified) {
      await adminUser.save();
      console.log(`🔄 Success: System Admin credentials updated in database to match current .env settings for: ${normalizedEmail}`);
    } else {
      console.log(`ℹ️ System Admin profile is up-to-date in database for: ${normalizedEmail}`);
    }

  } catch (error) {
    console.error(`❌ Error during System Admin seeding/updating process: ${error.message}`);
  }
};

export default seedAdmin;
