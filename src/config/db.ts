import { Pool } from "pg";
import { config } from "./env";
import { resolve } from "node:path";
import { readFile } from "node:fs";

export const pool = new Pool({
  connectionString: config.data?.DATABASE_URL,
});

export const initDB = async () => {
  const path = resolve(process.cwd(), "db/schema.sql");
  readFile(path, "utf8", async (err, data) => {
    if (err) throw err;
    await pool.query(data);
    console.log("Database initiated!");
  });
};
