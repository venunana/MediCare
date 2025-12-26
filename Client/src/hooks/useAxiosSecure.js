import axios from "axios";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAth";

const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

const axiosSecure = axios.create({
  baseURL: baseURL,
  withCredentials: true, // Important: This sends cookies with requests
});

const useAxiosSecure = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  // Request interceptor - cookies are automatically sent with withCredentials: true
  axiosSecure.interceptors.request.use(
    function (config) {
      // No need to add Bearer token - backend uses cookies
      return config;
    },
    function (error) {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  axiosSecure.interceptors.response.use(
    function (response) {
      return response;
    },
    async (error) => {
      const status = error.response?.status;
      if (status === 401 || status === 403) {
        await logout();
        navigate("/login");
      }
      return Promise.reject(error);
    }
  );
  return axiosSecure;
};

export default useAxiosSecure;
