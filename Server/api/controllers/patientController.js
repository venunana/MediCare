import {
  create_patient,
  findPatientByID,
  get_patients,
  update_patient,
  delete_patient,
  findPatientByPHN,
} from "../models/PatientModel.js";
import { toCamelCase, toDatabaseCase } from "../utils/fieldNameConverter.js";

// Create patient
export const createPatient = async (req, res) => {
  // Convert camelCase from frontend to database case
  const patientData = toDatabaseCase(req.body);

  const toNullableDate = (val) => {
    if (val == null) return null;
    if (typeof val === "string" && val.trim() === "") return null;
    return val;
  };

  patientData.ngtuberemovaldate = toNullableDate(patientData.ngtuberemovaldate);
  patientData.urinarycatheterremovaldate = toNullableDate(
    patientData.urinarycatheterremovaldate
  );
  patientData.drainsremovaldate = toNullableDate(patientData.drainsremovaldate);

  try {
    const patient = await create_patient(patientData);
    // Convert back to camelCase for frontend
    res.status(201).json({
      success: true,
      message: "Patient created successfully",
      patient: toCamelCase(patient),
    });
  } catch (error) {
    console.error("Error creating patient:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get all patients
export const getAllPatients = async (req, res) => {
  try {
    const patients = await get_patients();
    if (!patients || patients.length === 0) {
      return res.status(404).json({ success: false, message: "No patients found" });
    }
    // Convert database field names to camelCase for frontend
    res.status(200).json({ success: true, patients: toCamelCase(patients) });
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get patient by ID
export const getPatientByID = async (req, res) => {
  try {
    const patient = await findPatientByID(req.params.id);
    if (!patient) {
      return res.status(404).json({ success: false, message: "Patient not found" });
    }
    // Convert database field names to camelCase for frontend
    res.status(200).json({ success: true, patient: toCamelCase(patient) });
  } catch (error) {
    console.error("Error fetching patient:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// get patient by phn number
export const getPatientByPHN = async (req, res) => {
  const phnNo = req.query.phn;
  try {
    const patient = await findPatientByPHN(phnNo);
    if (!patient) {
      return res.status(404).json({ success: false, message: "Patient not found" });
    }
    // Convert database field names to camelCase for frontend
    res.status(200).json({ success: true, patient: toCamelCase(patient) });
  } catch (error) {
    console.error("Error fetching patient:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update patient
export const updatePatient = async (req, res) => {
  try {
    const existingPatient = await findPatientByID(req.params.id);
    if (!existingPatient) {
      return res.status(404).json({ success: false, message: "Patient not found" });
    }

    // Convert camelCase from frontend to database case
    const updateData = toDatabaseCase(req.body);
    updateData.id = req.params.id;
    
    const updatedPatient = await update_patient(updateData);

    // Convert back to camelCase for frontend
    res.status(200).json({
      success: true,
      message: "Patient updated successfully",
      patient: toCamelCase(updatedPatient),
    });
  } catch (error) {
    console.error("Error updating patient:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Delete patient
export const deletePatient = async (req, res) => {
  try {
    const deletedPatient = await delete_patient(req.params.id);
    if (!deletedPatient) {
      return res.status(404).send("Patient not found");
    }
    res.status(200).json({ success: true, message: "Patient deleted successfully" });
  } catch (error) {
    console.error("Error deleting patient:", error);
    res.status(500).json({ message: "Server error" });
  }
};
