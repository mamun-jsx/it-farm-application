import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../AxiosApi/axiosInstance";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // POST admin login credentials to your backend
      const response = await axiosInstance.post("/auth/login", {
        email,
        password,
      });

      // Save the JWT token in localStorage
      localStorage.setItem("adminToken", response.data.token);

      // Redirect to admin dashboard route after successful login
      navigate("/dashboard/admin/client-email");
    } catch (error) {
      // Show error alert if login fails
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-green-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-green-700 text-center mb-6">
          Login
        </h2>

        <label className="block text-sm font-semibold text-green-700 mb-1">
          Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full px-4 py-2 border rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <label className="block text-sm font-semibold text-green-700 mb-1">
          Password
        </label>
        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="hover:cursor-pointer absolute right-3 top-2 text-sm text-green-600 font-medium focus:outline-none"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button
          type="submit"
          className="hover:cursor-pointer w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
