import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

async function checkDatabases() {
  // Connect to default postgres database to list all databases
  const adminPool = new Pool({
    connectionString: process.env.DATABASE_URL?.replace(/\/[^/]+$/, "/postgres") || 
      "postgresql://postgres:V@pg123@localhost:5432/postgres",
  });

  try {
    console.log("🔍 Checking available databases...\n");
    
    const result = await adminPool.query(`
      SELECT datname 
      FROM pg_database 
      WHERE datistemplate = false
      AND datname LIKE 'medicare%'
      ORDER BY datname;
    `);

    const databases = result.rows.map(row => row.datname);
    
    if (databases.length === 0) {
      console.log("❌ No databases found with 'medicare' in the name");
      console.log("\n💡 Available options:");
      console.log("   1. Create 'medicare_db' database");
      console.log("   2. Use existing database and update .env file");
    } else {
      console.log("✅ Found databases:");
      databases.forEach(db => {
        console.log(`   - ${db}`);
      });
      
      const currentEnv = process.env.DATABASE_URL?.match(/\/([^/]+)$/)?.[1] || "unknown";
      console.log(`\n📝 Current .env points to: ${currentEnv}`);
      
      if (databases.includes('medicare_db')) {
        console.log("\n✅ 'medicare_db' exists! Update your .env file to use it:");
        console.log("   DATABASE_URL=postgresql://postgres:V@pg123@localhost:5432/medicare_db");
      } else if (databases.includes('medicare_test')) {
        console.log("\n✅ 'medicare_test' exists! You can either:");
        console.log("   1. Use medicare_test (current setting)");
        console.log("   2. Create medicare_db and update .env");
      }
    }

    await adminPool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    console.error("\n💡 Make sure PostgreSQL is running and credentials are correct");
    process.exit(1);
  }
}

checkDatabases();

