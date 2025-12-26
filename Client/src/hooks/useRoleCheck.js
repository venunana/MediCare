import { useState, useEffect } from "react";
import useAuth from "./useAth";
import useAxiosSecure from "./useAxiosSecure";

const useRoleCheck = (allowedRoles = []) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [hasAccess, setHasAccess] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isRoleCheckLoading, setIsRoleCheckLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const checkRole = async () => {
      if (allowedRoles.length === 0) {
        setHasAccess(true);
        setIsRoleCheckLoading(false);
        return;
      }

      if (!user) {
        setHasAccess(false);
        setIsRoleCheckLoading(false);
        return;
      }

      try {
        setIsRoleCheckLoading(true);
        setIsError(false);
        // Get user info which includes role
        const res = await axiosSecure.get("/api/user/me");
        const role = res.data?.user?.role || "Patient";
        setUserRole(role);
        setHasAccess(allowedRoles.includes(role));
      } catch (err) {
        console.error("Error checking role:", err);
        setIsError(true);
        setHasAccess(false);
      } finally {
        setIsRoleCheckLoading(false);
      }
    };

    checkRole();
  }, [user, allowedRoles, axiosSecure]);

  return [hasAccess, userRole, isRoleCheckLoading, isError, () => {}]; // Empty refetch function for compatibility
};

export default useRoleCheck;
