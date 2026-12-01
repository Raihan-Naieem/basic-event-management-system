import { app } from "./app";
import { initDB } from "./config/db";
import { config } from "./config/env";

const PORT = config.PORT;

// no need cuz NEON is handling it
// await initDB();

// for vercel to pick up
export default app;
