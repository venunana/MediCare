import express from "express";
import { tokenValidation } from "../utils/verifyToken.js";
import {
  submitExportRequest,
  directExport,
  getAllExportRequests,
  getMyExportRequests,
  getPendingDoctorApprovals,
  getPendingAdminApprovals,
  approveDoctor,
  approveAdmin,
  rejectRequest,
  downloadExport,
} from "../controllers/exportController.js";
import { requireDoctor, requireAdmin, requireDoctorOrAdmin } from "../middleware/roleCheck.js";

const router = express.Router();

// Direct export for Doctor/Admin (no approval needed, always anonymized)
router.post("/direct", tokenValidation, requireDoctorOrAdmin, directExport);

// Submit export request (for non-Doctor/Admin users - requires approval)
router.post("/request", tokenValidation, submitExportRequest);

// Get current user's export requests
router.get("/requests/my", tokenValidation, getMyExportRequests);

// Get all export requests (Admin/Doctor only)
router.get("/requests", tokenValidation, requireDoctorOrAdmin, getAllExportRequests);

// Get pending approvals for doctor
router.get("/requests/pending/doctor", tokenValidation, requireDoctor, getPendingDoctorApprovals);

// Get pending approvals for admin
router.get("/requests/pending/admin", tokenValidation, requireAdmin, getPendingAdminApprovals);

// Doctor approves request
router.patch("/requests/:id/approve-doctor", tokenValidation, requireDoctor, approveDoctor);

// Admin approves request
router.patch("/requests/:id/approve-admin", tokenValidation, requireAdmin, approveAdmin);

// Reject request (Doctor or Admin)
router.patch("/requests/:id/reject", tokenValidation, requireDoctorOrAdmin, rejectRequest);

// Download approved export
router.get("/requests/:id/download", tokenValidation, downloadExport);

export default router;

