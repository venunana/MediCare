import {
  create_export_approval,
  findExportApprovalByID,
  get_all_export_approvals,
  get_export_approvals_by_user,
  get_pending_doctor_approvals,
  get_pending_admin_approvals,
  update_doctor_approval,
  update_admin_approval,
  update_export_approval_status,
  update_export_data,
} from "../models/ExportApprovalModel.js";
import { generateExport } from "../utils/exportGenerator.js";
import { requireDoctor, requireAdmin, requireDoctorOrAdmin } from "../middleware/roleCheck.js";

// Direct export for Doctor/Admin (no approval needed)
export const directExport = async (req, res) => {
  try {
    const { filters, selected_fields, format } = req.body;
    const userRole = req.user.role;

    // Only Doctor and Admin can use direct export
    if (userRole !== "Doctor" && userRole !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Doctor or Admin role required.",
      });
    }

    // Validation
    if (!format || !["CSV", "JSON"].includes(format.toUpperCase())) {
      return res.status(400).json({
        success: false,
        message: "Format must be CSV or JSON",
      });
    }

    if (!selected_fields || !Array.isArray(selected_fields) || selected_fields.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field must be selected",
      });
    }

    // Generate export immediately (anonymization is always applied)
    const exportResult = await generateExport(
      filters || {},
      selected_fields,
      format.toUpperCase()
    );

    // Check if export data is empty
    if (!exportResult || !exportResult.data) {
      return res.status(400).json({
        success: false,
        message: "No data available to export",
      });
    }

    // Set response headers for download
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    const filename = `patients_export_${timestamp}.${exportResult.extension}`;

    res.setHeader("Content-Type", exportResult.mimeType);
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);

    res.send(exportResult.data);
  } catch (error) {
    console.error("Error generating direct export:", error);
    console.error("Error stack:", error.stack);
    
    // Return JSON error (will be handled by frontend blob error handler)
    res.status(500).json({
      success: false,
      message: error.message || "Server error while generating export",
    });
  }
};

// Submit export request (for non-Doctor/Admin users - requires approval)
export const submitExportRequest = async (req, res) => {
  try {
    const { filters, selected_fields, format } = req.body;
    const requested_by = req.user.id;
    const userRole = req.user.role;

    // Doctor and Admin should use direct export endpoint
    if (userRole === "Doctor" || userRole === "Admin") {
      return res.status(400).json({
        success: false,
        message: "Doctor and Admin users should use direct export. Please use the export button.",
      });
    }

    // Validation
    if (!format || !["CSV", "JSON"].includes(format.toUpperCase())) {
      return res.status(400).json({
        success: false,
        message: "Format must be CSV or JSON",
      });
    }

    if (!selected_fields || !Array.isArray(selected_fields) || selected_fields.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field must be selected",
      });
    }

    // Anonymization is always true
    const approvalData = {
      requested_by,
      filters: filters || {},
      selected_fields,
      anonymize: true, // Always anonymized
      format: format.toUpperCase(),
    };

    const approval = await create_export_approval(approvalData);

    res.status(201).json({
      success: true,
      message: "Export request submitted successfully. Awaiting approval.",
      approval,
    });
  } catch (error) {
    console.error("Error submitting export request:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get all export requests (Admin/Doctor only)
export const getAllExportRequests = async (req, res) => {
  try {
    const requests = await get_all_export_approvals();
    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    console.error("Error fetching export requests:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get current user's export requests
export const getMyExportRequests = async (req, res) => {
  try {
    const userId = req.user.id;
    const requests = await get_export_approvals_by_user(userId);
    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    console.error("Error fetching user export requests:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get pending approvals for doctor
export const getPendingDoctorApprovals = async (req, res) => {
  try {
    const requests = await get_pending_doctor_approvals();
    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    console.error("Error fetching pending doctor approvals:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get pending approvals for admin
export const getPendingAdminApprovals = async (req, res) => {
  try {
    const requests = await get_pending_admin_approvals();
    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    console.error("Error fetching pending admin approvals:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Doctor approves request
export const approveDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const doctorId = req.user.id;

    const approval = await findExportApprovalByID(id);
    if (!approval) {
      return res.status(404).json({
        success: false,
        message: "Export request not found",
      });
    }

    if (approval.doctor_approved) {
      return res.status(400).json({
        success: false,
        message: "Request already approved by doctor",
      });
    }

    if (approval.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Request is not in pending status",
      });
    }

    await update_doctor_approval(id, doctorId, true);

    // Check if admin also approved, then generate export
    const updatedApproval = await findExportApprovalByID(id);
    if (updatedApproval.admin_approved && updatedApproval.doctor_approved) {
      await generateAndStoreExport(updatedApproval);
    }

    res.status(200).json({
      success: true,
      message: "Doctor approval granted",
      approval: await findExportApprovalByID(id),
    });
  } catch (error) {
    console.error("Error approving doctor:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Admin approves request
export const approveAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const adminId = req.user.id;

    const approval = await findExportApprovalByID(id);
    if (!approval) {
      return res.status(404).json({
        success: false,
        message: "Export request not found",
      });
    }

    if (approval.admin_approved) {
      return res.status(400).json({
        success: false,
        message: "Request already approved by admin",
      });
    }

    if (approval.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Request is not in pending status",
      });
    }

    if (!approval.doctor_approved) {
      return res.status(400).json({
        success: false,
        message: "Doctor approval required before admin approval",
      });
    }

    await update_admin_approval(id, adminId, true);

    // Check if both approved, then generate export
    const updatedApproval = await findExportApprovalByID(id);
    if (updatedApproval.admin_approved && updatedApproval.doctor_approved) {
      await generateAndStoreExport(updatedApproval);
    }

    res.status(200).json({
      success: true,
      message: "Admin approval granted. Export generated.",
      approval: await findExportApprovalByID(id),
    });
  } catch (error) {
    console.error("Error approving admin:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Reject request
export const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason || reason.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Rejection reason is required",
      });
    }

    const approval = await findExportApprovalByID(id);
    if (!approval) {
      return res.status(404).json({
        success: false,
        message: "Export request not found",
      });
    }

    if (approval.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Request is not in pending status",
      });
    }

    await update_export_approval_status(id, "rejected", reason);

    res.status(200).json({
      success: true,
      message: "Request rejected",
      approval: await findExportApprovalByID(id),
    });
  } catch (error) {
    console.error("Error rejecting request:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Download approved export
export const downloadExport = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const approval = await findExportApprovalByID(id);
    if (!approval) {
      return res.status(404).json({
        success: false,
        message: "Export request not found",
      });
    }

    // Check if user has permission (requester, admin, or doctor)
    const isRequester = approval.requested_by === userId;
    
    // Get user role if not already set
    let userRole = req.user.role;
    if (!userRole) {
      const { findUserByID } = await import("../models/UserModel.js");
      const user = await findUserByID(userId);
      userRole = user?.role || "Patient";
    }

    if (!isRequester && userRole !== "Admin" && userRole !== "Doctor") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    if (approval.status !== "approved") {
      return res.status(400).json({
        success: false,
        message: "Export is not approved yet",
      });
    }

    if (!approval.export_data) {
      return res.status(404).json({
        success: false,
        message: "Export data not found",
      });
    }

    const exportData = typeof approval.export_data === "string"
      ? JSON.parse(approval.export_data)
      : approval.export_data;

    const timestamp = new Date(approval.created_at).toISOString().slice(0, 19).replace(/:/g, "-");
    const filename = `patients_${timestamp}.${approval.format.toLowerCase()}`;

    res.setHeader("Content-Type", approval.format === "CSV" ? "text/csv" : "application/json");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);

    res.send(exportData.data);
  } catch (error) {
    console.error("Error downloading export:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Helper function to generate and store export
const generateAndStoreExport = async (approval) => {
  try {
    const filters = typeof approval.filters === "string"
      ? JSON.parse(approval.filters)
      : approval.filters;
    const selectedFields = typeof approval.selected_fields === "string"
      ? JSON.parse(approval.selected_fields)
      : approval.selected_fields;

    // Anonymization is always applied
    const exportResult = await generateExport(
      filters,
      selectedFields,
      approval.format
    );

    await update_export_data(approval.id, exportResult);
    await update_export_approval_status(approval.id, "approved");
  } catch (error) {
    console.error("Error generating export:", error);
    throw error;
  }
};

