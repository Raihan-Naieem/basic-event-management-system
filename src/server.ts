import { app } from "./app";
import { initDB } from "./config/db";
import { config } from "./config/env";

const PORT = config.data?.PORT;

await initDB();

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
  console.log(`click on http://localhost:${PORT}/`);
});
