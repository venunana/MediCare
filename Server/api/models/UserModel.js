import pool from "../config/dbpool.js";

export const create_user = async (name, email, hashedpassword) => {
  const insert_query =
    "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *";
  const result = await pool.query(insert_query, [name, email, hashedpassword]);
  return result.rows[0];
};

export const findUserByEmail = async (email) => {
  const select_query = "SELECT * FROM users WHERE email = $1";
  const result = await pool.query(select_query, [email]);
  return result.rows[0];
};

export const findUserByID = async (id) => {
  const select_byID_query = "SELECT * FROM users WHERE id = $1";
  const result = await pool.query(select_byID_query, [id]);
  return result.rows[0];
};

export const get_users = async () => {
  const getAll_query = `SELECT * FROM users`;
  const result = await pool.query(getAll_query);
  return result.rows;
};

export const update_user = async (user) => {
  const feilds = [];
  const values = [];
  let index = 1;

  if (user.name) {
    feilds.push(`name = $${index++}`);
    values.push(user.name);
  }

  if (user.email) {
    feilds.push(`email = $${index++}`);
    values.push(user.email);
  }

  if (user.password) {
    feilds.push(`password = $${index++}`);
    values.push(user.password);
  }

  if (user.role) {
    feilds.push(`role = $${index++}`);
    values.push(user.role);
  }

  values.push(user.id);

  const update_query = `UPDATE users SET ${feilds.join(
    ", "
  )} WHERE id=$${index} RETURNING id,name,email,role`;
  const result = await pool.query(update_query, values);
  return result.rows[0];
};

export const delete_user = async (id) => {
  const delete_query = `DELETE FROM users WHERE id = $1`;
  const result = await pool.query(delete_query, [id]);
  return result.rows;
};
