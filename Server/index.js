import express from "express";
import cors from "cors";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
config();

import pool from "./api/config/dbpool.js";
import createuserTable from "./api/db/userTable.js";
import userRoutes from "./api/routes/userRoutes.js";
import patientRoutes from "./api/routes/patientRoutes.js";
import exportRoutes from "./api/routes/exportRoutes.js";
import { ensurePatientDataTable } from "./api/db/patientDataTable.js";
import { ensureExportApprovalsTable } from "./api/db/exportApprovalsTable.js";

const app = express();

app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Wrap everything in an async function
(async () => {
  try {
    await createuserTable(); // Create table if not exists
    await ensurePatientDataTable();
    await ensureExportApprovalsTable();

    // Test DB connection
    await pool.query("SELECT NOW()");
    console.log("Connected to PostgreSQL Database");

    // Start server
    app.use("/api/user", userRoutes);
    app.use("/api/patient", patientRoutes);
    app.use("/api/export", exportRoutes);
    
    // Test route to verify server is working
    app.get("/api/test", (req, res) => {
      res.json({ message: "Server is running", timestamp: new Date().toISOString() });
    });
    
    app.listen(5000, () => {
      console.log("Server is running on port 5000");
      console.log("Routes registered:");
      console.log("  - /api/user");
      console.log("  - /api/patient");
      console.log("  - /api/export (including /api/export/direct)");
    });
  } catch (err) {
    console.error("Startup error:", err);
  }
})();
