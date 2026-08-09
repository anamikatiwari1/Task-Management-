import axios from "axios";
import { getToken, clearSession } from "../utils/auth";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// attach the logged-in user's token to every request automatically
API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// if the token has expired or is invalid, drop the session so the UI
// can redirect back to the login page
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
    }
    return Promise.reject(error);
  }
);

// USER APIs
export const registerUser = (data) => API.post("/users/register", data);
export const loginUser = (data) => API.post("/users/login", data);
export const fetchCurrentUser = () => API.get("/users/me");

// TASK APIs
export const addTask = (data) => API.post("/tasks/add", data);
export const getTasks = () => API.get("/tasks");
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
