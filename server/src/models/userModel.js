import pool from "../config/database.js";

export const getUsers = async () => {
    const result = await pool.query("SELECT * FROM users");
    return result.rows;
};

export const createUser = async (
    name,
    email,
    password,
    phone
) => {
    const result = await pool.query(
        `INSERT INTO users (name, email, password, phone)
        VALUES ($1, $2, $3, $4)
        RETURNING id, name, email, phone`,
        [name, email, password, phone]
    );

    return result.rows[0];
};

export default pool;