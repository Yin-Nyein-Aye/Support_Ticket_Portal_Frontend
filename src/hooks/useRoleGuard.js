import { useEffect } from "react";

/**
 * @param {number} allowedRole - 1 for Agent, 2 for Client
 */
const useRoleGuard = (allowedRole) => {
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");
    
    // Safety check for "undefined" string we fixed earlier
    const user = (userString && userString !== "undefined") ? JSON.parse(userString) : null;

    // 1. Check if logged in
    if (!token || !user) {
      window.location.href = "/";
      return;
    }

    // 2. Fix: Convert to Number to avoid String vs Number mismatch
    const userRoleId = Number(user.role_id);

    if (userRoleId !== allowedRole) {
      console.log("Guard: Role mismatch. User has:", userRoleId, "Page requires:", allowedRole);
      
      const target = userRoleId === 1 ? "/agent-dashboard" : "/client-dashboard";
      
      // Only redirect if we aren't already at the target to prevent loops
      if (window.location.pathname !== target) {
        window.location.href = target;
      }
    }
  }, [allowedRole]);
};

export default useRoleGuard;