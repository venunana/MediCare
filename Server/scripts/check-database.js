import pool from "../api/config/dbpool.js";
import dotenv from "dotenv";
dotenv.config();

async function checkDatabase() {
  try {
    console.log("🔍 Checking database structure...\n");

    // Check if tables exist
    const tablesResult = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    const existingTables = tablesResult.rows.map(row => row.table_name);
    console.log("📊 Existing tables:", existingTables.join(", ") || "None\n");

    // Required tables
    const requiredTables = ['users', 'patient_data', 'export_approvals'];
    const missingTables = requiredTables.filter(table => !existingTables.includes(table));

    if (missingTables.length > 0) {
      console.log("❌ Missing tables:", missingTables.join(", "));
      console.log("✅ These will be created automatically when you start the server.\n");
    } else {
      console.log("✅ All required tables exist!\n");
    }

    // Check users table structure
    if (existingTables.includes('users')) {
      console.log("📋 Checking 'users' table...");
      const userColumns = await pool.query(`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = 'users'
        ORDER BY ordinal_position;
      `);
      
      const userColNames = userColumns.rows.map(col => col.column_name);
      console.log("   Columns:", userColNames.join(", "));
      
      if (!userColNames.includes('role')) {
        console.log("   ⚠️  Missing 'role' column - will be added automatically");
      } else {
        console.log("   ✅ 'role' column exists");
      }
      console.log("");
    }

    // Check patient_data table
    if (existingTables.includes('patient_data')) {
      console.log("📋 Checking 'patient_data' table...");
      const patientColumns = await pool.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = 'patient_data'
        ORDER BY ordinal_position;
      `);
      console.log(`   Found ${patientColumns.rows.length} columns`);
      console.log("   ✅ Table structure will be verified on server start\n");
    }

    // Check export_approvals table
    if (existingTables.includes('export_approvals')) {
      console.log("📋 Checking 'export_approvals' table...");
      const exportColumns = await pool.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = 'export_approvals'
        ORDER BY ordinal_position;
      `);
      console.log(`   Found ${exportColumns.rows.length} columns`);
      console.log("   ✅ Table exists\n");
    } else {
      console.log("📋 'export_approvals' table will be created automatically\n");
    }

    // Check for data
    if (existingTables.includes('users')) {
      const userCount = await pool.query("SELECT COUNT(*) FROM users");
      console.log(`👥 Users in database: ${userCount.rows[0].count}`);
    }

    if (existingTables.includes('patient_data')) {
      const patientCount = await pool.query("SELECT COUNT(*) FROM patient_data");
      console.log(`🏥 Patients in database: ${patientCount.rows[0].count}`);
    }

    console.log("\n✅ Database check complete!");
    console.log("\n📝 Next steps:");
    console.log("   1. Make sure your Server/.env file has the correct DATABASE_URL");
    console.log("   2. Start the server: npm run dev");
    console.log("   3. The server will automatically create/update any missing tables");

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error checking database:", error.message);
    console.error("\n💡 Make sure:");
    console.error("   - PostgreSQL is running");
    console.error("   - DATABASE_URL in .env is correct");
    console.error("   - Database 'medicare_db' exists");
    process.exit(1);
  }
}

checkDatabase();

