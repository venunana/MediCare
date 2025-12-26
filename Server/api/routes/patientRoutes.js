import express from "express";
import {
  createPatient,
  getAllPatients,
  getPatientByID,
  updatePatient,
  deletePatient,
  getPatientByPHN,
} from "../controllers/patientController.js";
import { tokenValidation } from "../utils/verifyToken.js";

const router = express.Router();

// Get all patients
router.get("/get-all", tokenValidation, getAllPatients);

// Get patient by ID
router.get("/search", tokenValidation, getPatientByPHN);

// Get patient by ID
router.get("/:id", tokenValidation, getPatientByID);

// Create patient
router.post("/create", tokenValidation, createPatient);

// Update patient
router.patch("/update/:id", tokenValidation, updatePatient);

// Delete patient
router.delete("/delete/:id", tokenValidation, deletePatient);

export default router;
