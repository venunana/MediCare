const { Client } = require('pg');
const bcrypt = require('bcryptjs');

// Read DB connection from env or defaults
const cfg = {
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'V@pg123',
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
  database: process.env.PGDATABASE || 'medicare_db',
};

async function run() {
  const client = new Client(cfg);
  await client.connect();

  // ensure password column exists
  const colRes = await client.query(
    "SELECT column_name FROM information_schema.columns WHERE table_name='users' AND column_name='password'"
  );
  if (colRes.rowCount === 0) {
    console.log('Adding password column to users table');
    await client.query('ALTER TABLE users ADD COLUMN password TEXT');
  } else {
    console.log('password column already present');
  }

  // Seed users with bcrypt hashed passwords
  const seeds = [
    { name: 'Admin User', email: 'admin@example.com', password: 'Admin@1234' },
    { name: 'Test User', email: 'test@example.com', password: 'Test@1234' },
  ];

  for (const s of seeds) {
    const hash = await bcrypt.hash(s.password, 10);
    const q = `INSERT INTO users (name, email, password)
               VALUES ($1, $2, $3)
               ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, password = EXCLUDED.password
               RETURNING id`;
    const res = await client.query(q, [s.name, s.email, hash]);
    console.log(`Upserted user ${s.email} -> id ${res.rows[0].id}`);
  }

  await client.end();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
