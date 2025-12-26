import pool from "../api/config/dbpool.js";
import { ensurePatientDataTable } from "../api/db/patientDataTable.js";
import dotenv from "dotenv";
dotenv.config();

async function test() {
  try {
    // Override DATABASE_URL if needed
    if (process.env.DATABASE_URL && process.env.DATABASE_URL.includes('medicare_test')) {
      process.env.DATABASE_URL = process.env.DATABASE_URL.replace('medicare_test', 'medicare_db');
    }
    
    console.log("Testing database connection...");
    await pool.query("SELECT NOW()");
    console.log("✅ Database connection successful\n");
    
    console.log("Creating patient_data table if it doesn't exist...");
    await ensurePatientDataTable();
    console.log("✅ Table check complete\n");
    
    // Check if table exists now
    const result = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'patient_data'
      );
    `);
    
    if (result.rows[0].exists) {
      console.log("✅ patient_data table exists!");
      
      // Count records
      const countResult = await pool.query("SELECT COUNT(*) FROM patient_data");
      console.log(`📊 Total records: ${countResult.rows[0].count}`);
    } else {
      console.log("❌ patient_data table still doesn't exist");
    }
    
    await pool.end();
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

test();







