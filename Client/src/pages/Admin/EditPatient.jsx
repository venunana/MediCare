import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Step1ProfileForm from "../Register/Step1ProfileForm";
import Step2MedicalForm from "../Register/Step2MedicalForm";
import Step3InvestigationForm from "../Register/Step3InvestigationForm";
import Step4SurgicalForm from "../Register/Step4SurgicalForm";
import Step5PostopInvestigationForm from "../Register/Step5PostopInvestigationForm";
import Step6PathologicalForm from "../Register/Step6PathologicalForm";

const EditPatient = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPatientData();
  }, [id]);

  const fetchPatientData = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axiosSecure.get(`/api/patient/${id}`);
      if (response.data.success) {
        setFormData(response.data.patient);
      } else {
        setError("Failed to fetch patient data");
      }
    } catch (err) {
      console.error("Error fetching patient:", err);
      setError(err.response?.data?.message || "Failed to fetch patient data");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    setStep((prev) => prev + 1);
  };

  const handleBack = () => setStep((prev) => prev - 1);

  const handleSave = async (finalData) => {
    try {
      setSaving(true);
      setError("");
      const updateData = { ...formData, ...finalData };
      
      const response = await axiosSecure.patch(`/api/patient/update/${id}`, updateData);

      setSaving(false);
      if (response.data.success) {
        navigate(`/patients/${id}`);
      } else {
        setError(response.data.message || "Update failed");
      }
    } catch (err) {
      setSaving(false);
      console.error("Error updating patient:", err);
      setError(err.response?.data?.message || "Server error. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading patient data...</div>
      </div>
    );
  }

  if (error && !formData.id) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>
          <Link to="/patients" className="text-blue-600 hover:underline">← Back to Patient List</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center">
      <div className="w-3/4 border-2 border-gray-300 rounded-lg p-6 shadow-lg my-10">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-2xl font-semibold">Edit Patient</h2>
          <Link
            to={`/patients/${id}`}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Cancel
          </Link>
        </div>

        {step === 1 && (
          <Step1ProfileForm
            onNext={handleNext}
            onCancel={() => navigate(`/patients/${id}`)}
            defaultValues={formData}
          />
        )}

        {step === 2 && (
          <Step2MedicalForm
            onNext={handleNext}
            onBack={handleBack}
            initialValues={formData}
          />
        )}

        {step === 3 && (
          <Step3InvestigationForm
            onNext={handleNext}
            onBack={handleBack}
            initialValues={formData}
          />
        )}

        {step === 4 && (
          <Step4SurgicalForm
            onNext={handleNext}
            onBack={handleBack}
            initialValues={formData}
          />
        )}

        {step === 5 && (
          <Step5PostopInvestigationForm
            onNext={handleNext}
            onBack={handleBack}
            initialValues={formData}
          />
        )}

        {step === 6 && (
          <>
            <Step6PathologicalForm
              initialValues={formData}
              onBack={handleBack}
              onSubmitFinal={handleSave}
            />
            {saving && (
              <div className="text-center text-sm text-gray-700 mt-3">Saving changes...</div>
            )}
            {error && (
              <div className="text-center text-sm text-red-600 mt-3">{error}</div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default EditPatient;

