import pool from "../config/dbpool.js";

// Create export approval request
export const create_export_approval = async (approvalData) => {
  const {
    requested_by,
    filters,
    selected_fields,
    anonymize,
    format,
  } = approvalData;

  const query = `
    INSERT INTO export_approvals (
      requested_by, filters, selected_fields, anonymize, format, status
    )
    VALUES ($1, $2, $3, $4, $5, 'pending')
    RETURNING *;
  `;

  const result = await pool.query(query, [
    requested_by,
    JSON.stringify(filters),
    JSON.stringify(selected_fields),
    anonymize,
    format,
  ]);

  return result.rows[0];
};

// Get export approval by ID
export const findExportApprovalByID = async (id) => {
  const query = "SELECT * FROM export_approvals WHERE id = $1";
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

// Get all export approvals
export const get_all_export_approvals = async () => {
  const query = `
    SELECT 
      ea.*,
      u1.name as requested_by_name,
      u1.email as requested_by_email,
      u2.name as doctor_approved_by_name,
      u3.name as admin_approved_by_name
    FROM export_approvals ea
    LEFT JOIN users u1 ON ea.requested_by = u1.id
    LEFT JOIN users u2 ON ea.doctor_approved_by = u2.id
    LEFT JOIN users u3 ON ea.admin_approved_by = u3.id
    ORDER BY ea.created_at DESC;
  `;
  const result = await pool.query(query);
  return result.rows;
};

// Get export approvals by user ID
export const get_export_approvals_by_user = async (userId) => {
  const query = `
    SELECT 
      ea.*,
      u1.name as requested_by_name,
      u1.email as requested_by_email,
      u2.name as doctor_approved_by_name,
      u3.name as admin_approved_by_name
    FROM export_approvals ea
    LEFT JOIN users u1 ON ea.requested_by = u1.id
    LEFT JOIN users u2 ON ea.doctor_approved_by = u2.id
    LEFT JOIN users u3 ON ea.admin_approved_by = u3.id
    WHERE ea.requested_by = $1
    ORDER BY ea.created_at DESC;
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

// Get pending approvals for doctor
export const get_pending_doctor_approvals = async () => {
  const query = `
    SELECT 
      ea.*,
      u1.name as requested_by_name,
      u1.email as requested_by_email
    FROM export_approvals ea
    LEFT JOIN users u1 ON ea.requested_by = u1.id
    WHERE ea.status = 'pending' AND ea.doctor_approved = false
    ORDER BY ea.created_at ASC;
  `;
  const result = await pool.query(query);
  return result.rows;
};

// Get pending approvals for admin
export const get_pending_admin_approvals = async () => {
  const query = `
    SELECT 
      ea.*,
      u1.name as requested_by_name,
      u1.email as requested_by_email,
      u2.name as doctor_approved_by_name
    FROM export_approvals ea
    LEFT JOIN users u1 ON ea.requested_by = u1.id
    LEFT JOIN users u2 ON ea.doctor_approved_by = u2.id
    WHERE ea.status = 'pending' 
      AND ea.doctor_approved = true 
      AND ea.admin_approved = false
    ORDER BY ea.created_at ASC;
  `;
  const result = await pool.query(query);
  return result.rows;
};

// Update doctor approval
export const update_doctor_approval = async (id, doctorId, approved) => {
  const query = `
    UPDATE export_approvals
    SET 
      doctor_approved = $1,
      doctor_approved_by = $2,
      doctor_approved_at = NOW(),
      updated_at = NOW()
    WHERE id = $3
    RETURNING *;
  `;
  const result = await pool.query(query, [approved, doctorId, id]);
  return result.rows[0];
};

// Update admin approval
export const update_admin_approval = async (id, adminId, approved) => {
  const query = `
    UPDATE export_approvals
    SET 
      admin_approved = $1,
      admin_approved_by = $2,
      admin_approved_at = NOW(),
      updated_at = NOW()
    WHERE id = $3
    RETURNING *;
  `;
  const result = await pool.query(query, [approved, adminId, id]);
  return result.rows[0];
};

// Update status
export const update_export_approval_status = async (id, status, rejectionReason = null) => {
  const query = `
    UPDATE export_approvals
    SET 
      status = $1,
      rejection_reason = $2,
      updated_at = NOW()
    WHERE id = $3
    RETURNING *;
  `;
  const result = await pool.query(query, [status, rejectionReason, id]);
  return result.rows[0];
};

// Update export data
export const update_export_data = async (id, exportData) => {
  const query = `
    UPDATE export_approvals
    SET 
      export_data = $1,
      updated_at = NOW()
    WHERE id = $2
    RETURNING *;
  `;
  const result = await pool.query(query, [JSON.stringify(exportData), id]);
  return result.rows[0];
};

