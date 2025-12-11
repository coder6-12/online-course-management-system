import { useState, useEffect } from "react";
import axios from "axios";
import "./InstructorDashboard.css";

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

const InstructorDashboard = ({ loginToken }) => {
  const [courses, setCourses] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    preview: "",
  })

  useEffect(() => {
    if (loginToken) {
      fetchCourses();
    } else {
      setError("No authentication token found");
      setLoading(false);
    }
  }, [loginToken])

  const fetchCourses = async () => {
    setLoading(true)
    try {
      const option = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${loginToken}`,
        },
        url: `http://localhost:6090/api/course/get-courses`,
      }
      const response = await axios(option);
      const data = parseData(response.data);
      const courseList = data?.courses || data?.result || [];
      const instructorCourses = courseList.filter((course) => course.createdBy === localStorage.getItem("instructorId"));
      setCourses(Array.isArray(instructorCourses) ? instructorCourses : []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const option = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${loginToken}`,
        },
        url: `http://localhost:6090/api/course/register-course`,
        data: formData,
      }
      await axios(option);
      alert("Course created successfully!");
      setFormData({ title: "", description: "", price: "", preview: "" });
      setShowCreateForm(false);
      fetchCourses();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        const option = {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${loginToken}`,
          },
          url: `http://localhost:6090/api/course/delete/${courseId}`,
        }
        await axios(option);
        alert("Course deleted successfully!");
        fetchCourses();
      } catch (err) {
        setError(getErrorMessage(err));
      }
    }
  }

  const handleEditCourse = (course) => {
    setEditingCourse(course._id);
    setFormData({
      title: course.title,
      description: course.description,
      price: course.price,
      preview: course.preview,
    })
    setShowCreateForm(true);
  }

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    try {
      const option = {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${loginToken}`,
        },
        url: `http://localhost:6090/api/course/update/${editingCourse}`,
        data: formData,
      }
      await axios(option);
      console.log(option , "course");
      alert("Course updated successfully!");
      setFormData({ title: "", description: "", price: "", preview: "" });
      setEditingCourse(null);
      setShowCreateForm(false);
      fetchCourses();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  if (loading)
    return (
      <main className="dashboard">
        <p>Loading...</p>
      </main>
    )

  return (
    <main className="dashboard">
      <h1>Instructor Dashboard</h1>

      {error && <div className="error-message">{error}</div>}

      <button
        className="create-course-btn"
        onClick={() => {
          setEditingCourse(null)
          setFormData({ title: "", description: "", price: "", preview: "" })
          setShowCreateForm(!showCreateForm)
        }}
      >
        {showCreateForm ? "Cancel" : "Create New Course"}
      </button>

      {showCreateForm && (
        <form onSubmit={editingCourse ? handleUpdateCourse : handleCreateCourse} className="course-form">
          <div className="form-group">
            <label>Course Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleInputChange} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleInputChange} rows="4" required />
          </div>
          <div className="form-group">
            <label>Price</label>
            <input type="number" name="price" value={formData.price} onChange={handleInputChange} required />
          </div>
          <div className="form-group">
            <label>Preview Image URL</label>
            <input type="text" name="preview" value={formData.preview} onChange={handleInputChange} />
          </div>
          <button type="submit" className="submit-btn">
            {editingCourse ? "Update Course" : "Create Course"}
          </button>
        </form>
      )}

      <div className="courses-section">
        <h2>My Courses</h2>
        {courses.length > 0 ? (
          <div className="courses-grid">
            {courses.map((course) => (
              <div key={course._id} className="course-card">
                {course.preview && (
                  <img src={course.preview || "/placeholder.svg"} alt={course.title} className="course-image" />
                )}
                <div className="course-content">
                  <h3>{course.title}</h3>
                  <p className="description">{course.description?.substring(0, 80)}...</p>
                  <span className="price">₹{course.price}</span>
                  <div className="course-actions">
                    <button onClick={() => handleEditCourse(course)} className="edit-btn">
                      Edit
                    </button>
                    <button onClick={() => handleDeleteCourse(course._id)} className="delete-btn">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No courses created yet</p>
        )}
      </div>
    </main>
  )
}

export default InstructorDashboard;