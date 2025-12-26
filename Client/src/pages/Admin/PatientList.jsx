import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useRoleCheck from "../../hooks/useRoleCheck";

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [hasExportAccess] = useRoleCheck(["Admin", "Doctor"]);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axiosSecure.get("/api/patient/get-all");
      if (response.data.success) {
        setPatients(response.data.patients || []);
      } else {
        setError("Failed to fetch patients");
      }
    } catch (err) {
      console.error("Error fetching patients:", err);
      setError(err.response?.data?.message || "Failed to fetch patients");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (patientId) => {
    // Navigate to patient details page or show modal
    navigate(`/patients/${patientId}`);
  };

  const getStatus = (patient) => {
    if (patient.dateOfSx) {
      return "Post-Op";
    }
    return "Pre-Op";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Pending";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading patients...</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Patient Registry</h2>
          <div className="flex gap-3">
            {hasExportAccess && (
              <Link
                to="/export-request"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 shadow-md flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export Data
              </Link>
            )}
            <Link 
              to="/register" 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-md"
            >
              + Add New Patient
            </Link>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {/* The Table */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
          {patients.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No patients found. <Link to="/register" className="text-blue-600 hover:underline">Add a new patient</Link>
            </div>
          ) : (
          <div className="overflow-x-auto"> {/* Allows scrolling if screen is small */}
            <table className="min-w-full leading-normal">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    BHT Number
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Patient Name
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Age / Gender
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Surgery Date
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-5 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {patients.map((patient) => {
                  const status = getStatus(patient);
                  return (
                  <tr key={patient.id} className="hover:bg-gray-50 transition duration-150">
                    
                    {/* BHT */}
                    <td className="px-5 py-4 text-sm font-medium text-blue-600">
                      {patient.bht || `BHT-${patient.id}`}
                    </td>

                    {/* Name */}
                    <td className="px-5 py-4 text-sm text-gray-900">
                      <div className="flex flex-col">
                        <span className="font-semibold">{patient.patientName || "N/A"}</span>
                        <span className="text-gray-500 text-xs">{patient.phone || "N/A"}</span>
                      </div>
                    </td>

                    {/* Age/Gender */}
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {patient.age || "N/A"} Y / {patient.gender || "N/A"}
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {formatDate(patient.dateOfSx)}
                    </td>

                    {/* Status Badge */}
                    <td className="px-5 py-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${status === 'Post-Op' ? 'bg-green-100 text-green-800' : ''}
                        ${status === 'Pre-Op' ? 'bg-yellow-100 text-yellow-800' : ''}
                        `}
                      >
                        {status}
                      </span>
                    </td>

                    {/* Actions (The Key to 101 Fields) */}
                    <td className="px-5 py-4 text-center">
                      <button 
                        onClick={() => handleViewDetails(patient.id)}
                        className="text-blue-600 hover:text-blue-900 font-medium border border-blue-200 px-3 py-1 rounded hover:bg-blue-50"
                      >
                        View Full Details
                      </button>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientList;