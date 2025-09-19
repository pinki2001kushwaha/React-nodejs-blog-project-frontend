import React, { useState } from "react";
import "../../styles/Login.css";
import useAuth from "../../hook/useAuth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";  

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const { login, loading } = useAuth();
  const navigate = useNavigate(); 

async function handleSubmit(e) {
  e.preventDefault();
  try {
  const res = await login({ email, password });
  toast.success(res.message);  
  navigate("/dashboard/blog");
} catch (err) {
  toast.error(err.message);    
}

}

  return (
    <div className="login-page">
      <div className="card">
        <div className="card-left">
          <div className="brand">MyApp</div>
          <h2>Welcome Back</h2>
          <p className="sub">Sign in to continue to your dashboard</p>

          <form className="form" onSubmit={handleSubmit}>
            <label className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="input-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

    

            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className="divider">OR</div>
          </form>

          <p className="signup">
            Don't have an account? <a href="#">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
}
