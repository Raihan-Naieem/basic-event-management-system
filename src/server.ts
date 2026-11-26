import { initDB } from "./config/db";
import { config } from "./config/env";

console.log("Hello via Bun!");

console.log(config);

await initDB();
