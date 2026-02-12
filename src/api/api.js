import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

// Save token in localStorage
export const saveToken = (token) => localStorage.setItem("token", token);
export const getToken = () => localStorage.getItem("token");

// Auth APIs
export const loginUser = async (email, password) => {
  const res = await axios.post(`${BASE_URL}/auth/login`, { email, password }, {
    headers: { "Content-Type": "application/json" }
  });
  return res.data;
};

export const registerUser = async (name, email, password) => {
  const res = await axios.post(`${BASE_URL}/auth/register`, { name, email, password }, {
    headers: { "Content-Type": "application/json" }
  });
  return res.data;
};

// User APIs
export const getUserRequests = async () => {
  const token = getToken();
  const res = await axios.get(`${BASE_URL}/requests`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const createRequest = async (title, description) => {
  const token = getToken();
  const res = await axios.post(`${BASE_URL}/requests`, { title, description }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// Admin APIs
export const getAllRequests = async () => {
  const token = getToken();
  const res = await axios.get(`${BASE_URL}/admin/all`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const approveRequest = async (id) => {
  const token = getToken();
  const res = await axios.put(`${BASE_URL}/admin/${id}/approve`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const rejectRequest = async (id) => {
  const token = getToken();
  const res = await axios.put(`${BASE_URL}/admin/${id}/reject`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
