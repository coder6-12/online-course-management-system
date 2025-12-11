import { useState, useEffect } from "react";
import axios from "axios";
import "./UserDashboard.css";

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

const UserDashboard = ({ loginToken }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loginToken) {
      fetchData()
    } else {
      setError("No authentication token found")
      setLoading(false)
    }
  }, [loginToken])

  return (
    <main className="dashboard user-dashboard">
      <h1>User Dashboard</h1>
      {error && <div className="error-message">{error}</div>}
     
    </main>
  )
}

export default UserDashboard;