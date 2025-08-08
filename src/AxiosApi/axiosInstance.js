import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://zaker-it-solutions-backend.onrender.com",
  // baseURL: "http://localhost:3000",

  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  optionSuccessStatus: 200,
});
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
