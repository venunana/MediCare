import React from "react";
import { useForm } from "react-hook-form";

const defaultValues = {
  emvi: "No",
  crm: "No",
  lateralNodes: "No",

  cea: "",
  crp: "",
  hb: "",
  albumin: "",

  neoadjuvantCrt: "",
  neoadjuvantCt: "",
  startDate: "",
  completionDate: "",
  restaging: "",
};

const Field = ({ label, register, name, type, required = false, error, placeholder }) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-medium mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <input
      {...register(name)}
      type={type ? type : "text"}
      step={type === "number" ? "0.1" : null}
      placeholder={placeholder}
      className={`w-full border rounded px-3 py-2 ${
        error ? "border-red-500" : ""
      }`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const TwoColumnGrid = ({ children }) => (
  <div className="grid grid-cols-2 gap-4">{children}</div>
);

export default function Step3InvestigationForm({
  initialValues = {},
  onNext,
  onBack,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialValues },
  });

  const onSubmit = (data) => onNext(data);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 border rounded-xl shadow-sm bg-white"
    >
      <h2 className="text-xl font-semibold mb-4">Investigations</h2>

      {/* ===== RADIO SECTION ===== */}
      <div className="space-y-6">
        {/* EMVI */}
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium">
            EMVI (extramural venous invasion)
          </p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" value="Yes" {...register("emvi")} />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="No" {...register("emvi")} />
              No
            </label>
          </div>
        </div>

        {/* CRM INVOLVED */}
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium">
            CRM involved (circumferential resection margin)
          </p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" value="Yes" {...register("crm")} />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="No" {...register("crm")} />
              No
            </label>
          </div>
        </div>

        {/* LATERAL PELVIC NODES */}
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium">Lateral pelvic nodes</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" value="Yes" {...register("lateralNodes")} />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="No" {...register("lateralNodes")} />
              No
            </label>
          </div>
        </div>
      </div>

      {/* ===== PREOP INVESTIGATIONS ===== */}
      <h3 className="font-semibold mt-10 mb-3">Preop Investigations</h3>

      <TwoColumnGrid>
        <Field
          label="CEA"
          type="number"
          register={register}
          name="cea"
          error={errors.cea?.message}
          placeholder="ng/mL"
        />
        <Field
          label="CRP"
          type="number"
          register={register}
          name="crp"
          error={errors.crp?.message}
          placeholder="mg/L"
        />
        <Field
          label="Hb"
          type="number"
          register={register}
          name="hb"
          error={errors.hb?.message}
          placeholder="g/dL"
        />
        <Field
          label="Albumin"
          type="number"
          register={register}
          name="albumin"
          error={errors.albumin?.message}
          placeholder="g/L"
        />
      </TwoColumnGrid>

      {/* ===== NEOADJUVANT SECTION ===== */}
      <h3 className="font-semibold mt-10 mb-3">Neoadjuvant Rx</h3>

      <TwoColumnGrid>
        <Field
          label="Neoadjuvant CRT"
          register={register}
          name="neoadjuvantCrt"
          error={errors.neoadjuvantCrt?.message}
          placeholder="Chemoradiotherapy details"
        />
        <Field
          label="Neoadjuvant CT"
          register={register}
          name="neoadjuvantCt"
          error={errors.neoadjuvantCt?.message}
          placeholder="Chemotherapy details"
        />
        <Field
          label="Starting Date"
          register={register}
          name="startDate"
          type="date"
          error={errors.startDate?.message}
        />
        <Field
          label="Completion Date"
          register={register}
          name="completionDate"
          type="date"
          error={errors.completionDate?.message}
        />
      </TwoColumnGrid>

      {/* FULL-WIDTH FIELD */}
      <div className="mt-4">
        <Field
          label="Restaging MRI / CT / Flex sigmoidoscopy"
          register={register}
          name="restaging"
          error={errors.restaging?.message}
          placeholder="Restaging results"
        />
      </div>

      {/* ===== BUTTONS ===== */}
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
}
