import pg from "pg";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || "traveloka_clone",
    user: process.env.DB_USER || "postgres",
    password: String(process.env.DB_PASSWORD || process.env.POSTGRES_PASSWORD || ""),
});

pool.on("connect", () => {
    console.log("PostgreSQL connected successfully!");
});

pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL error:", error);
});

export default pool;
