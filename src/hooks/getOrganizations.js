import { useState, useEffect } from "react";
import api from "../service/api";

export function useOrganizations() {
  const [organizations, setOrganizations] = useState([]);
  const [orgSelected, setOrgSelected] = useState(null);

  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const res = await api.get("/organisations");
        const orgs = Array.isArray(res.data?.data) ? res.data.data : [];
        setOrganizations(orgs);
        if (orgs.length > 0) setOrgSelected(orgs[0]);
      } catch (err) {
        console.error("Failed to fetch organizations:", err);
        setOrganizations([]);
        setOrgSelected(null);
      }
    };

    fetchOrganizations();
  }, []);

  return { organizations, orgSelected, setOrgSelected };
}