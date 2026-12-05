import { Pool } from "pg";
import fs from "node:fs";
import path from "node:path";

const connectionString = process.env.DATABASE_URL;

const isSupabase = connectionString
    ? new URL(connectionString).hostname.endsWith(".supabase.com")
    : false;

const pool = new Pool({
    connectionString,
    ssl: isSupabase
        ? {
            ca: fs.readFileSync(
                path.join(process.cwd(), "supabase-ca.crt"),
                "utf8"
            ),
            rejectUnauthorized: true,
        }
        : undefined,
});

export default pool;