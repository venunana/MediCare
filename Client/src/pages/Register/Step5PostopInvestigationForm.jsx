// src/components/RegisterSteps/Step5PostopInvestigationForm.jsx
import React from "react";
import { useForm } from "react-hook-form";

const defaultValues = {
  // Post-op investigations
  postopWCC: "",
  postopCRP: "",
  postopHb: "",
  postopAlbumin: "",
  postopCreatinine: "",

  // Tubes / Drains
  ngTubeRemoved: "No",
  ngTubeRemovalDate: "",
  urinaryCatheterRemoved: "No",
  urinaryCatheterRemovalDate: "",
  drainsRemoved: "No",
  drainsRemovalDate: "",

  // Feeding
  commencingFeeds: "",
  feedType: "Oral", // Oral / NG / TPN
  tpnStarted: "No",

  // Post-op events / complications
  anastomoticLeak: "No",
  reoperation: "No",
  woundInfection: "No",
  otherComplications: "",

  // Discharge / outcome
  dayOfDischarge: "",
  lengthOfStay: "",
  dischargeDestination: "", // Home / Rehab / Other
  notes: "",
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

export default function Step5PostopInvestigationForm({
  initialValues = {},
  onNext,
  onBack,
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialValues },
  });

  // watch some fields to optionally show date inputs
  const ngTubeRemoved = watch("ngTubeRemoved");
  const urinaryCatheterRemoved = watch("urinaryCatheterRemoved");
  const drainsRemoved = watch("drainsRemoved");
  //const tpnStarted = watch("tpnStarted");

  const onSubmit = (data) => {
    onNext(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 border rounded-xl shadow-sm bg-white"
    >
      <h2 className="text-xl font-semibold mb-4">Postop Investigations</h2>

      {/* Post-op bloods */}
      <div className="grid grid-cols-2 gap-6">
        <Field label="WCC (post-op)" error={errors.postopWCC?.message}>
          <input
            {...register("postopWCC")}
            className={`w-full border rounded px-3 py-2 ${
              errors.postopWCC ? "border-red-500" : ""
            }`}
            placeholder="e.g. 11.2 x10^9/L"
          />
        </Field>

        <Field label="CRP (post-op)" error={errors.postopCRP?.message}>
          <input
            {...register("postopCRP", {
              min: { value: 0, message: "CRP must be 0 or greater" },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.postopCRP ? "border-red-500" : ""
            }`}
            type="number"
            step={"0.1"}
            placeholder="mg/L"
          />
        </Field>

        <Field label="Hb (post-op)" error={errors.postopHb?.message}>
          <input
            {...register("postopHb", {
              min: { value: 0, message: "Hb must be 0 or greater" },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.postopHb ? "border-red-500" : ""
            }`}
            type="number"
            step={"0.1"}
            placeholder="g/dL"
          />
        </Field>

        <Field label="Albumin (post-op)" error={errors.postopAlbumin?.message}>
          <input
            {...register("postopAlbumin", {
              min: { value: 0, message: "Albumin must be 0 or greater" },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.postopAlbumin ? "border-red-500" : ""
            }`}
            type="number"
            step={"0.1"}
            placeholder="g/L"
          />
        </Field>

        <Field label="Creatinine (post-op)" error={errors.postopCreatinine?.message}>
          <input
            {...register("postopCreatinine", {
              min: { value: 0, message: "Creatinine must be 0 or greater" },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.postopCreatinine ? "border-red-500" : ""
            }`}
            type="number"
            step={"0.1"}
            placeholder="µmol/L"
          />
        </Field>
      </div>

      {/* Tubes / drains */}
      <h3 className="font-semibold mt-8 mb-3">Tubes / Drains</h3>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">NG Tube removed</div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Yes"
                  {...register("ngTubeRemoved")}
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" value="No" {...register("ngTubeRemoved")} />
                No
              </label>
            </div>
          </div>

          {ngTubeRemoved === "Yes" && (
            <Field
              label="NG tube removal date"
              required
              error={errors.ngTubeRemovalDate?.message}
            >
              <input
                type="date"
                {...register("ngTubeRemovalDate", {
                  required: ngTubeRemoved === "Yes" ? "Removal date is required" : false,
                })}
                className={`w-full border rounded px-3 py-2 ${
                  errors.ngTubeRemovalDate ? "border-red-500" : ""
                }`}
              />
            </Field>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">Urinary catheter removed</div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Yes"
                  {...register("urinaryCatheterRemoved")}
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="No"
                  {...register("urinaryCatheterRemoved")}
                />
                No
              </label>
            </div>
          </div>

          {urinaryCatheterRemoved === "Yes" && (
            <Field
              label="Urinary catheter removal date"
              required
              error={errors.urinaryCatheterRemovalDate?.message}
            >
              <input
                type="date"
                {...register("urinaryCatheterRemovalDate", {
                  required:
                    urinaryCatheterRemoved === "Yes"
                      ? "Removal date is required"
                      : false,
                })}
                className={`w-full border rounded px-3 py-2 ${
                  errors.urinaryCatheterRemovalDate ? "border-red-500" : ""
                }`}
              />
            </Field>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">Drains removed</div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Yes"
                  {...register("drainsRemoved")}
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" value="No" {...register("drainsRemoved")} />
                No
              </label>
            </div>
          </div>

          {drainsRemoved === "Yes" && (
            <Field
              label="Drain(s) removal date"
              required
              error={errors.drainsRemovalDate?.message}
            >
              <input
                type="date"
                {...register("drainsRemovalDate", {
                  required:
                    drainsRemoved === "Yes" ? "Removal date is required" : false,
                })}
                className={`w-full border rounded px-3 py-2 ${
                  errors.drainsRemovalDate ? "border-red-500" : ""
                }`}
              />
            </Field>
          )}
        </div>
      </div>

      {/* Feeding */}
      <h3 className="font-semibold mt-8 mb-3">Feeding</h3>

      <div className="grid grid-cols-2 gap-6">
        <Field label="Commencing feeds (date)">
          <input
            type="date"
            {...register("commencingFeeds")}
            className="w-full border rounded px-3 py-2"
          />
        </Field>

        <Field label="Feed type">
          <select
            {...register("feedType")}
            className="w-full border rounded px-3 py-2"
          >
            <option>Oral</option>
            <option>NG</option>
            <option>TPN</option>
          </select>
        </Field>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">TPN started</div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" value="Yes" {...register("tpnStarted")} />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" value="No" {...register("tpnStarted")} />
                No
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Complications / outcomes */}
      <h3 className="font-semibold mt-8 mb-3">
        Post-op Events / Complications
      </h3>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">Anastomotic leak</div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Yes"
                  {...register("anastomoticLeak")}
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="No"
                  {...register("anastomoticLeak")}
                />
                No
              </label>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">Reoperation</div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" value="Yes" {...register("reoperation")} />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" value="No" {...register("reoperation")} />
                No
              </label>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">Wound infection</div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Yes"
                  {...register("woundInfection")}
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="No"
                  {...register("woundInfection")}
                />
                No
              </label>
            </div>
          </div>
        </div>

        <Field label="Other complications (free text)">
          <input
            {...register("otherComplications")}
            className="w-full border rounded px-3 py-2"
            placeholder="Describe other events"
          />
        </Field>
      </div>

      {/* Discharge / notes */}
      <h3 className="font-semibold mt-8 mb-3">Discharge & Outcome</h3>

      <div className="grid grid-cols-2 gap-6">
        <Field label="Discharge date">
          <input
            type="date"
            {...register("dayOfDischarge")}
            className="w-full border rounded px-3 py-2"
          />
        </Field>

        <Field label="Length of stay (days)" error={errors.lengthOfStay?.message}>
          <input
            {...register("lengthOfStay", {
              min: { value: 0, message: "Length of stay must be 0 or greater" },
            })}
            className={`w-full border rounded px-3 py-2 ${
              errors.lengthOfStay ? "border-red-500" : ""
            }`}
            type="number"
            placeholder="e.g. 7"
          />
        </Field>

        <Field label="Discharge destination">
          <select
            {...register("dischargeDestination")}
            className="w-full border rounded px-3 py-2"
          >
            <option>Home</option>
            <option>Rehab</option>
            <option>Other</option>
          </select>
        </Field>

        <Field label="Notes">
          <textarea
            {...register("notes")}
            rows={3}
            className="w-full border rounded px-3 py-2"
            placeholder="Any additional notes"
          />
        </Field>
      </div>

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
          Next
        </button>
      </div>
    </form>
  );
}
