import api from "../service/api";

// export const fetchOrganizations = () =>
//   api.get("/organisations").then((res) => res.data.data || res.data);

export const fetchOrganizations = async () => {
  const res = await api.get("/organisations");
  console.log("Fetched organizations from server:", res.data.data);
  return res.data.data;
};

export const fetchOrganizationById = (id) =>
  api.get(`/organisations/${id}`).then((res) => res.data.data || res.data);

export const createOrganization = (org) =>
  api.post("/organisations", org).then((res) => res.data.data || res.data);

export const updateOrganization = (id, updates) =>
  api.put(`/organisations/${id}`, updates).then((res) => res.data.data || res.data);

export const deleteOrganization = (id) =>
  api.delete(`/organisations/${id}`).then(() => id);