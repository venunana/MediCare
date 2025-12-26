import React from "react";
import { useForm } from "react-hook-form";

const defaultValues = {
  dm: false,
  dl: false,
  htn: false,
  duration: "",
  familyHx: "",
  dre: "",
  colonoscopyFinding: "",
  synchronousTumor: "",
  synchronousPolyp: "",
  histologyLgie: "",
  ctComments: "",
  ctT: "",
  ctN: "",
  ctM: "",
  ctMassLocation: "",
  mriPelvis: "",
  mriT: "",
  mriN: "",
};

const Field = ({ label, children, className = "", required = false, error }) => (
  <div className={`mb-4 ${className}`}>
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

const Step2MedicalForm = ({ initialValues = {}, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialValues },
  });

  const onSubmit = (data) => {
    onNext(data); // Goes to Step3
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 border rounded-xl shadow-sm bg-white"
    >
      <h2 className="text-xl font-semibold mb-6">Medical Information</h2>

      {/* COMORBIDITIES */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="font-medium mb-2">Comorbidities</p>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" {...register("dm")} /> DM
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" {...register("dl")} /> DL
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" {...register("htn")} /> HTN
            </label>
          </div>
        </div>

        <Field label="Duration" error={errors.duration?.message}>
          <input
            {...register("duration")}
            className={`w-full border rounded px-3 py-2 ${
              errors.duration ? "border-red-500" : ""
            }`}
            placeholder="e.g. 2 weeks"
          />
        </Field>

        <Field label="Family Hx" className="col-span-2" error={errors.familyHx?.message}>
          <input
            {...register("familyHx")}
            className={`w-full border rounded px-3 py-2 ${
              errors.familyHx ? "border-red-500" : ""
            }`}
            placeholder="Family history"
          />
        </Field>

        <Field label="DRE" className="col-span-2" error={errors.dre?.message}>
          <input
            {...register("dre")}
            className={`w-full border rounded px-3 py-2 ${
              errors.dre ? "border-red-500" : ""
            }`}
            placeholder="Digital rectal examination findings"
          />
        </Field>
      </div>

      {/* ENDOSCOPIC FINDINGS */}
      <h3 className="font-semibold mt-8 mb-3">Endoscopic Findings</h3>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Colonoscopy Finding" error={errors.colonoscopyFinding?.message}>
          <input
            {...register("colonoscopyFinding")}
            className={`w-full border rounded px-3 py-2 ${
              errors.colonoscopyFinding ? "border-red-500" : ""
            }`}
            placeholder="Colonoscopy findings"
          />
        </Field>
        <Field label="Synchronous Tumor" error={errors.synchronousTumor?.message}>
          <input
            {...register("synchronousTumor")}
            className={`w-full border rounded px-3 py-2 ${
              errors.synchronousTumor ? "border-red-500" : ""
            }`}
          />
        </Field>
        <Field label="Synchronous Polyp" error={errors.synchronousPolyp?.message}>
          <input
            {...register("synchronousPolyp")}
            className={`w-full border rounded px-3 py-2 ${
              errors.synchronousPolyp ? "border-red-500" : ""
            }`}
          />
        </Field>
        <Field label="Histology LGIE" error={errors.histologyLgie?.message}>
          <input
            {...register("histologyLgie")}
            className={`w-full border rounded px-3 py-2 ${
              errors.histologyLgie ? "border-red-500" : ""
            }`}
          />
        </Field>
      </div>

      {/* CT FINDINGS */}
      <h3 className="font-semibold mt-8 mb-3">CT Findings</h3>
      <div className="grid grid-cols-2 gap-4">
        <Field label="CT Comments" error={errors.ctComments?.message}>
          <input
            {...register("ctComments")}
            className={`w-full border rounded px-3 py-2 ${
              errors.ctComments ? "border-red-500" : ""
            }`}
            placeholder="CT scan comments"
          />
        </Field>

        <Field label="T (TNM Staging)" error={errors.ctT?.message}>
          <input
            {...register("ctT", {
              pattern: {
                value: /^[Tt][0-4][a-c]?$/,
                message: "Invalid TNM format (e.g., T1, T2a)",
              },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.ctT ? "border-red-500" : ""
            }`}
            placeholder="e.g., T1, T2a"
          />
        </Field>
        <Field label="N (TNM Staging)" error={errors.ctN?.message}>
          <input
            {...register("ctN", {
              pattern: {
                value: /^[Nn][0-3][a-c]?$/,
                message: "Invalid TNM format (e.g., N0, N1a)",
              },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.ctN ? "border-red-500" : ""
            }`}
            placeholder="e.g., N0, N1a"
          />
        </Field>
        <Field label="M (TNM Staging)" error={errors.ctM?.message}>
          <input
            {...register("ctM", {
              pattern: {
                value: /^[Mm][0-1][a-c]?$/,
                message: "Invalid TNM format (e.g., M0, M1a)",
              },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.ctM ? "border-red-500" : ""
            }`}
            placeholder="e.g., M0, M1a"
          />
        </Field>

        <Field label="Location of Mass" className="col-span-2" error={errors.ctMassLocation?.message}>
          <input
            {...register("ctMassLocation")}
            className={`w-full border rounded px-3 py-2 ${
              errors.ctMassLocation ? "border-red-500" : ""
            }`}
            placeholder="Location of mass"
          />
        </Field>
      </div>

      {/* MRI FINDINGS */}
      <h3 className="font-semibold mt-8 mb-3">MRI Findings</h3>
      <div className="grid grid-cols-2 gap-4">
        <Field label="MRI Pelvis" error={errors.mriPelvis?.message}>
          <input
            {...register("mriPelvis")}
            className={`w-full border rounded px-3 py-2 ${
              errors.mriPelvis ? "border-red-500" : ""
            }`}
            placeholder="MRI pelvis findings"
          />
        </Field>
        <Field label="T (MRI TNM)" error={errors.mriT?.message}>
          <input
            {...register("mriT", {
              pattern: {
                value: /^[Tt][0-4][a-c]?$/,
                message: "Invalid TNM format",
              },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.mriT ? "border-red-500" : ""
            }`}
            placeholder="e.g., T1, T2a"
          />
        </Field>
        <Field label="N (MRI TNM)" error={errors.mriN?.message}>
          <input
            {...register("mriN", {
              pattern: {
                value: /^[Nn][0-3][a-c]?$/,
                message: "Invalid TNM format",
              },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.mriN ? "border-red-500" : ""
            }`}
            placeholder="e.g., N0, N1a"
          />
        </Field>
      </div>

      {/* BUTTONS (Back like Step3) */}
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
          Next
        </button>
      </div>
    </form>
  );
};

export default Step2MedicalForm;
