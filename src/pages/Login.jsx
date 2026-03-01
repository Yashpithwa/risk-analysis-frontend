import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });

      // 🔥 Safety check
      if (!res.data.token || !res.data.role) {
        setError("Invalid response from server");
        return;
      }

      login(res.data.token, res.data.role);

      // 🔥 Role based navigation
      if (res.data.role === "TRADER") {
        navigate("/trader");
      } else if (res.data.role === "RISK_MANAGER") {
        navigate("/risk");
      } else {
        navigate("/login");
      }

    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Risk Platform Login
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        <input
          className="w-full p-2 border mb-4"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="w-full p-2 border mb-4"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Login
        </button>

        <p
          className="text-sm mt-4 text-center text-blue-600 cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Don’t have an account? Sign Up
        </p>
      </form>
    </div>
  );
};

export default Login;