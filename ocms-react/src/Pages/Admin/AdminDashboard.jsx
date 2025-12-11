import { useState, useEffect } from "react";
import axios from "axios";
import "./AdminDashboard.css";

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
  return error?.response?.data?.message || error?.message || "An error occurred";
}

const AdminDashboard = ({ loginToken }) => {
  const [users, setUsers] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [courses, setCourses] = useState([]);
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loginToken) {
      fetchAllData();
    } else {
      setError("No authentication token found");
      setLoading(false);
    }
  }, [loginToken])

  const fetchAllData = async () => {
    setLoading(true);
    setError("");
    try {
      const usersOption = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${loginToken}`,
        },
        url: `http://localhost:6090/api/admin/users`,
      }
      const instructorsOption = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${loginToken}`,
        },
        url: `http://localhost:6090/api/admin/instructors`,
      }
      const coursesOption = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${loginToken}`,
        },
        url: `http://localhost:6090/api/admin/courses`,
      }

      const [usersRes, instructorsRes, coursesRes] = await Promise.all([
        axios(usersOption),
        axios(instructorsOption),
        axios(coursesOption),
      ])
      const usersData = parseData(usersRes.data.data || usersRes.data);
      const instructorsData = parseData(instructorsRes.data.data || instructorsRes.data);
      const coursesData = parseData(coursesRes.data.data || coursesRes.data.courses || coursesRes.data);
      setUsers(Array.isArray(usersData) ? usersData : []);
      setInstructors(Array.isArray(instructorsData) ? instructorsData : []);
      setCourses(Array.isArray(coursesData) ? coursesData : []);
      console.log(" Admin data loaded successfully");
    } catch (err) {
      console.log(" Error fetching admin data:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const option = {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${loginToken}`,
          },
          url: `http://localhost:6090/api/admin/users/${userId}`,
        }
        await axios(option);
        setUsers(users.filter((u) => u._id !== userId));
      } catch (err) {
        setError(getErrorMessage(err));
      }
    }
  }

  const handleAddUser = async (userId) => {
      try {
        const option = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${loginToken}`,
          },
          url: `http://localhost:6090/api/admin/addusers`,
        }
        await axios(option);
        setUsers(users.filter((u) => u._id !== userId));
      } catch (err) {
        setError(getErrorMessage(err));
      }
  }

  const handleDeleteInstructor = async (instructorId) => {
    if (window.confirm("Are you sure you want to delete this instructor?")) {
      try {
        const option = {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${loginToken}`,
          },
          url: `http://localhost:6090/api/admin/instructors/${instructorId}`,
        }
        await axios(option);
        setInstructors(instructors.filter((i) => i._id !== instructorId));
      } catch (err) {
        setError(getErrorMessage(err));
      }
    }
  }

  const handleAddInstructor = async (userId) => {
      try {
        const option = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${loginToken}`,
          },
          url: `http://localhost:6090/api/admin/addinstructors`,
        }
        await axios(option);
        setInstructors(instructors.filter((i) => i._id !== instructorId));
      } catch (err) {
        setError(getErrorMessage(err));
      }
  }

  if (loading)
    return (
      <main className="admin-dashboard">
        <p>Loading...</p>
      </main>
    )

  return (
    <main className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="tabs">
        <button className={`tab ${activeTab === "users" ? "active" : ""}`} onClick={() => setActiveTab("users")}>
          Users ({users.length})
        </button>
        <button
          className={`tab ${activeTab === "instructors" ? "active" : ""}`}
          onClick={() => setActiveTab("instructors")}
        >
          Instructors ({instructors.length})
        </button>
        <button className={`tab ${activeTab === "courses" ? "active" : ""}`} onClick={() => setActiveTab("courses")}>
          Courses ({courses.length})
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "users" && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>
                      <button onClick={() => handleDeleteUser(user._id)} className="delete-btn">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "instructors" && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {instructors.map((instructor) => (
                  <tr key={instructor._id}>
                    <td>{instructor.fullName}</td>
                    <td>{instructor.email}</td>
                    <td>
                      <button onClick={() => handleDeleteInstructor(instructor._id)} className="delete-btn">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "courses" && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Instructor</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course._id}>
                    <td>{course.title}</td>
                    <td>{course.createdBy}</td>
                    <td>₹{course.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}

export default AdminDashboard;