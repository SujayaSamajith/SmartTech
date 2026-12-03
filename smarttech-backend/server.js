import "dotenv/config";
import app from "./app.js";
import { checkDatabaseConnection } from "./config/database.js";
import { getJwtConfig } from "./config/auth.js";

const port = Number(process.env.PORT || 5000);

try {
  getJwtConfig();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const server = app.listen(port, () => {
  console.log(`SmartTech API listening on port ${port}.`);
  checkDatabaseConnection()
    .then(() => console.log("MySQL connection established."))
    .catch(() => console.error("MySQL connection failed. Check the local database service and .env settings."));
});

function shutDown(signal) {
  console.log(`${signal} received. Closing API server.`);
  server.close(() => process.exit(0));
}

process.on("SIGINT", () => shutDown("SIGINT"));
process.on("SIGTERM", () => shutDown("SIGTERM"));
