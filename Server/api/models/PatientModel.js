import pool from "../config/dbpool.js";

// CREATE patient
export const create_patient = async (patient) => {
  const fields = [];
  const values = [];
  const placeholders = [];
  let index = 1;

  for (const [key, value] of Object.entries(patient)) {
    if (value !== undefined) {
      fields.push(key);
      values.push(value);
      placeholders.push(`$${index++}`);
    }
  }

  const insert_query = `
    INSERT INTO patient_data (${fields.join(", ")})
    VALUES (${placeholders.join(", ")})
    RETURNING *;
  `;

  const result = await pool.query(insert_query, values);
  return result.rows[0];
};

// READ by PHN number
export const findPatientByPHN = async (phn) => {
  const query = "SELECT * FROM patient_data WHERE phnNumber = $1";
  const result = await pool.query(query, [phn]);
  return result.rows[0];
};

// READ by ID
export const findPatientByID = async (id) => {
  const query = "SELECT * FROM patient_data WHERE id = $1";
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

// READ all
export const get_patients = async () => {
  const query = "SELECT * FROM patient_data";
  const result = await pool.query(query);
  return result.rows;
};

// UPDATE patient
export const update_patient = async (patient) => {
  const fields = [];
  const values = [];
  let index = 1;

  for (const [key, value] of Object.entries(patient)) {
    if (key !== "id" && value !== undefined) {
      fields.push(`${key} = $${index++}`);
      values.push(value);
    }
  }

  values.push(patient.id);

  const update_query = `
    UPDATE patient_data
    SET ${fields.join(", ")}
    WHERE id = $${index}
    RETURNING *;
  `;

  const result = await pool.query(update_query, values);
  return result.rows[0];
};

// DELETE patient
export const delete_patient = async (id) => {
  const query = "DELETE FROM patient_data WHERE id = $1 RETURNING *";
  const result = await pool.query(query, [id]);
  return result.rows[0];
};
