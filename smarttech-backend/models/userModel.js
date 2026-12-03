import pool from "../config/database.js";

const publicColumns = `
  id,
  full_name AS fullName,
  email,
  phone_number AS phoneNumber,
  role,
  created_at AS createdAt,
  updated_at AS updatedAt
`;

export async function findByEmail(email) {
  const [rows] = await pool.execute(
    `SELECT id, full_name AS fullName, email, password_hash AS passwordHash,
            phone_number AS phoneNumber, role, created_at AS createdAt, updated_at AS updatedAt
       FROM users WHERE email = ? LIMIT 1`,
    [email],
  );
  return rows[0] ?? null;
}

export async function findPublicById(id) {
  const [rows] = await pool.execute(
    `SELECT ${publicColumns} FROM users WHERE id = ? LIMIT 1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function createUser({ fullName, email, passwordHash, phoneNumber }) {
  const [result] = await pool.execute(
    `INSERT INTO users (full_name, email, password_hash, phone_number, role)
     VALUES (?, ?, ?, ?, 'customer')`,
    [fullName, email, passwordHash, phoneNumber || null],
  );
  return findPublicById(result.insertId);
}
