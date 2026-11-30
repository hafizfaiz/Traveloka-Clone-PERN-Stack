import pool from "../config/database.js";

export const checkHealth = async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            status: "OK",
            message: "Backend connected successfully",
            database: "Connected",
        });
    } catch (error) {
        res.status(500).json({
            status: "ERROR",
            message: "Backend running",
            database: "Disconnected",
        });
    }
};
