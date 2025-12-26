/**
 * Anonymizes patient data by removing PII (Personally Identifiable Information) fields
 * and adding a unique identifier for each record
 * Keeps: age, gender, bht (as requested)
 * @param {Object} patient - Patient data object
 * @param {number} recordId - Unique identifier for this record (sequential number)
 * @returns {Object} - Anonymized patient data
 */
export const anonymizePatient = (patient, recordId) => {
  if (!patient || typeof patient !== "object") {
    return patient;
  }

  const anonymized = { ...patient };

  // Add unique identifier
  anonymized.recordId = recordId || patient.id || 0;

  // Remove personal identifying information
  // BUT KEEP: age, gender, bht (as requested by user)
  delete anonymized.patientName;
  delete anonymized.nic;
  delete anonymized.phone;
  delete anonymized.emergencyPhone;
  delete anonymized.tpNo;
  delete anonymized.phnNumber;
  delete anonymized.clinicNo;
  delete anonymized.id; // Remove database ID to prevent re-identification
  
  // Note: age, gender, and bht are kept for analysis purposes

  return anonymized;
};

/**
 * Anonymizes an array of patients
 * @param {Array} patients - Array of patient data objects
 * @returns {Array} - Array of anonymized patient data with unique recordId
 */
export const anonymizePatients = (patients) => {
  if (!Array.isArray(patients)) {
    return patients;
  }
  return patients.map((patient, index) => anonymizePatient(patient, index + 1));
};

