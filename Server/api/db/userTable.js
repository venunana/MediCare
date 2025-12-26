import pool from "../config/dbpool.js";

const createuserTable = async (req, res) => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password TEXT NOT NULL,
                role VARCHAR(20) DEFAULT 'Patient' CHECK (role IN ('Admin', 'Doctor', 'Nurse', 'Patient', 'Staff'))
            )
        `);
    
    // Add role column if it doesn't exist (for existing tables)
    await pool.query(`
            DO $$ 
            BEGIN
                IF NOT EXISTS (
                    SELECT 1 FROM information_schema.columns 
                    WHERE table_name='users' AND column_name='role'
                ) THEN
                    ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'Patient';
                END IF;
            END $$;
        `);
  } catch (error) {
    console.error(error);
  }
};

export default createuserTable;
