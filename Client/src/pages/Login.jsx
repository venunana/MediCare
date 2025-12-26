import React, { useState } from "react";
import useAuth from "../hooks/useAth";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      setLoading(true);
      setError("");
      const result = await login(email, password);
      setLoading(false);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message || "Login failed");
      }
    } catch (error) {
      setLoading(false);
      console.error("Login failed:", error);
      setError(error.message || "Login failed");
    }
  };

  return (
    <div className="bg-[#F7FAFC] dark:bg-[#F7FAFC] font-['Roboto'] flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <div className="text-center">
          <div className="flex justify-center mx-auto mb-4 h-12 w-12 items-center rounded-full bg-[#00BCD4]/10">
            <svg
              className="h-6 w-6 text-[#00BCD4]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Sign in to access the Surgery Department portal.
          </p>
        </div>

        <form className="mt-8 space-y-6" method="POST" onSubmit={handleSubmit}>
          <input name="remember" type="hidden" value="true" />
          <div className="shadow-sm space-y-2">
            <div className="rounded-md">
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Email address"
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white rounded-t-md focus:outline-none focus:ring-[#00BCD4] focus:border-[#00BCD4] focus:z-10 sm:text-sm"
              />
            </div>
            <div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Password"
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 bg-white rounded-b-md focus:outline-none focus:ring-[#00BCD4] focus:border-[#00BCD4] focus:z-10 sm:text-sm"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#00BCD4] focus:ring-[#00BCD4] border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 block text-sm text-gray-900 dark:text-gray-300"
              >
                Remember me
              </label>
            </div>
            <div className="text-sm">
              <a
                href="#"
                className="font-medium text-[#00BCD4] hover:text-[#26C6DA]"
              >
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors duration-300"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </div>
          {error && (
            <div className="text-red-600 text-sm text-center">{error}</div>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
