import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { config } from "./config/config.js";
import dbConnect from "./config/dbConnect.js";
import { assertJwtSecrets } from "./module/users/user.auth.js";

try {
  assertJwtSecrets();
  await dbConnect();
  console.log("Connected to MongoDB");
  app.listen(config.port, () => {
    console.log(`Server listening on port ${config.port}`);
  });
} catch (error) {
  console.error("Failed to start server:", error);
  process.exitCode = 1;
}