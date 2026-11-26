import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

console.log("LIVE API URL:", BASE_URL);

const AxiosInstance = axios.create({
  baseURL: BASE_URL,
});

AxiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default AxiosInstance;
