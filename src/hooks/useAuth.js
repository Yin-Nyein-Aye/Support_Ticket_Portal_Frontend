import { useState } from "react";
import api from "../service/api";

export function useAuth() {
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const clearMessages = () => {
    setErrors({});
    setSuccess("");
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const login = async ({ email, password }) => {
    const newErrors = {};

    if (!validateEmail(email)) newErrors.loginEmail = "Please enter a valid email address.";
    if (!password || password.length < 4) newErrors.loginPassword = "Password looks incorrect.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await api.post("/login", { email, password });
      
      // 1. Log the full response so you can see the structure in the Console
      console.log("Server Response:", res.data);

      // 2. Robust data extraction
      // Check if it's in res.data.data (Resource Collection) or just res.data
      const responseBody = res.data.data ?? res.data;
      
      // Check if user is nested inside the body
      const user = responseBody.user ?? responseBody;
      const token = responseBody.access_token;

      if (!user || !user.id) {
        console.error("Login failed: User object not found in:", responseBody);
        throw new Error("User data is missing from response");
      }

      // 3. Save to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setSuccess("Login successful — redirecting...");
      
      setTimeout(() => { 
        if (Number(user.role_id) == 1) {
          window.location.href = "/agent-dashboard";
        } else {
          window.location.href = "/client-dashboard";
        }
      }, 1000);

  } catch (err) {
    console.error("Login Error:", err);
    setErrors({ loginPassword: err.response?.data?.message || "Login failed" });
  }
  };

  const register = async ({ firstName, middleName, lastName, email, password, orgSelected }) => {
    const newErrors = {};

    if (!firstName.trim()) newErrors.firstName = "First name required.";
    if (!validateEmail(email)) newErrors.email = "Please enter a valid email.";
    if (password.length < 8) newErrors.password = "Minimum 8 characters.";
    if (!orgSelected) newErrors.organisation_id = "Please select an organization.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await api.post("/register", {
        first_name: firstName,
        middle_name: middleName || null,
        last_name: lastName || null,
        email,
        password,
        organisation_id: orgSelected?.id,
      });

      setSuccess("Account created — redirecting...");
      localStorage.setItem("verify_email", email.trim().toLowerCase());
      setTimeout(() => { window.location.href = "/verify-email"; }, 1000);
    } catch (err) {
      const serverErrors = err.response?.data?.errors;
      if (serverErrors && typeof serverErrors === "object") {
        const mapped = {};
        if (serverErrors.first_name) mapped.firstName = serverErrors.first_name[0];
        if (serverErrors.last_name) mapped.lastName = serverErrors.last_name[0];
        if (serverErrors.middle_name) mapped.middleName = serverErrors.middle_name[0];
        if (serverErrors.email) mapped.email = serverErrors.email[0];
        if (serverErrors.password) mapped.password = serverErrors.password[0];
        if (serverErrors.organisation_id) mapped.organisation_id = serverErrors.organisation_id[0];
        setErrors(mapped);
      } else {
        setErrors({ email: err.response?.data?.message || "Registration failed. Please try again." });
      }
    }
  };

  return { errors, success, setErrors, setSuccess, clearMessages, login, register };
}