import api from "../service/api";

export const fetchUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

export const fetchUserById = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

export const createUser = async (user) => {
  const res = await api.post("/users", user);
  return res.data;
};

export const updateUser = async (id, updates) => {
  const res = await api.put(`/users/${id}`, updates);
  return res.data;
};

export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
  return id;
};

export const fetchAgents = async () => {
  const res = await api.get("/agents");
  return res.data;
};

export const assignAgent = async (id) => {
  const res = await api.put(`/users/${id}/assign-role`);
  return res.data;
};