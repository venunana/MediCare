// src/components/RegisterSteps/Step6PathologicalForm.jsx

import React from "react";
import { useForm } from "react-hook-form";

const defaultValues = {
  // Block 1
  hb1: "",
  albumin1: "",
  crpD1_1: "",
  crpD2_1: "",
  crpD5_1: "",
  catheter1: "",

  // // Block 2
  // hb2: "",
  // albumin2: "",
  // crpD1_2: "",
  // crpD2_2: "",
  // crpD5_2: "",
  // catheter2: "",

  // // Block 3
  // hb3: "",
  // albumin3: "",
  // crpD1_3: "",
  // crpD2_3: "",
  // crpD5_3: "",
  // catheter3: "",

  // // Block 4
  // hb4: "",
  // albumin4: "",
  // crpD1_4: "",
  // crpD2_4: "",
  // crpD5_4: "",
  // catheter4: "",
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

export default function Step6PathologicalForm({
  onSubmitFinal,
  onBack,
  initialValues = {},
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialValues },
  });

  const onSubmit = (data) => {
    onSubmitFinal(data); // final submission to backend
  };

  // Render one block of fields
  const renderBlock = (num) => (
    <div className="grid grid-cols-2 gap-6 mb-6 border-b pb-6">
      <Field label="Hb" error={errors[`hb${num}`]?.message}>
        <input
          {...register(`hb${num}`, {
            min: { value: 0, message: "Hb must be 0 or greater" },
          })}
          type="number"
          step={"0.1"}
          className={`w-full border rounded px-3 py-2 ${
            errors[`hb${num}`] ? "border-red-500" : ""
          }`}
          placeholder="g/dL"
        />
      </Field>

      <Field label="Albumin" error={errors[`albumin${num}`]?.message}>
        <input
          type="number"
          step={"0.1"}
          {...register(`albumin${num}`, {
            min: { value: 0, message: "Albumin must be 0 or greater" },
          })}
          className={`w-full border rounded px-3 py-2 ${
            errors[`albumin${num}`] ? "border-red-500" : ""
          }`}
          placeholder="g/L"
        />
      </Field>

      <Field label="CRP D1" error={errors[`crpD1_${num}`]?.message}>
        <input
          type="number"
          step={"0.1"}
          {...register(`crpD1_${num}`, {
            min: { value: 0, message: "CRP must be 0 or greater" },
          })}
          className={`w-full border rounded px-3 py-2 ${
            errors[`crpD1_${num}`] ? "border-red-500" : ""
          }`}
          placeholder="mg/L"
        />
      </Field>

      <Field label="CRP D2" error={errors[`crpD2_${num}`]?.message}>
        <input
          type="number"
          step={"0.1"}
          {...register(`crpD2_${num}`, {
            min: { value: 0, message: "CRP must be 0 or greater" },
          })}
          className={`w-full border rounded px-3 py-2 ${
            errors[`crpD2_${num}`] ? "border-red-500" : ""
          }`}
          placeholder="mg/L"
        />
      </Field>

      <Field label="CRP D5" error={errors[`crpD5_${num}`]?.message}>
        <input
          type="number"
          step={"0.1"}
          {...register(`crpD5_${num}`, {
            min: { value: 0, message: "CRP must be 0 or greater" },
          })}
          className={`w-full border rounded px-3 py-2 ${
            errors[`crpD5_${num}`] ? "border-red-500" : ""
          }`}
          placeholder="mg/L"
        />
      </Field>

      <Field label="Catheter" error={errors[`catheter${num}`]?.message}>
        <input
          type="number"
          {...register(`catheter${num}`, {
            min: { value: 0, message: "Catheter must be 0 or greater" },
          })}
          className={`w-full border rounded px-3 py-2 ${
            errors[`catheter${num}`] ? "border-red-500" : ""
          }`}
          placeholder="Days"
        />
      </Field>
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 border rounded-xl shadow-sm bg-white"
    >
      <h2 className="text-xl font-semibold mb-6">Pathological Details</h2>

      {/* Render the four blocks */}
      {renderBlock(1)}
      {/* {renderBlock(2)}
      {renderBlock(3)}
      {renderBlock(4)} */}

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-8">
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
          Submit
        </button>
      </div>
    </form>
  );
}
