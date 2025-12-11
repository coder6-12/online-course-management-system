import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./AllCourses.css";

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

const AllCourses = ({ loginToken }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(6);

  useEffect(() => {
    fetchCourses()
  }, [currentPage])

  const fetchCourses = async () => {
    setLoading(true)
    setError("")
    try {
      const option = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
        },
        url: `http://localhost:6090/api/course/get-courses?page=${currentPage}&pageSize=${pageSize}`,
      }
      const response = await axios(option);
      const data = parseData(response.data);
      const courseList = data?.courses || data?.result || [];
      setCourses(Array.isArray(courseList) ? courseList : []);
      console.log(" Courses loaded:", courseList);
    } catch (err) {
      console.log(" Error fetching courses:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return (
      <main className="courses-container">
        <p>Loading courses...</p>
      </main>
    )
  if (error)
    return (
      <main className="courses-container">
        <p className="error">{error}</p>
      </main>
    )

  return (
    <main className="courses-container">
      <h1>All Courses</h1>
      {courses.length === 0 ? (
        <p>No courses available</p>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <Link to={`/course/${course._id}`} key={course._id} className="course-card-link">
              <div className="course-card">
                {course.preview && (
                  <img src={course.preview || "/placeholder.svg"} alt={course.title} className="course-image" />
                )}
                <div className="course-content">
                  <h3>{course.title}</h3>
                  <p className="instructor">Instructor: {course.createdBy}</p>
                  <p className="description">{course.description?.substring(0, 100)}...</p>
                  <div className="course-footer">
                    <span className="price">₹{course.price || "Free"}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}

export default AllCourses;