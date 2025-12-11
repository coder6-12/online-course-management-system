import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const parseData = (data) => {
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch (e) {
      return data;
    }
  }
  return data;
}

const getErrorMessage = (error) => {
  return error?.response?.data?.message || error?.response?.data?.error || error?.message || "An error occurred";
}

const Login = ({ setLoginToken, setUserRole }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const endpoint = role === "admin" ? "admin/login" : role === "instructor" ? "instructors/login" : role==="user" ? "user/login" : null ;
      const option = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        url: `http://localhost:6090/api/${endpoint}`,
        data: { email, password },
      }
      console.log(option , "option");
      const response = await axios(option);
      const data = parseData(response.data);

      console.log(response.data , "response");
      let token
      if (role === "admin") {
        token = data?.data?.token;
      } else if (role === "user") {
        token = data?.token;
        if (data?.user?._id) {
          localStorage.setItem("userId", data.user._id);
        }
      } else {
        token = data?.token;
        if (data?.instructor?._id) {
          localStorage.setItem("instructorId", data.instructor._id);
        }
      }
      if (!token) {
        throw new Error("Token not received from server")
      }
      setLoginToken(token);
      setUserRole(role);
      setSuccess("Login successful!");

      setTimeout(() => {
        if (role === "admin") navigate("/admin-dashboard")
        else if (role === "instructor") navigate("/instructor-dashboard")
        else navigate("/user-dashboard")
      }, 1000)
    } catch (err) {
      console.log(" Login error:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-container">
      <div className="login-box">
        <h1>Login to OCMS</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="user">User</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type="submit" disabled={loading} className="login-button">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="signup-link">
          Don't have an account? <a href="/register">Register here</a>
        </p>
      </div>
    </main>
  )
}

export default Login;