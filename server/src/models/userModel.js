import pool from "../config/database.js";

export const findUserByIdInDB = async (id) => {
    try {
        const query = "SELECT * FROM users WHERE id = $1";
        const result = await pool.query(query, [id]);
        return result.rows[0];
    } catch (error) {
        res.status(500).json({
        message: "Internal server error",
        throw: error
    });
    }
};
