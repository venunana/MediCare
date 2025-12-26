// Mapping of database field names (lowercase) to camelCase
const fieldNameMap = {
  'patientname': 'patientName',
  'emergencyphone': 'emergencyPhone',
  'clinicno': 'clinicNo',
  'phnnumber': 'phnNumber',
  'tpno': 'tpNo',
  'alteredhabits': 'alteredHabits',
  'abdominalpain': 'abdominalPain',
  'lossofappetite': 'lossOfAppetite',
  'familyhx': 'familyHx',
  'colonoscopyfinding': 'colonoscopyFinding',
  'synchronoustumor': 'synchronousTumor',
  'synchronouspolyp': 'synchronousPolyp',
  'histologylgie': 'histologyLgie',
  'ctcomments': 'ctComments',
  'ctt': 'ctT',
  'ctn': 'ctN',
  'ctm': 'ctM',
  'ctmasslocation': 'ctMassLocation',
  'mripelvis': 'mriPelvis',
  'mrit': 'mriT',
  'mrin': 'mriN',
  'neoadjuvantcrt': 'neoadjuvantCrt',
  'neoadjuvantct': 'neoadjuvantCt',
  'startdate': 'startDate',
  'completiondate': 'completionDate',
  'givenornot': 'givenOrNot',
  'bowelpreparation': 'bowelPreparation',
  'oralantibiotic': 'oralAntibiotic',
  'dateofsx': 'dateOfSx',
  'openlap': 'openLap',
  'tumorlocation': 'tumorLocation',
  'imaligation': 'imaLigation',
  'splenicflexmobilization': 'splenicFlexMobilization',
  'anastomosistype': 'anastomosisType',
  'surgeryduration': 'surgeryDuration',
  'bloodloss': 'bloodLoss',
  'othersurgicaldetails': 'otherSurgicalDetails',
  'postophb': 'postopHb',
  'postopalbumin': 'postopAlbumin',
  'postopwcc': 'postopWCC',
  'postopcrp': 'postopCRP',
  'postopcreatinine': 'postopCreatinine',
  'ngtuberemoved': 'ngTubeRemoved',
  'ngtuberemovaldate': 'ngTubeRemovalDate',
  'urinarycatheterremoved': 'urinaryCatheterRemoved',
  'urinarycatheterremovaldate': 'urinaryCatheterRemovalDate',
  'drainsremoved': 'drainsRemoved',
  'drainsremovaldate': 'drainsRemovalDate',
  'commencingfeeds': 'commencingFeeds',
  'feedtype': 'feedType',
  'tpnstarted': 'tpnStarted',
  'anastomoticleak': 'anastomoticLeak',
  'woundinfection': 'woundInfection',
  'othercomplications': 'otherComplications',
  'dayofdischarge': 'dayOfDischarge',
  'lengthofstay': 'lengthOfStay',
  'dischargedestination': 'dischargeDestination',
  'crpd1_1': 'crpD1_1',
  'crpd2_1': 'crpD2_1',
  'crpd5_1': 'crpD5_1',
};

// Reverse mapping for camelCase to database case
const reverseFieldNameMap = {};
Object.entries(fieldNameMap).forEach(([db, camel]) => {
  reverseFieldNameMap[camel] = db;
});

/**
 * Converts database field names (lowercase) to camelCase for frontend
 * @param {Object} data - Data object with database field names
 * @returns {Object} - Data object with camelCase field names
 */
export const toCamelCase = (data) => {
  if (!data || typeof data !== "object") {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map(toCamelCase);
  }

  const converted = {};
  for (const [key, value] of Object.entries(data)) {
    // Use mapping if available, otherwise keep as is
    const camelKey = fieldNameMap[key.toLowerCase()] || key;

    // Recursively convert nested objects
    converted[camelKey] = value && typeof value === "object" && !Array.isArray(value) && !(value instanceof Date)
      ? toCamelCase(value)
      : value;
  }

  return converted;
};

/**
 * Converts camelCase field names to database field names (lowercase)
 * @param {Object} data - Data object with camelCase field names
 * @returns {Object} - Data object with database field names
 */
export const toDatabaseCase = (data) => {
  if (!data || typeof data !== "object") {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map(toDatabaseCase);
  }

  const converted = {};
  for (const [key, value] of Object.entries(data)) {
    // Use reverse mapping if available, otherwise convert camelCase to lowercase
    const dbKey = reverseFieldNameMap[key] || key.replace(/([A-Z])/g, (match) => match.toLowerCase());

    // Recursively convert nested objects
    converted[dbKey] = value && typeof value === "object" && !Array.isArray(value) && !(value instanceof Date)
      ? toDatabaseCase(value)
      : value;
  }

  return converted;
};

