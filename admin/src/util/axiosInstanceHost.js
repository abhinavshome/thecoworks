// axiosInstance.js
import axios from "axios";

const axiosInstanceHost = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

// Automatically attach token from localStorage before every request
axiosInstanceHost.interceptors.request.use(
  (config) => {
    const tokenhost = localStorage.getItem("tokenhost");
    if (tokenhost) {
      config.headers.tokenhost = `${tokenhost}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstanceHost;
