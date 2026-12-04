import pool from "../config/database.js";

export const findAll = async (req, res) => {
    try {
        const { rows } = await pool.query(
            "SELECT * FROM users ORDER BY id ASC"
        );

        return res.status(200).json({
            success: true,
            data: rows,
        });
    } catch (error) {
        console.error("Get users:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};