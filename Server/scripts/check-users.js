import pool from "../api/config/dbpool.js";
import dotenv from "dotenv";
dotenv.config();

async function checkUsers() {
  try {
    console.log("🔍 Checking users in database...\n");

    const result = await pool.query(`
      SELECT id, name, email, role, 
             CASE WHEN password IS NOT NULL THEN 'Has password' ELSE 'No password' END as password_status
      FROM users 
      ORDER BY id;
    `);

    console.log(`📊 Found ${result.rows.length} users:\n`);
    
    result.rows.forEach((user, index) => {
      console.log(`${index + 1}. ID: ${user.id}`);
      console.log(`   Name: ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${user.role || 'Not set'}`);
      console.log(`   Password: ${user.password_status}`);
      console.log("");
    });

    console.log("💡 Note: Passwords are hashed and cannot be displayed.");
    console.log("   If you need to reset a password, you'll need to:");
    console.log("   1. Update it via the admin panel");
    console.log("   2. Or create a new user with known credentials");

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

checkUsers();

