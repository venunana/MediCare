import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useRoleCheck from "../../hooks/useRoleCheck";

// All available patient fields organized by category
// Note: Personal identifying fields (patientName, nic, phone, etc.) will be removed during anonymization
// recordId will be automatically added to all exports for unique identification
// age, gender, and bht are optional fields that can be selected if needed
const PATIENT_FIELDS = {
  "Record Identification": [
    "recordId", // Unique identifier (automatically added, always included)
  ],
  "Personal Details": [
    "age",
    "gender",
    "bht",
  ],
  "Clinical Features": [
    "bleeding",
    "alteredHabits",
    "abdominalPain",
    "obstruction",
    "anaemia",
    "lossOfAppetite",
    "duration",
    "dm",
    "dl",
    "htn",
    "familyHx",
    "dre",
  ],
  "Endoscopic Findings": [
    "colonoscopyFinding",
    "synchronousTumor",
    "synchronousPolyp",
    "histologyLgie",
  ],
  "CT Findings": [
    "ctComments",
    "ctT",
    "ctN",
    "ctM",
    "ctMassLocation",
  ],
  "MRI Findings": [
    "mriPelvis",
    "mriT",
    "mriN",
    "emvi",
    "crm",
    "lateralNodes",
  ],
  "Preop Investigations": [
    "cea",
    "hb",
    "crp",
    "albumin",
  ],
  "Neoadjuvant Rx": [
    "neoadjuvantCrt",
    "neoadjuvantCt",
    "startDate",
    "completionDate",
    "restaging",
  ],
  "Bowel Preparation": [
    "givenOrNot",
    "bowelPreparation",
    "oralAntibiotic",
  ],
  "Surgical Details": [
    "dateOfSx",
    "surgery",
    "openLap",
    "tumorLocation",
    "imaLigation",
    "splenicFlexMobilization",
    "anastomosisType",
    "defunctioning",
    "surgeryDuration",
    "bloodLoss",
    "otherSurgicalDetails",
  ],
  "Postop Investigation": [
    "postopHb",
    "postopAlbumin",
    "postopWCC",
    "postopCRP",
    "postopCreatinine",
  ],
  "Tube Drains": [
    "ngTubeRemoved",
    "ngTubeRemovalDate",
    "urinaryCatheterRemoved",
    "urinaryCatheterRemovalDate",
    "drainsRemoved",
    "drainsRemovalDate",
  ],
  "Feeding": [
    "commencingFeeds",
    "feedType",
    "tpnStarted",
  ],
  "Postop Events": [
    "anastomoticLeak",
    "reoperation",
    "woundInfection",
    "otherComplications",
  ],
  "Discharge": [
    "dayOfDischarge",
    "lengthOfStay",
    "dischargeDestination",
    "notes",
  ],
  "Pathological Details": [
    "hb1",
    "albumin1",
    "crpD1_1",
    "crpD2_1",
    "crpD5_1",
    "catheter1",
  ],
};

const ExportRequest = () => {
  const [filters, setFilters] = useState({
    dateOfSxFrom: "",
    dateOfSxTo: "",
    dayOfDischargeFrom: "",
    dayOfDischargeTo: "",
    status: "",
    gender: "",
    ageMin: "",
    ageMax: "",
    anastomoticLeak: "",
    woundInfection: "",
    reoperation: "",
    surgery: "",
  });

  const [selectedFields, setSelectedFields] = useState(["recordId"]); // Always include recordId
  const [format, setFormat] = useState("CSV");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [hasAccess, userRole] = useRoleCheck(["Admin", "Doctor"]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleFieldToggle = (field) => {
    // Prevent deselecting recordId (always required for identification)
    if (field === "recordId") {
      return;
    }
    setSelectedFields((prev) => {
      if (prev.includes(field)) {
        return prev.filter((f) => f !== field);
      } else {
        return [...prev, field];
      }
    });
  };

  const handleSelectAll = (category) => {
    const categoryFields = PATIENT_FIELDS[category];
    const allSelected = categoryFields.every((field) => selectedFields.includes(field));
    
    if (allSelected) {
      // Deselect all in category, but keep recordId
      setSelectedFields((prev) => {
        const filtered = prev.filter((f) => !categoryFields.includes(f) || f === "recordId");
        // Ensure recordId is included
        if (!filtered.includes("recordId")) {
          filtered.unshift("recordId");
        }
        return filtered;
      });
    } else {
      // Select all in category
      setSelectedFields((prev) => {
        const newFields = [...prev];
        categoryFields.forEach((field) => {
          if (!newFields.includes(field)) {
            newFields.push(field);
          }
        });
        // Ensure recordId is included
        if (!newFields.includes("recordId")) {
          newFields.unshift("recordId");
        }
        return newFields;
      });
    }
  };

  const handleSelectAllFields = () => {
    const allFields = Object.values(PATIENT_FIELDS).flat();
    
    // Check if all fields (except recordId) are selected
    const nonRecordIdFields = allFields.filter(f => f !== "recordId");
    const allNonRecordIdSelected = nonRecordIdFields.every(f => selectedFields.includes(f));
    
    if (allNonRecordIdSelected && selectedFields.length === allFields.length) {
      // Keep only recordId when deselecting all
      setSelectedFields(["recordId"]);
    } else {
      // Select all fields (recordId is already in allFields)
      setSelectedFields(allFields);
    }
  };

  // Note: recordId is always included via initialization and handlers

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Export form submitted");
    
    if (selectedFields.length === 0) {
      setError("Please select at least one field to export");
      return;
    }

    // Only Doctor and Admin can export
    if (!hasAccess) {
      setError("Access denied. Doctor or Admin role required.");
      return;
    }

    console.log("Starting export with:", { 
      filters, 
      selectedFields, 
      format,
      hasAccess 
    });

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // Clean filters - remove empty values
      const cleanedFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== "" && value !== null)
      );

      // Ensure recordId is always included
      const fieldsWithRecordId = selectedFields.includes("recordId") 
        ? selectedFields 
        : ["recordId", ...selectedFields];

      // Direct export for Doctor/Admin (always anonymized)
      const response = await axiosSecure.post(
        "/api/export/direct",
        {
          filters: cleanedFilters,
          selected_fields: fieldsWithRecordId,
          format,
        },
        {
          responseType: "blob", // For file download
        }
      );

      // Check response status first
      if (response.status < 200 || response.status >= 300) {
        // Try to read error message from blob
        try {
          const text = await response.data.text();
          const errorData = JSON.parse(text);
          setError(errorData.message || "Server error. Please try again.");
        } catch {
          setError("Failed to export data. Please check your selections and try again.");
        }
        return;
      }

      // Success - create download link
      console.log("Export successful, creating download...");
      
      // For JSON format, we need to handle the blob differently
      let blobData = response.data;
      if (format === "JSON") {
        // For JSON, the blob might need to be converted to text first
        // But since responseType is blob, response.data is already a Blob
        // We can use it directly
        blobData = response.data;
      }
      
      const blob = new Blob([blobData], {
        type: format === "CSV" ? "text/csv" : "application/json",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
      const filename = `patients_export_${timestamp}.${format.toLowerCase()}`;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      console.log("Download triggered for:", filename);

      setSuccess(true);
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      console.error("Error exporting data:", err);
      
      // Handle blob error responses
      if (err.response?.data instanceof Blob) {
        try {
          const text = await err.response.data.text();
          const errorData = JSON.parse(text);
          setError(errorData.message || "Server error. Please try again.");
        } catch (parseErr) {
          setError("Failed to export data. Please try again.");
        }
      } else {
        setError(err.response?.data?.message || err.message || "Server error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Check access
  if (!hasAccess) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">
          Access Denied. Doctor or Admin role required to export data.
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Export Patient Data</h2>

          <div className="mb-4 p-4 bg-blue-100 text-blue-700 rounded-lg">
            <strong>Note:</strong> All exported data is automatically anonymized. Personal identifying information (name, NIC, phone numbers, etc.) will be removed. Each record will have a unique recordId for identification. You can optionally include age, gender, and BHT by selecting them in the field selection below.
          </div>

        {success && (
          <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
            Export downloaded successfully! Redirecting...
          </div>
        )}

        {error && (
          <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          {/* Filters Section */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Date Range - Surgery Date */}
              <div>
                <label className="block text-sm font-medium mb-1">Surgery Date From</label>
                <input
                  type="date"
                  value={filters.dateOfSxFrom}
                  onChange={(e) => handleFilterChange("dateOfSxFrom", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Surgery Date To</label>
                <input
                  type="date"
                  value={filters.dateOfSxTo}
                  onChange={(e) => handleFilterChange("dateOfSxTo", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              {/* Date Range - Discharge Date */}
              <div>
                <label className="block text-sm font-medium mb-1">Discharge Date From</label>
                <input
                  type="date"
                  value={filters.dayOfDischargeFrom}
                  onChange={(e) => handleFilterChange("dayOfDischargeFrom", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Discharge Date To</label>
                <input
                  type="date"
                  value={filters.dayOfDischargeTo}
                  onChange={(e) => handleFilterChange("dayOfDischargeTo", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">All</option>
                  <option value="Pre-Op">Pre-Op</option>
                  <option value="Post-Op">Post-Op</option>
                </select>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium mb-1">Gender</label>
                <select
                  value={filters.gender}
                  onChange={(e) => handleFilterChange("gender", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">All</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Age Range */}
              <div>
                <label className="block text-sm font-medium mb-1">Min Age</label>
                <input
                  type="number"
                  value={filters.ageMin}
                  onChange={(e) => handleFilterChange("ageMin", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max Age</label>
                <input
                  type="number"
                  value={filters.ageMax}
                  onChange={(e) => handleFilterChange("ageMax", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                  min="0"
                />
              </div>

              {/* Clinical Filters */}
              <div>
                <label className="block text-sm font-medium mb-1">Anastomotic Leak</label>
                <select
                  value={filters.anastomoticLeak}
                  onChange={(e) => handleFilterChange("anastomoticLeak", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">All</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Wound Infection</label>
                <select
                  value={filters.woundInfection}
                  onChange={(e) => handleFilterChange("woundInfection", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">All</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Reoperation</label>
                <select
                  value={filters.reoperation}
                  onChange={(e) => handleFilterChange("reoperation", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">All</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              {/* Surgery Type */}
              <div>
                <label className="block text-sm font-medium mb-1">Surgery Type (contains)</label>
                <input
                  type="text"
                  value={filters.surgery}
                  onChange={(e) => handleFilterChange("surgery", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Search surgery type..."
                />
              </div>
            </div>
          </div>

          {/* Field Selection Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Select Fields to Export</h3>
              <button
                type="button"
                onClick={handleSelectAllFields}
                className="text-sm text-blue-600 hover:underline"
              >
                {selectedFields.length === Object.values(PATIENT_FIELDS).flat().length
                  ? "Deselect All"
                  : "Select All"}
              </button>
            </div>
            <div className="border rounded-lg p-4 max-h-96 overflow-y-auto">
              {Object.entries(PATIENT_FIELDS).map(([category, fields]) => (
                <div key={category} className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-gray-700">{category}</h4>
                    <button
                      type="button"
                      onClick={() => handleSelectAll(category)}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      {fields.every((f) => selectedFields.includes(f))
                        ? "Deselect All"
                        : "Select All"}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    {fields.map((field) => {
                      const isRecordId = field === "recordId";
                      return (
                        <label key={field} className="flex items-center space-x-2 text-sm">
                          <input
                            type="checkbox"
                            checked={selectedFields.includes(field)}
                            onChange={() => handleFieldToggle(field)}
                            disabled={isRecordId} // recordId cannot be deselected
                            className="rounded"
                          />
                          <span className={isRecordId ? "font-semibold text-blue-600" : ""}>
                            {field}
                            {isRecordId && " (always included)"}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 text-sm text-gray-600">
              Selected: {selectedFields.length} field(s)
            </div>
          </div>

          {/* Format Selection */}
          <div className="mb-8">
            <div>
              <label className="block text-sm font-medium mb-2">Export Format</label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="CSV"
                    checked={format === "CSV"}
                    onChange={(e) => setFormat(e.target.value)}
                    className="rounded"
                  />
                  <span>CSV</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="JSON"
                    checked={format === "JSON"}
                    onChange={(e) => setFormat(e.target.value)}
                    className="rounded"
                  />
                  <span>JSON</span>
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || selectedFields.length === 0}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Exporting...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Export
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExportRequest;

