// backend/config/env.js
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Explicitly point to the .env in the backend folder
dotenv.config({ path: path.resolve(__dirname, "../.env") });

console.log("Environment Variables Loaded:", !!process.env.PGHOST);