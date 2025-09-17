import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error when typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username) {
      newErrors.username = "Username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Submit form
      console.log("Form is valid", formData);
      // Add actual registration logic here
    }
  };
  return (
    <div
      className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/natural-paper.png')",
      }}
    >
      <div className="bg-white p-10 rounded-xl shadow-[0_20px_50px_rgba(8,_112,_84,_0.1)] w-full max-w-md text-center border border-gray-100">
        <div className="mb-6">
          <img
            src="/src/assets/images/main_logo.png"
            alt="Pashu Pehchan Logo"
            className="max-w-[150px] mx-auto mb-3"
          />
          <div className="text-center">
            <span className="text-2xl font-bold text-[#3A6A3B]">पशु</span>
            <span className="text-xl text-amber-600 ml-1">Pehchan</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-[#3A6A3B] mb-2">
          Create Account
        </h2>
        <p className="text-gray-600 mb-8 text-sm">
          Please enter your details to sign up.
        </p>

        <form className="text-left" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="username"
              className="block font-medium mb-2 text-gray-700 text-sm"
            >
              Username
            </label>
            <div className="relative">
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                required
                className={`w-full p-3 border ${
                  errors.username ? "border-red-500" : "border-gray-300"
                } rounded-lg text-sm transition-all duration-300 ease-in-out hover:border-[#3A6A3B]/50 focus:outline-none focus:ring-2 focus:ring-[#3A6A3B]/30 focus:border-[#3A6A3B] bg-white shadow-sm`}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">{errors.username}</p>
              )}
            </div>
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block font-medium mb-2 text-gray-700 text-sm"
            >
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className={`w-full p-3 border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded-lg text-sm transition-all duration-300 ease-in-out hover:border-[#3A6A3B]/50 focus:outline-none focus:ring-2 focus:ring-[#3A6A3B]/30 focus:border-[#3A6A3B] bg-white shadow-sm`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block font-medium mb-2 text-gray-700 text-sm"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className={`w-full p-3 pr-10 border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } rounded-lg text-sm transition-all duration-300 ease-in-out hover:border-[#3A6A3B]/50 focus:outline-none focus:ring-2 focus:ring-[#3A6A3B]/30 focus:border-[#3A6A3B] bg-white shadow-sm`}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
              </button>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>
          </div>
          <button
            type="submit"
            className="w-full p-3.5 text-base bg-[#3A6A3B] text-white border-none rounded-lg cursor-pointer font-semibold transition-all duration-300 hover:bg-green-800 hover:shadow-lg hover:shadow-green-500/20 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Sign Up
          </button>
        </form>

        <div className="mt-6">
          <p className="text-gray-600 text-sm">
            Already have an account?{" "}
            <button
              type="button"
              className="text-[#3A6A3B] font-semibold hover:text-green-800 transition-colors hover:underline"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
