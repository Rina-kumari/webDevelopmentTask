import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config({ quiet: true });

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

pool.on("error", (err) => {
    console.error("Unexpected error", err);
});

export const connectDB = async () => {
    try {
        const client = await pool.connect();
        console.log(" Connected to the database");
        client.release();
    } catch (err) {
        console.error(" Failed to connect:", err.message);
        process.exit(1);
    }
};

export default pool;