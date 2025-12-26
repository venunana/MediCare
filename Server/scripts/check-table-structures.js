import pool from "../api/config/dbpool.js";
import dotenv from "dotenv";
dotenv.config();

async function checkTableStructures() {
  try {
    console.log("🔍 Checking table structures...\n");

    const tables = ['patient_data', 'patients', 'surgeries', 'export_approvals'];
    
    for (const tableName of tables) {
      // Check if table exists
      const tableExists = await pool.query(`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = $1
        );
      `, [tableName]);

      if (tableExists.rows[0].exists) {
        console.log(`📋 Table: ${tableName}`);
        const columns = await pool.query(`
          SELECT column_name, data_type, is_nullable
          FROM information_schema.columns 
          WHERE table_name = $1
          ORDER BY ordinal_position;
        `, [tableName]);
        
        console.log(`   Columns (${columns.rows.length}):`);
        columns.rows.forEach(col => {
          console.log(`     - ${col.column_name} (${col.data_type}) ${col.is_nullable === 'YES' ? '[nullable]' : '[required]'}`);
        });
        console.log("");
      } else {
        console.log(`❌ Table ${tableName} does not exist\n`);
      }
    }

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

checkTableStructures();

