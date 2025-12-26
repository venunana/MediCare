import axios from 'axios';

const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
const axiosPublic = axios.create({
    baseURL: baseURL,
    withCredentials: true, // Send cookies for public routes too (login/signup)
});

const useAxiosPublic = () => {
  return axiosPublic;
}

export default useAxiosPublic;