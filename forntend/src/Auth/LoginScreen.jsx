import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "./Firebase/config"; // Ensure correct path to Firebase config
import { signInWithEmailAndPassword } from "firebase/auth";

const LoginScreen = () => {
  const route = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      return setError("Both email and password are required.");
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setLoading(false);
      route("/");
    } catch (error) {
      setLoading(false);
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-3xl font-semibold text-white text-center mb-6">
          Welcome Back
        </h2>
        <p className="text-gray-400 text-center mb-6">Sign in to continue</p>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Email Input */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/20 text-white rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-300"
              placeholder="Enter your email"
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/20 text-white rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-300"
              placeholder="Enter your password"
            />
          </div>

          {/* Forgot Password & Submit Button */}
          <div className="flex justify-between items-center text-sm text-gray-400">
            <a href="#" className="hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-white text-black font-semibold py-2 rounded-lg hover:bg-gray-300 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="w-full h-px bg-gray-600"></div>
          <p className="text-gray-400 mx-2 text-sm">OR</p>
          <div className="w-full h-px bg-gray-600"></div>
        </div>

        {/* Social Login */}
        <button className="w-full bg-gray-900 text-white py-2 rounded-lg flex items-center justify-center hover:bg-gray-700 transition duration-300">
          <span>Sign in with Google</span>
        </button>

        {/* Signup Link */}
        <p className="text-gray-400 text-sm text-center mt-4">
          Don't have an account?{" "}
          <button
            onClick={() => route("/signup")}
            className="text-white hover:underline"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
