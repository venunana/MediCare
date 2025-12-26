import pool from "../config/dbpool.js";

export const ensureExportApprovalsTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS export_approvals (
        id SERIAL PRIMARY KEY,
        requested_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        requested_at TIMESTAMP DEFAULT NOW(),
        filters JSONB,
        selected_fields JSONB,
        anonymize BOOLEAN DEFAULT false,
        format VARCHAR(10) CHECK (format IN ('CSV', 'JSON')),
        doctor_approved BOOLEAN DEFAULT false,
        doctor_approved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        doctor_approved_at TIMESTAMP,
        admin_approved BOOLEAN DEFAULT false,
        admin_approved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        admin_approved_at TIMESTAMP,
        status VARCHAR(20) CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
        export_data JSONB,
        rejection_reason TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Create index for faster queries
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_export_approvals_requested_by 
      ON export_approvals(requested_by);
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_export_approvals_status 
      ON export_approvals(status);
    `);

    console.log("export_approvals table ready");
  } catch (error) {
    console.error("Error creating export_approvals table:", error);
    throw error;
  }
};

export default ensureExportApprovalsTable;

