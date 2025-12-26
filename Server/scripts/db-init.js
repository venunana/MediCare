const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const DEFAULT = {
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'V@pg123',
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
  database: process.env.PGDATABASE || 'medicare_db',
};

function escapeIdentifier(id) {
  return '"' + id.replace(/"/g, '""') + '"';
}

async function runSqlFile(client, filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  // split statements on semicolons not inside quotes (simple approach)
  const parts = sql
    .split(/;(?![^'"]*['"])/g)
    .map(s => s.trim())
    .filter(Boolean);
  for (const stmt of parts) {
    await client.query(stmt);
  }
}

async function initDb() {
  // try connect to target DB
  const client = new Client(DEFAULT);
  try {
    await client.connect();
    await client.end();
    console.log('DB reachable:', DEFAULT.database);
    return;
  } catch {
    console.log('Target DB not reachable, creating database if needed...');
  }

  // connect to 'postgres' to create DB
  const admin = new Client({ ...DEFAULT, database: 'postgres' });
  try {
    await admin.connect();
    const res = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [DEFAULT.database]);
    if (res.rowCount === 0) {
      const safeName = escapeIdentifier(DEFAULT.database);
      await admin.query(`CREATE DATABASE ${safeName}`);
      console.log('Created database:', DEFAULT.database);
    } else {
      console.log('Database already exists:', DEFAULT.database);
    }
    await admin.end();
  } catch (err) {
    console.error('Failed creating DB:', err.message);
    throw err;
  }

  // run all .sql files in ../db sorted alphabetically
  const target = new Client(DEFAULT);
  try {
    await target.connect();
    const dbDir = path.resolve(__dirname, '../db');
    if (fs.existsSync(dbDir)) {
      const sqlFiles = fs.readdirSync(dbDir)
        .filter(f => f.endsWith('.sql'))
        .sort();
      if (sqlFiles.length === 0) {
        console.log('No .sql files found in', dbDir);
      } else {
        for (const file of sqlFiles) {
          const sqlPath = path.join(dbDir, file);
          console.log('Applying', sqlPath);
          await runSqlFile(target, sqlPath);
        }
        console.log('Applied SQL files from', dbDir);
      }
    } else {
      console.log('db directory not found at', dbDir);
    }
    await target.end();
  } catch (err) {
    console.error('Failed initializing schema/seed:', err.message);
    throw err;
  }
}

module.exports = initDb;

if (require.main === module) {
  initDb().catch(err => {
    console.error('Initialization failed:', err);
    process.exit(1);
  });
}