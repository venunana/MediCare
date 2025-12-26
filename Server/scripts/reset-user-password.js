import bcrypt from "bcryptjs";
import pool from "../api/config/dbpool.js";
import dotenv from "dotenv";
dotenv.config();

async function resetUserPassword() {
  try {
    const email = process.argv[2];
    const newPassword = process.argv[3] || "password123";

    if (!email) {
      console.log("Usage: node reset-user-password.js <email> [newPassword]");
      console.log("Example: node reset-user-password.js admin@example.com admin123");
      process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const result = await pool.query(
      "UPDATE users SET password = $1 WHERE email = $2 RETURNING id, name, email, role",
      [hashedPassword, email]
    );

    if (result.rows.length === 0) {
      console.log(`❌ User with email ${email} not found`);
      process.exit(1);
    }

    const user = result.rows[0];
    console.log("✅ Password reset successfully!");
    console.log(`\n📝 User Details:`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Name: ${user.name}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   New Password: ${newPassword}\n`);

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

resetUserPassword();

