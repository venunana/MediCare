import { findUserByID } from "../models/UserModel.js";

// Middleware to check if user has required role
export const requireRole = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
      }

      const user = await findUserByID(req.user.id);
      if (!user) {
        return res.status(401).json({ success: false, message: "User not found" });
      }

      const userRole = user.role || "Patient";
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Required role: ${allowedRoles.join(" or ")}`,
        });
      }

      req.user.role = userRole;
      next();
    } catch (error) {
      console.error("Role check error:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  };
};

// Specific role checkers
export const requireDoctor = requireRole(["Doctor"]);
export const requireAdmin = requireRole(["Admin"]);
export const requireDoctorOrAdmin = requireRole(["Doctor", "Admin"]);

