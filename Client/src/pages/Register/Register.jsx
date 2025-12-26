import React, { useState } from "react";
import Step1ProfileForm from "./Step1ProfileForm";
import Step2MedicalForm from "./Step2MedicalForm";
import Step3InvestigationForm from "./Step3InvestigationForm";
import Step4SurgicalForm from "./Step4SurgicalForm";
import Step5PostopInvestigationForm from "./Step5PostopInvestigationForm";
import Step6PathologicalForm from "./Step6PathologicalForm";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({}); // Store data from all steps
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const axiosSecure = useAxiosSecure();

  // When user clicks NEXT
  const handleNext = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    setStep((prev) => prev + 1);
  };

  // When user clicks BACK
  const handleBack = () => setStep((prev) => prev - 1);

  const handleCancel = () => navigate("/");

  return (
    <div className="flex justify-center items-center">
      {/* Sidebar */}

      {/* Form Content */}
      <div className="w-3/4 border-2 border-gray-300 rounded-lg p-6 shadow-lg my-10">
        {step === 1 && (
          <Step1ProfileForm
            onNext={handleNext}
            onCancel={handleCancel}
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
            onNext={(data) => {
              handleNext(data);
              console.log("Final Form Data:", { ...formData, ...data });
              // You can submit the data to backend here
            }}
            onBack={handleBack}
            initialValues={formData}
          />
        )}
        {step === 4 && (
          <Step4SurgicalForm
            onNext={(data) => {
              handleNext(data);
              console.log("Collected Data:", { ...formData, ...data });
            }}
            onBack={handleBack}
            initialValues={formData}
          />
        )}
        {step === 5 && (
          <Step5PostopInvestigationForm
            onNext={(data) => {
              handleNext(data);
              console.log("Collected Data:", { ...formData, ...data });
              // optionally submit combined data to backend here
            }}
            onBack={handleBack}
            initialValues={formData}
          />
        )}

        {step === 6 && (
          <>
            <Step6PathologicalForm
              initialValues={formData}
              onBack={handleBack}
              onSubmitFinal={async (data) => {
                const finalData = { ...formData, ...data };
                try {
                  setLoading(true);
                  setError("");
                  const response = await axiosSecure.post("/api/patient/create", finalData);

                  setLoading(false);
                  if (response.data.success) {
                    navigate("/patients");
                  } else {
                    setError(response.data.message || "Submission failed");
                  }
                } catch (err) {
                  setLoading(false);
                  console.error("Error submitting form:", err);
                  setError(err.response?.data?.message || "Server error. Please try again.");
                }
              }}
            />
            {loading && (
              <div className="text-center text-sm text-gray-700 mt-3">Submitting...</div>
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

export default Register;
