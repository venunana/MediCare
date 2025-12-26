import bcrypt from "bcryptjs";
import pool from "../api/config/dbpool.js";
import dotenv from "dotenv";
dotenv.config();

async function createTestUsers() {
  try {
    console.log("🔧 Creating test users...\n");

    // Hash passwords
    const adminPassword = await bcrypt.hash("admin123", 10);
    const doctorPassword = await bcrypt.hash("doctor123", 10);
    const nursePassword = await bcrypt.hash("nurse123", 10);
    const staffPassword = await bcrypt.hash("staff123", 10);
    const patientPassword = await bcrypt.hash("patient123", 10);

    // Check if users already exist
    const checkUser = async (email) => {
      const result = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
      return result.rows.length > 0;
    };

    const users = [
      {
        name: "Admin User",
        email: "admin@medicare.com",
        password: adminPassword,
        role: "Admin",
      },
      {
        name: "Dr. John Smith",
        email: "doctor@medicare.com",
        password: doctorPassword,
        role: "Doctor",
      },
      {
        name: "Nurse Sarah Johnson",
        email: "nurse@medicare.com",
        password: nursePassword,
        role: "Nurse",
      },
      {
        name: "Staff Member",
        email: "staff@medicare.com",
        password: staffPassword,
        role: "Staff",
      },
      {
        name: "Test Patient",
        email: "patient@medicare.com",
        password: patientPassword,
        role: "Patient",
      },
    ];

    let created = 0;
    let skipped = 0;

    for (const user of users) {
      const exists = await checkUser(user.email);
      if (exists) {
        console.log(`⏭️  User ${user.email} already exists, skipping...`);
        skipped++;
        // Update role if it doesn't match
        await pool.query(
          "UPDATE users SET role = $1 WHERE email = $2",
          [user.role, user.email]
        );
        console.log(`   ✅ Updated role to ${user.role}`);
      } else {
        await pool.query(
          "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)",
          [user.name, user.email, user.password, user.role]
        );
        console.log(`✅ Created ${user.role}: ${user.email}`);
        created++;
      }
    }

    console.log(`\n📊 Summary:`);
    console.log(`   Created: ${created} users`);
    console.log(`   Updated: ${skipped} existing users`);

    console.log(`\n🔑 Test User Credentials:\n`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`👨‍⚕️  DOCTOR (for testing approval features):`);
    console.log(`   Email: doctor@medicare.com`);
    console.log(`   Password: doctor123`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`👨‍💼 ADMIN:`);
    console.log(`   Email: admin@medicare.com`);
    console.log(`   Password: admin123`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`👩‍⚕️  NURSE:`);
    console.log(`   Email: nurse@medicare.com`);
    console.log(`   Password: nurse123`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`👤 STAFF:`);
    console.log(`   Email: staff@medicare.com`);
    console.log(`   Password: staff123`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`🏥 PATIENT:`);
    console.log(`   Email: patient@medicare.com`);
    console.log(`   Password: patient123`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating test users:", error.message);
    console.error(error);
    process.exit(1);
  }
}

createTestUsers();

