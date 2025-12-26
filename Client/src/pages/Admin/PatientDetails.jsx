import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPatientDetails();
  }, [id]);

  const fetchPatientDetails = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axiosSecure.get(`/api/patient/${id}`);
      if (response.data.success) {
        setPatient(response.data.patient);
      } else {
        setError("Failed to fetch patient details");
      }
    } catch (err) {
      console.error("Error fetching patient:", err);
      setError(err.response?.data?.message || "Failed to fetch patient details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading patient details...</div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error || "Patient not found"}</div>
          <Link to="/patients" className="text-blue-600 hover:underline">← Back to Patient List</Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-800">Patient Details</h2>
          <div className="flex gap-3">
            <Link
              to="/patients"
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              ← Back to List
            </Link>
            <button
              onClick={() => navigate(`/patients/${id}/edit`)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Edit Patient
            </button>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Personal Information</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Name:</span> {patient.patientName || "N/A"}</p>
                <p><span className="font-medium">Age:</span> {patient.age || "N/A"}</p>
                <p><span className="font-medium">Gender:</span> {patient.gender || "N/A"}</p>
                <p><span className="font-medium">NIC:</span> {patient.nic || "N/A"}</p>
                <p><span className="font-medium">Phone:</span> {patient.phone || "N/A"}</p>
                <p><span className="font-medium">Emergency Phone:</span> {patient.emergencyPhone || "N/A"}</p>
                <p><span className="font-medium">BHT:</span> {patient.bht || "N/A"}</p>
                <p><span className="font-medium">Clinic No:</span> {patient.clinicNo || "N/A"}</p>
                <p><span className="font-medium">PHN Number:</span> {patient.phnNumber || "N/A"}</p>
                <p><span className="font-medium">TP No:</span> {patient.tpNo || "N/A"}</p>
              </div>
            </div>

            {/* Clinical Features */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Clinical Features</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Bleeding:</span> {patient.bleeding || "N/A"}</p>
                <p><span className="font-medium">Altered Habits:</span> {patient.alteredHabits || "N/A"}</p>
                <p><span className="font-medium">Abdominal Pain:</span> {patient.abdominalPain || "N/A"}</p>
                <p><span className="font-medium">Obstruction:</span> {patient.obstruction || "N/A"}</p>
                <p><span className="font-medium">Anaemia:</span> {patient.anaemia || "N/A"}</p>
                <p><span className="font-medium">Loss of Appetite:</span> {patient.lossOfAppetite || "N/A"}</p>
                <p><span className="font-medium">Duration:</span> {patient.duration || "N/A"}</p>
                <p><span className="font-medium">DM:</span> {patient.dm ? "Yes" : "No"}</p>
                <p><span className="font-medium">DL:</span> {patient.dl ? "Yes" : "No"}</p>
                <p><span className="font-medium">HTN:</span> {patient.htn ? "Yes" : "No"}</p>
              </div>
            </div>

            {/* Surgical Details */}
            {patient.dateOfSx && (
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Surgical Details</h3>
                <div className="space-y-2">
                  <p><span className="font-medium">Surgery Date:</span> {formatDate(patient.dateOfSx)}</p>
                  <p><span className="font-medium">Surgery:</span> {patient.surgery || "N/A"}</p>
                  <p><span className="font-medium">Type:</span> {patient.openLap || "N/A"}</p>
                  <p><span className="font-medium">Tumor Location:</span> {patient.tumorLocation || "N/A"}</p>
                  <p><span className="font-medium">Surgery Duration:</span> {patient.surgeryDuration ? `${patient.surgeryDuration} mins` : "N/A"}</p>
                  <p><span className="font-medium">Blood Loss:</span> {patient.bloodLoss || "N/A"}</p>
                </div>
              </div>
            )}

            {/* Post-Op Details */}
            {(patient.postopHb || patient.postopAlbumin) && (
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Post-Operative Details</h3>
                <div className="space-y-2">
                  <p><span className="font-medium">Post-Op Hb:</span> {patient.postopHb || "N/A"}</p>
                  <p><span className="font-medium">Post-Op Albumin:</span> {patient.postopAlbumin || "N/A"}</p>
                  <p><span className="font-medium">Post-Op WCC:</span> {patient.postopWCC || "N/A"}</p>
                  <p><span className="font-medium">Post-Op CRP:</span> {patient.postopCRP || "N/A"}</p>
                  <p><span className="font-medium">Post-Op Creatinine:</span> {patient.postopCreatinine || "N/A"}</p>
                </div>
              </div>
            )}
          </div>

          {/* Additional Notes */}
          {patient.notes && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Notes</h3>
              <p className="text-gray-700">{patient.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;







