import { Pool } from "pg";
import { config } from "./env";
import { resolve } from "node:path";
import { readFile } from "node:fs";

export const pool = new Pool({
  connectionString: config.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

export const initDB = async () => {
  const path = resolve(process.cwd(), "db/schema.sql");
  readFile(path, "utf8", async (err, data) => {
    if (err) throw err;
    await pool.query(data);
    console.log("Database initiated!");
  });
};
