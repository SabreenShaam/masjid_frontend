import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { saveTokens, saveUsername } from '../../lib/auth'

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/token/", { username, password });
  
      console.log("LOGIN RESPONSE", res.data);  // DEBUG
  
      // unified saving
      saveTokens({ access: res.data.access, refresh: res.data.refresh });
      saveUsername(username);
  
      navigate("/admin"); // your app uses '/admin' as dashboard route
    } catch (err) {
      console.error(err);
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form onSubmit={handleLogin} className="p-6 bg-white shadow rounded">
        <h2 className="text-xl font-bold mb-4">Admin Login</h2>

        {error && <p className="text-red-500">{error}</p>}

        <input
          type="text"
          placeholder="Username"
          className="block mb-2 p-2 border w-64"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="block mb-4 p-2 border w-64"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}

