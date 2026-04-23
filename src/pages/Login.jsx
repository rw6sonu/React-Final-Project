import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email.trim()) {
      setError("Email is required ❗");
      return;
    }

    // simple email format check
    if (!email.includes("@")) {
      setError("Enter a valid email ❗");
      return;
    }

    setError(""); // clear error
    localStorage.setItem("user", email);
    navigate("/");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <input
          type="email"
          className="form-control mb-2"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* 🔴 Error Message */}
        {error && (
          <p className="text-danger small">{error}</p>
        )}

        <button className="btn btn-dark w-100 mt-2" onClick={handleLogin}>
          Login
        </button>
      </div>

    </div>
  );
};

export default Login;