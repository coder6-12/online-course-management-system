import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CourseDetail.css";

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

const CourseDetail = ({ loginToken }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourseDetail()
  }, [id])

  const fetchCourseDetail = async () => {
    setLoading(true);
    setError("");
    try {
      const option = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
        },
        url: `http://localhost:6090/api/course/get-course/${id}`,
      }
      const response = await axios(option);
      const data = parseData(response.data.result);
      setCourse(data);
      if (data.lessons) {
        setLessons(Array.isArray(data.lessons) ? data.lessons : []);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  const handleEnroll = async () => {
    if (!loginToken) {
      navigate("/login")
      return
    }

    setEnrolling(true)
    try {
      const option = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
        },
        url: `http://localhost:6090/api/user/join-course/${id}`,
        data: {},
      }
      await axios(option);
      alert("Successfully enrolled in the course!");
      navigate("/user-dashboard");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setEnrolling(false);
    }
  }

  if (loading)
    return (
      <main className="course-detail-container">
        <p>Loading course details...</p>
      </main>
    )
  if (error)
    return (
      <main className="course-detail-container">
        <p className="error">{error}</p>
      </main>
    )
  if (!course)
    return (
      <main className="course-detail-container">
        <p>Course not found</p>
      </main>
    )

  return (
    <main className="course-detail-container">
      <div className="course-header">
        {course.preview && (
          <img src={course.preview || "/placeholder.svg"} alt={course.title} className="course-hero-image" />
        )}
        <div className="course-header-content">
          <h1>{course.title}</h1>
          <p className="instructor">Instructor: {course.createdBy}</p>
          <p className="description">{course.description}</p>
          <div className="course-meta">
            <span className="price">${course.price || "Free"}</span>
            <button onClick={handleEnroll} disabled={enrolling} className="enroll-button">
              {enrolling ? "Enrolling..." : "Enroll Now"}
            </button>
          </div>
        </div>
      </div>

      <div className="course-body">
        <section className="lessons-section">
          <h2>Lessons</h2>
          <div className="lessons-list">
            {lessons.length > 0 ? (
              lessons.map((lesson, index) => (
                <div key={lesson._id} className="lesson-item">
                  <span className="lesson-number">{index + 1}</span>
                  <div className="lesson-info">
                    <h3>{lesson.vname}</h3>
                    <p>{lesson.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No lessons available</p>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default CourseDetail;