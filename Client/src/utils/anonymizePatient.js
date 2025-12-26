/**
 * Anonymizes patient data by masking PII (Personally Identifiable Information) fields
 * @param {Object} patient - Patient data object
 * @returns {Object} - Anonymized patient data
 */
export const anonymizePatient = (patient) => {
  if (!patient || typeof patient !== "object") {
    return patient;
  }

  const anonymized = { ...patient };

  // Anonymize patient name: "Patient_XXXX" where XXXX is last 4 digits of ID
  if (anonymized.patientName) {
    const idStr = String(anonymized.id || "").padStart(4, "0");
    const last4 = idStr.slice(-4);
    anonymized.patientName = `Patient_${last4}`;
  }

  // Anonymize NIC: "XXXXXXX" (masked)
  if (anonymized.nic) {
    anonymized.nic = anonymized.nic.length > 7 
      ? "XXXXXXX" + anonymized.nic.slice(-2) 
      : "XXXXXXX";
  }

  // Anonymize phone numbers: "XXX-XXX-XXXX"
  const maskPhone = (phone) => {
    if (!phone) return phone;
    const cleaned = String(phone).replace(/\D/g, "");
    if (cleaned.length >= 10) {
      return "XXX-XXX-" + cleaned.slice(-4);
    }
    return "XXX-XXX-XXXX";
  };

  if (anonymized.phone) {
    anonymized.phone = maskPhone(anonymized.phone);
  }
  if (anonymized.emergencyPhone) {
    anonymized.emergencyPhone = maskPhone(anonymized.emergencyPhone);
  }
  if (anonymized.tpNo) {
    anonymized.tpNo = maskPhone(anonymized.tpNo);
  }

  // Anonymize PHN Number: "XXXXX" (masked)
  if (anonymized.phnNumber) {
    const phnStr = String(anonymized.phnNumber);
    anonymized.phnNumber = "XXXXX" + phnStr.slice(-2);
  }

  return anonymized;
};

/**
 * Anonymizes an array of patients
 * @param {Array} patients - Array of patient data objects
 * @returns {Array} - Array of anonymized patient data
 */
export const anonymizePatients = (patients) => {
  if (!Array.isArray(patients)) {
    return patients;
  }
  return patients.map(anonymizePatient);
};

