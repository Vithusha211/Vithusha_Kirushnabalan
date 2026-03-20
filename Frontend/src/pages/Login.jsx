import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import '../styles/Login.css';

const Login = ({ setUser }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!form.email || !form.password) return toast.error("All fields required");
    try {
      const res = await loginUser(form);
      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);
      toast.success("Login successful!");
      navigate("/home");
    } catch {
      toast.error("Login failed");
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    await handleSubmit();
  };

  return (
    <div className="auth-card login-container">
      <h2>Login</h2>
      <form onSubmit={handleFormSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <div className="button-row">
          <button type="submit">Login</button>
          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;