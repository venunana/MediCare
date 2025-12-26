import { anonymizePatients } from "./anonymizePatient.js";
import { get_patients } from "../models/PatientModel.js";
import { toCamelCase } from "./fieldNameConverter.js";

/**
 * Escape CSV field value
 */
const escapeCSV = (value) => {
  if (value === null || value === undefined) {
    return "";
  }
  const stringValue = String(value);
  // If contains comma, quote, or newline, wrap in quotes and escape quotes
  if (stringValue.includes(",") || stringValue.includes('"') || stringValue.includes("\n")) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
};

/**
 * Convert array of objects to CSV string
 */
const arrayToCSV = (data, selectedFields) => {
  if (!data || data.length === 0) {
    return "";
  }

  // Get headers from selected fields or all fields
  const headers = selectedFields && selectedFields.length > 0
    ? selectedFields
    : Object.keys(data[0]);

  // Create header row
  const headerRow = headers.map(escapeCSV).join(",");

  // Create data rows
  const dataRows = data.map((row) => {
    return headers.map((field) => {
      const value = row[field];
      // Handle null, undefined, and empty values
      if (value === null || value === undefined) {
        return "";
      }
      return escapeCSV(value);
    }).join(",");
  });

  return [headerRow, ...dataRows].join("\n");
};

/**
 * Apply filters to patient data
 */
const applyFilters = (patients, filters) => {
  if (!filters || Object.keys(filters).length === 0) {
    return patients;
  }

  let filtered = [...patients];

  // Date range filters
  if (filters.dateOfSxFrom || filters.dateOfSxTo) {
    filtered = filtered.filter((p) => {
      if (!p.dateOfSx) return false;
      const date = new Date(p.dateOfSx);
      if (filters.dateOfSxFrom && date < new Date(filters.dateOfSxFrom)) return false;
      if (filters.dateOfSxTo && date > new Date(filters.dateOfSxTo)) return false;
      return true;
    });
  }

  if (filters.dayOfDischargeFrom || filters.dayOfDischargeTo) {
    filtered = filtered.filter((p) => {
      if (!p.dayOfDischarge) return false;
      const date = new Date(p.dayOfDischarge);
      if (filters.dayOfDischargeFrom && date < new Date(filters.dayOfDischargeFrom)) return false;
      if (filters.dayOfDischargeTo && date > new Date(filters.dayOfDischargeTo)) return false;
      return true;
    });
  }

  // Status filter (Pre-Op vs Post-Op)
  if (filters.status) {
    if (filters.status === "Pre-Op") {
      filtered = filtered.filter((p) => !p.dateOfSx);
    } else if (filters.status === "Post-Op") {
      filtered = filtered.filter((p) => p.dateOfSx);
    }
  }

  // Gender filter
  if (filters.gender) {
    filtered = filtered.filter((p) => p.gender === filters.gender);
  }

  // Age range filter
  if (filters.ageMin !== undefined && filters.ageMin !== null) {
    filtered = filtered.filter((p) => p.age >= filters.ageMin);
  }
  if (filters.ageMax !== undefined && filters.ageMax !== null) {
    filtered = filtered.filter((p) => p.age <= filters.ageMax);
  }

  // Clinical filters
  if (filters.anastomoticLeak) {
    filtered = filtered.filter((p) => p.anastomoticLeak === filters.anastomoticLeak);
  }
  if (filters.woundInfection) {
    filtered = filtered.filter((p) => p.woundInfection === filters.woundInfection);
  }
  if (filters.reoperation) {
    filtered = filtered.filter((p) => p.reoperation === filters.reoperation);
  }

  // Surgery type filter
  if (filters.surgery) {
    filtered = filtered.filter((p) => 
      p.surgery && p.surgery.toLowerCase().includes(filters.surgery.toLowerCase())
    );
  }

  return filtered;
};

/**
 * Select only specified fields from patient data
 */
const selectFields = (patients, selectedFields) => {
  if (!selectedFields || selectedFields.length === 0) {
    return patients;
  }

  return patients.map((patient, index) => {
    const selected = {};
    selectedFields.forEach((field) => {
      // Check if field exists in patient (try exact match first, then case-insensitive)
      if (patient.hasOwnProperty(field)) {
        selected[field] = patient[field];
      } else {
        // Try case-insensitive match for fields like age, gender, bht
        const patientKey = Object.keys(patient).find(
          key => key.toLowerCase() === field.toLowerCase()
        );
        if (patientKey) {
          selected[field] = patient[patientKey];
        } else {
          // Field not found - include it as null/undefined so it appears in export
          // This ensures columns are always present even if data is missing
          selected[field] = patient[field] !== undefined ? patient[field] : null;
          
          // Only log warning for first patient to avoid spam
          if (index === 0) {
            console.warn(`Field "${field}" not found in patient. Available keys:`, Object.keys(patient).slice(0, 15));
            console.warn(`Patient object sample:`, JSON.stringify(Object.fromEntries(Object.entries(patient).slice(0, 10)), null, 2));
          }
        }
      }
    });
    return selected;
  });
};

/**
 * Generate export data based on request
 * Note: anonymize is always true - all exports are anonymized
 */
export const generateExport = async (filters, selectedFields, format) => {
  try {
    // Get all patients
    let patients = await get_patients();
    
    if (!patients || !Array.isArray(patients)) {
      patients = [];
    }

    // Convert database field names to camelCase for consistent access
    patients = toCamelCase(patients);
    
    // Debug: Log first patient to see field names and values
    if (patients.length > 0) {
      console.log("First patient after toCamelCase - keys:", Object.keys(patients[0]));
      console.log("First patient - age:", patients[0].age, "gender:", patients[0].gender, "bht:", patients[0].bht);
    }

    // Apply filters
    if (filters && Object.keys(filters).length > 0) {
      patients = applyFilters(patients, filters);
    }

    // ALWAYS anonymize - remove all personal data and add unique recordId
    patients = anonymizePatients(patients);
    
    // Debug: Log first patient after anonymization
    if (patients.length > 0) {
      console.log("First patient after anonymization - keys:", Object.keys(patients[0]));
      console.log("First patient - age:", patients[0].age, "gender:", patients[0].gender, "bht:", patients[0].bht);
    }

    // Always include recordId for unique identification
    const requiredFields = ["recordId"];
    
    if (selectedFields && selectedFields.length > 0) {
      // Add recordId if not already present
      if (!selectedFields.includes("recordId")) {
        selectedFields.unshift("recordId"); // Add to beginning
      }
    } else {
      // If no fields selected, include only recordId
      selectedFields = ["recordId"];
    }

    // Select only specified fields
    if (selectedFields && selectedFields.length > 0) {
      console.log("Selected fields for export:", selectedFields);
      patients = selectFields(patients, selectedFields);
      
      // Debug: Log first patient after field selection
      if (patients.length > 0) {
        console.log("First patient after selectFields - keys:", Object.keys(patients[0]));
        console.log("First patient - age:", patients[0].age, "gender:", patients[0].gender, "bht:", patients[0].bht);
        console.log("First patient full object:", JSON.stringify(patients[0], null, 2));
      }
    }

    // Generate export based on format
    if (format === "CSV") {
      const csvData = arrayToCSV(patients, selectedFields);
      return {
        data: csvData,
        mimeType: "text/csv",
        extension: "csv",
      };
    } else if (format === "JSON") {
      const jsonData = JSON.stringify(patients, null, 2);
      return {
        data: jsonData,
        mimeType: "application/json",
        extension: "json",
      };
    } else {
      throw new Error(`Unsupported format: ${format}`);
    }
  } catch (error) {
    console.error("Error generating export:", error);
    console.error("Error stack:", error.stack);
    throw error;
  }
};

