import axios from "axios";
import PropTypes from "prop-types";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  //Login
  const login = async (email, password) => {
    try {
      const { data } = await axios.post(
        `${baseURL}/api/user/login`,
        {
          email,
          password,
        },
        { withCredentials: true }
      );
      if (data.success) {
        console.log(data);
        setUser(data.user);
        return { success: true, message: data.message, user: data.user };
      } else {
        return { success: false, message: data.message };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  //google login
  // const googleLogin = async (response) => {
  //   const { credential } = response;

  //   if (!credential) {
  //     console.error("Google login failed: Missing credential.");
  //     return {
  //       success: false,
  //       message: "Google login failed: Missing credential.",
  //     };
  //   }

  //   try {
  //     const { data } = await axios.post(`${baseURL}/user/google-login`, {
  //       token: credential, // Send credential as token
  //     });

  //     if (data.success) {
  //       console.log(data);
  //       localStorage.setItem("access-token", data.token);
  //       setUser(data.user);
  //       return data;
  //     } else {
  //       console.error("Google login failed:", data.message);
  //       return data;
  //     }
  //   } catch (error) {
  //     console.error(
  //       "Error during Google login:",
  //       error.response?.data || error.message
  //     );
  //     return { success: false, message: "Google login failed." };
  //   }
  // };

  //signup
  const signup = async (name, email, password, role) => {
    try {
      const { data } = await axios.post(`${baseURL}/api/user/signup`, {
        name,
        email,
        password,
        role,
      });
      // backend sets cookie and returns user
      if (data.success) {
        setUser(data.user);
        return { success: true, message: data.message, user: data.user };
      } else {
        return { success: false, message: data.message };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Signup Failed",
      };
    }
  };

  //logout
  const logout = async () => {
    try {
      await axios.post(
        `${baseURL}/api/user/logout`,
        {},
        { withCredentials: true }
      );
      // clear any client-side state
      setUser(null);
      return { success: true };
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Fetch user on component mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(`${baseURL}/api/user/me`, {
          withCredentials: true, // 👈 ensures cookies are sent
        });

        if (data.success) {
          setUser(data.user);
        } else {
          logout();
        }
      } catch (error) {
        console.error("Error fetching user:", error.message);
        // no need to remove localStorage token anymore
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const authInfo = {
    user,
    login,
    signup,
    logout,
    loading,
    //googleLogin,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {loading ? <div>Loading...</div> : children} {/* Added loading check */}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthProvider;
