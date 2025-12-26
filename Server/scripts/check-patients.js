import pool from "../api/config/dbpool.js";
import dotenv from "dotenv";
dotenv.config();

async function checkPatients() {
  try {
    // List all tables in the database
    const tablesResult = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);
    
    console.log("\n📋 Tables in database:");
    console.log("=".repeat(50));
    if (tablesResult.rows.length === 0) {
      console.log("   No tables found.");
    } else {
      tablesResult.rows.forEach(row => {
        console.log(`   - ${row.table_name}`);
      });
    }
    
    // Check both patient_data and patients tables
    const patientDataExists = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'patient_data'
      );
    `);
    
    const patientsExists = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'patients'
      );
    `);
    
    let tableName = null;
    if (patientDataExists.rows[0].exists) {
      tableName = 'patient_data';
    } else if (patientsExists.rows[0].exists) {
      tableName = 'patients';
    }
    
    if (!tableName) {
      console.log("\n⚠️  Neither patient_data nor patients table exists.");
      console.log("   The table will be created automatically when the server starts.");
      console.log("   Make sure the backend server is running.");
      await pool.end();
      return;
    }
    
    // Get column names to see what fields are available
    const columnsResult = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = $1
      ORDER BY ordinal_position;
    `, [tableName]);
    
    console.log(`\n📊 Checking '${tableName}' table:`);
    console.log(`   Columns: ${columnsResult.rows.map(r => r.column_name).join(', ')}\n`);
    
    // Check if table exists and count records
    const countResult = await pool.query(`SELECT COUNT(*) FROM ${tableName}`);
    const count = countResult.rows[0].count;
    
    console.log(`📊 Total records in ${tableName}: ${count}\n`);
    
    if (parseInt(count) > 0) {
      // Get all patients with basic info - try common column names
      const patientsResult = await pool.query(`
        SELECT * FROM ${tableName} 
        ORDER BY id DESC 
        LIMIT 5
      `);
      
      console.log("Recent patients:");
      console.log("=".repeat(80));
      patientsResult.rows.forEach((patient, index) => {
        console.log(`\n${index + 1}. Patient ID: ${patient.id}`);
        // Try different possible column names
        const name = patient.patientname || patient.patient_name || patient.name || patient.patientName || 'N/A';
        console.log(`   Name: ${name}`);
        if (patient.age) console.log(`   Age: ${patient.age}`);
        if (patient.gender) console.log(`   Gender: ${patient.gender}`);
        if (patient.bht) console.log(`   BHT: ${patient.bht}`);
        if (patient.phone) console.log(`   Phone: ${patient.phone}`);
        if (patient.phnnumber || patient.phn_number) console.log(`   PHN: ${patient.phnnumber || patient.phn_number}`);
        if (patient.dateofsx || patient.date_of_sx || patient.surgery_date) {
          console.log(`   Surgery Date: ${patient.dateofsx || patient.date_of_sx || patient.surgery_date}`);
        }
      });
      
      // Show first patient's data structure
      if (patientsResult.rows.length > 0) {
        console.log("\n\n📋 Sample patient data structure (first record):");
        console.log("=".repeat(80));
        const sample = patientsResult.rows[0];
        Object.keys(sample).forEach(key => {
          if (sample[key] !== null && sample[key] !== undefined && sample[key] !== '') {
            console.log(`   ${key}: ${sample[key]}`);
          }
        });
      }
    } else {
      console.log(`❌ No patients found in the ${tableName} table.`);
      console.log("   The table exists but is empty.");
      console.log("   Try registering a patient through the frontend form.");
    }
    
    await pool.end();
  } catch (error) {
    console.error("Error checking database:", error.message);
    if (error.message.includes("does not exist")) {
      console.log("\n⚠️  The patient_data table doesn't exist yet.");
      console.log("   It will be created automatically when the server starts.");
    }
    process.exit(1);
  }
}

checkPatients();

