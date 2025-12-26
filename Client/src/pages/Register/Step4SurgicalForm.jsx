// src/components/RegisterSteps/Step4SurgicalForm.jsx
import React from "react";
import { useForm } from "react-hook-form";

const defaultValues = {
  bowelPreparation: "",
  givenOrNot: "No",
  oralAntibiotic: "No",

  dateOfSx: "",
  surgery: "",
  tumorLocation: "",
  anastomosisType: "",
  defunctioning: "",
  duration: "",
  bloodLoss: "",
  otherSurgicalDetails: "",

  imaLigation: "No",
  splenicFlexMobilization: "No",
  openLap: "",
};

const Field = ({ label, children, required = false, error }) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-medium mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    {children}
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export default function Step4SurgicalForm({
  onNext,
  onBack,
  initialValues = {},
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: { ...defaultValues, ...initialValues },
  });

  const dateOfSx = watch("dateOfSx");

  const onSubmit = (data) => onNext(data);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 border rounded-xl shadow-sm bg-white"
    >
      <h2 className="text-xl font-semibold mb-4">Surgical Details</h2>

      {/* ===== Profile Information Section ===== */}
      <h3 className="font-medium mb-3">Profile Information</h3>

      <Field label="Bowel Preparation">
        <input
          {...register("bowelPreparation")}
          className="w-full border rounded px-3 py-2"
        />
      </Field>

      {/* GIVEN / NOT GIVEN */}
      <div className="flex justify-between mb-4">
        <p className="text-sm font-medium">Glycol / Not Given</p>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input type="radio" value="Yes" {...register("givenOrNot")} />
            Yes
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" value="No" {...register("givenOrNot")} />
            No
          </label>
        </div>
      </div>

      {/* ORAL ANTIBIOTIC */}
      <div className="flex justify-between mb-8">
        <p className="text-sm font-medium">Oral Antibiotic</p>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input type="radio" value="Yes" {...register("oralAntibiotic")} />
            Yes
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" value="No" {...register("oralAntibiotic")} />
            No
          </label>
        </div>
      </div>

      {/* ===== SURGICAL DETAILS SECTION ===== */}
      <h3 className="font-medium mb-4">Surgical Details</h3>

      <div className="grid grid-cols-2 gap-6">
        <Field label="Date of Sx" required error={errors.dateOfSx?.message}>
          <input
            type="date"
            {...register("dateOfSx", {
              required: "Surgery date is required",
              validate: (value) => {
                if (value) {
                  const selectedDate = new Date(value);
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  if (selectedDate > today) {
                    return "Surgery date cannot be in the future";
                  }
                }
                return true;
              },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.dateOfSx ? "border-red-500" : ""
            }`}
          />
        </Field>

        <Field label="Surgery" required error={errors.surgery?.message}>
          <input
            {...register("surgery", {
              required: dateOfSx ? "Surgery type is required when date is provided" : false,
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.surgery ? "border-red-500" : ""
            }`}
            placeholder="Type of surgery"
          />
        </Field>

        <Field label="Tumor Location" error={errors.tumorLocation?.message}>
          <input
            {...register("tumorLocation")}
            className={`w-full border rounded px-3 py-2 ${
              errors.tumorLocation ? "border-red-500" : ""
            }`}
            placeholder="Tumor location"
          />
        </Field>

        <Field label="Anastomosis Type" error={errors.anastomosisType?.message}>
          <input
            {...register("anastomosisType")}
            className={`w-full border rounded px-3 py-2 ${
              errors.anastomosisType ? "border-red-500" : ""
            }`}
            placeholder="Anastomosis type"
          />
        </Field>

        <Field label="Defunctioning" error={errors.defunctioning?.message}>
          <input
            {...register("defunctioning")}
            className={`w-full border rounded px-3 py-2 ${
              errors.defunctioning ? "border-red-500" : ""
            }`}
            placeholder="Defunctioning details"
          />
        </Field>

        <Field label="Duration (minutes)" error={errors.surgeryDuration?.message}>
          <input
            type="number"
            {...register("surgeryDuration", {
              min: { value: 0, message: "Duration must be positive" },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.surgeryDuration ? "border-red-500" : ""
            }`}
            placeholder="Minutes"
          />
        </Field>

        <Field label="Blood Loss" error={errors.bloodLoss?.message}>
          <input
            {...register("bloodLoss")}
            className={`w-full border rounded px-3 py-2 ${
              errors.bloodLoss ? "border-red-500" : ""
            }`}
            placeholder="e.g., 200ml"
          />
        </Field>

        <Field label="Other Surgical Details" error={errors.otherSurgicalDetails?.message}>
          <input
            {...register("otherSurgicalDetails")}
            className={`w-full border rounded px-3 py-2 ${
              errors.otherSurgicalDetails ? "border-red-500" : ""
            }`}
            placeholder="Additional details"
          />
        </Field>
      </div>

      {/* IMA LIGATION */}
      <div className="flex justify-between items-center my-6">
        <p className="text-sm font-medium">IMA Ligation</p>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input type="radio" value="Yes" {...register("imaLigation")} />
            Yes
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" value="No" {...register("imaLigation")} />
            No
          </label>
        </div>
      </div>

      {/* Splenic Flex Mobilization */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm font-medium">Splenic Flex Mobilization</p>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="Yes"
              {...register("splenicFlexMobilization")}
            />
            Yes
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="No"
              {...register("splenicFlexMobilization")}
            />
            No
          </label>
        </div>
      </div>

      {/* OPEN / LAP */}
      <Field label="Open / Lap" error={errors.openLap?.message}>
        <select
          {...register("openLap")}
          className={`w-full border rounded px-3 py-2 ${
            errors.openLap ? "border-red-500" : ""
          }`}
        >
          <option value="">Select...</option>
          <option value="Open">Open</option>
          <option value="Laparoscopic">Laparoscopic</option>
          <option value="Robotic">Robotic</option>
        </select>
      </Field>

      {/* BUTTONS */}
      <div className="flex justify-end gap-3 mt-10">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2 rounded border border-gray-400"
        >
          Back
        </button>

        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded"
        >
          Next
        </button>
      </div>
    </form>
  );
}
