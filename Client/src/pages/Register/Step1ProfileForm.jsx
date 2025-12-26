// src/components/RegisterSteps/Step1ProfileForm.jsx

import React from "react";
import { useForm } from "react-hook-form";

const defaultValues = {
  patientName: "",
  age: "",
  gender: "Male",
  nic: "",
  emergencyPhone: "",
  phone: "",
  bht: "",
  clinicNo: "",
  phnNumber: "",
  tpNo: "",
  bleeding: "No",
  alteredHabits: "No",
  abdominalPain: "No",
  obstruction: "No",
  anaemia: "No",
  lossOfAppetite: "No",
};

const Field = ({ label, children, required = false, error }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium mb-1">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    {children}
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const Step1ProfileForm = ({
  defaultValues: initialValues = {},
  onNext,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialValues },
  });

  // 🔵 When NEXT button is clicked → send data to Register.jsx
  const onSubmit = (data) => {
    onNext(data); // This will open Step2MedicalForm
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-2xl font-semibold mb-6">Profile Information</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* LEFT SIDE */}
        <div>
          <Field
            label="Patient Name"
            required
            error={errors.patientName?.message}
          >
            <input
              {...register("patientName", {
                required: "Patient name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
              className={`w-full border rounded px-3 py-2 ${
                errors.patientName ? "border-red-500" : ""
              }`}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Age" required error={errors.age?.message}>
              <input
                type="number"
                {...register("age", {
                  required: "Age is required",
                  min: { value: 0, message: "Age must be 0 or greater" },
                  max: { value: 150, message: "Age must be less than 150" },
                })}
                className={`w-full border rounded px-3 py-2 ${
                  errors.age ? "border-red-500" : ""
                }`}
              />
            </Field>

            <Field label="Gender" required error={errors.gender?.message}>
              <select
                {...register("gender", { required: "Gender is required" })}
                className={`w-full border rounded px-3 py-2 ${
                  errors.gender ? "border-red-500" : ""
                }`}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </Field>
          </div>

          <Field label="NIC" error={errors.nic?.message}>
            <input
              {...register("nic", {
                pattern: {
                  value: /^[0-9]{9}[vVxX]|[0-9]{12}$/,
                  message: "Invalid NIC format",
                },
              })}
              className={`w-full border rounded px-3 py-2 ${
                errors.nic ? "border-red-500" : ""
              }`}
              placeholder="123456789V or 123456789012"
            />
          </Field>

          <Field label="Emergency Phone No" error={errors.emergencyPhone?.message}>
            <input
              type="tel"
              {...register("emergencyPhone", {
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Phone number must be 10 digits",
                },
              })}
              className={`w-full border rounded px-3 py-2 ${
                errors.emergencyPhone ? "border-red-500" : ""
              }`}
              placeholder="0771234567"
            />
          </Field>

          <Field label="Phone No" required error={errors.phone?.message}>
            <input
              type="tel"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Phone number must be 10 digits",
                },
              })}
              className={`w-full border rounded px-3 py-2 ${
                errors.phone ? "border-red-500" : ""
              }`}
              placeholder="0771234567"
            />
          </Field>

          <Field label="BHT" required error={errors.bht?.message}>
            <input
              type="number"
              {...register("bht", {
                required: "BHT is required",
                min: { value: 1, message: "BHT must be a positive number" },
              })}
              className={`w-full border rounded px-3 py-2 ${
                errors.bht ? "border-red-500" : ""
              }`}
            />
          </Field>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <Field label="Clinic No" error={errors.clinicNo?.message}>
            <input
              {...register("clinicNo")}
              className={`w-full border rounded px-3 py-2 ${
                errors.clinicNo ? "border-red-500" : ""
              }`}
            />
          </Field>

          <Field label="PHN Number" required error={errors.phnNumber?.message}>
            <input
              type="number"
              {...register("phnNumber", {
                required: "PHN Number is required",
                min: { value: 1, message: "PHN must be a positive number" },
              })}
              className={`w-full border rounded px-3 py-2 ${
                errors.phnNumber ? "border-red-500" : ""
              }`}
            />
          </Field>

          <Field label="TP No" error={errors.tpNo?.message}>
            <input
              type="tel"
              {...register("tpNo", {
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "TP number must be 10 digits",
                },
              })}
              className={`w-full border rounded px-3 py-2 ${
                errors.tpNo ? "border-red-500" : ""
              }`}
              placeholder="0771234567"
            />
          </Field>

          {/* Clinical Features */}
          <div className="mt-6 border rounded p-4">
            <h3 className="font-medium mb-3">
              Clinical Features / Presentation
            </h3>

            {[
              { name: "bleeding", label: "Bleeding" },
              { name: "alteredHabits", label: "Altered Habits" },
              { name: "abdominalPain", label: "Abdominal pain" },
              { name: "obstruction", label: "Obstruction" },
              { name: "anaemia", label: "Anaemia" },
              { name: "lossOfAppetite", label: "Loss of appetite" },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between mb-2"
              >
                <div className="text-sm">{item.label}</div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="Yes"
                      {...register(item.name, { required: "Please select an option" })}
                    />
                    <span className="text-sm">Yes</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" value="No" {...register(item.name)} />
                    <span className="text-sm">No</span>
                  </label>
                </div>
              </div>
            ))}
          {errors.bleeding || errors.alteredHabits || errors.abdominalPain ? (
            <p className="text-red-500 text-xs mt-1">
              Please answer all clinical features questions
            </p>
          ) : null}
          </div>
        </div>
      </div>

      {/* BUTTONS */}
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          className="px-4 py-2 border rounded"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-4 py-2 rounded bg-indigo-600 text-white"
        >
          Next
        </button>
      </div>
    </form>
  );
};

export default Step1ProfileForm;
