import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useRoleCheck from "../../hooks/useRoleCheck";

const PatientDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [hasAccess] = useRoleCheck(["Admin", "Doctor", "Nurse"]);
  const [hasExportAccess] = useRoleCheck(["Admin", "Doctor"]);

  useEffect(() => {
    if (hasAccess) {
      fetchPatients();
    }
  }, [hasAccess]);

  useEffect(() => {
    applySearch();
  }, [searchTerm, patients]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axiosSecure.get("/api/patient/get-all");
      if (response.data.success) {
        setPatients(response.data.patients || []);
        setFilteredPatients(response.data.patients || []);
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

  const applySearch = () => {
    if (!searchTerm.trim()) {
      setFilteredPatients(patients);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = patients.filter((patient) => {
      return (
        (patient.patientName && patient.patientName.toLowerCase().includes(term)) ||
        (patient.bht && String(patient.bht).includes(term)) ||
        (patient.phnNumber && String(patient.phnNumber).includes(term)) ||
        (patient.phone && patient.phone.includes(term)) ||
        (patient.nic && patient.nic.toLowerCase().includes(term))
      );
    });
    setFilteredPatients(filtered);
  };

  const handleViewDetails = (patientId) => {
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

  // Calculate statistics
  const stats = {
    total: patients.length,
    preOp: patients.filter((p) => !p.dateOfSx).length,
    postOp: patients.filter((p) => p.dateOfSx).length,
    male: patients.filter((p) => p.gender === "Male").length,
    female: patients.filter((p) => p.gender === "Female").length,
  };

  if (!hasAccess) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">Access Denied. Admin, Doctor, or Nurse role required.</div>
      </div>
    );
  }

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
          <h2 className="text-3xl font-bold text-gray-800">Patient Dashboard</h2>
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

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Total Patients</div>
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Pre-Op</div>
            <div className="text-2xl font-bold text-yellow-600">{stats.preOp}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Post-Op</div>
            <div className="text-2xl font-bold text-green-600">{stats.postOp}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Male</div>
            <div className="text-2xl font-bold text-blue-500">{stats.male}</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Female</div>
            <div className="text-2xl font-bold text-pink-500">{stats.female}</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by name, BHT, PHN, phone, or NIC..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {/* The Table */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
          {filteredPatients.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              {searchTerm
                ? "No patients found matching your search."
                : "No patients found. "}
              {!searchTerm && (
                <Link to="/register" className="text-blue-600 hover:underline">
                  Add a new patient
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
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
                  {filteredPatients.map((patient) => {
                    const status = getStatus(patient);
                    return (
                      <tr key={patient.id} className="hover:bg-gray-50 transition duration-150">
                        <td className="px-5 py-4 text-sm font-medium text-blue-600">
                          {patient.bht || `BHT-${patient.id}`}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-900">
                          <div className="flex flex-col">
                            <span className="font-semibold">{patient.patientName || "N/A"}</span>
                            <span className="text-gray-500 text-xs">{patient.phone || "N/A"}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700">
                          {patient.age || "N/A"} Y / {patient.gender || "N/A"}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700">
                          {formatDate(patient.dateOfSx)}
                        </td>
                        <td className="px-5 py-4 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold
                            ${status === "Post-Op" ? "bg-green-100 text-green-800" : ""}
                            ${status === "Pre-Op" ? "bg-yellow-100 text-yellow-800" : ""}
                            `}
                          >
                            {status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-center">
                          <button
                            onClick={() => handleViewDetails(patient.id)}
                            className="text-blue-600 hover:text-blue-900 font-medium border border-blue-200 px-3 py-1 rounded hover:bg-blue-50"
                          >
                            View Details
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

export default PatientDashboard;

