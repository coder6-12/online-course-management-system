import { useState, useEffect } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "./App.css"
import Navbar from "./Components/Navbar/Navbar"
import Home from "./Pages/Home/Home"
import Login from "./Pages/Login/Login"
import Register from "./Pages/Register/Register"
import UserDashboard from "./Pages/User/UserDashboard"
import InstructorDashboard from "./Pages/Instructor/InstructorDashboard"
import AdminDashboard from "./Pages/Admin/AdminDashboard"
import CourseDetail from "./Pages/CourseDetail/CourseDetail"
import UserProfile from "./Pages/UserProfile/UserProfile"
import InstructorProfile from "./Pages/InstructorProfile/InstructorProfile"
import AllCourses from "./Pages/Courses/AllCourses"

function App() {
  const [loginToken, setLoginToken] = useState(() => {
    return localStorage.getItem("loginToken") || null
  })
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem("userRole") || null
  })

  useEffect(() => {
    if (loginToken) {
      localStorage.setItem("loginToken", loginToken)
    } else {
      localStorage.removeItem("loginToken")
    }
  }, [loginToken])

  useEffect(() => {
    if (userRole) {
      localStorage.setItem("userRole", userRole)
    } else {
      localStorage.removeItem("userRole")
    }
  }, [userRole])

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar 
        loginToken={loginToken} 
        userRole={userRole} 
        setLoginToken={setLoginToken} 
        setUserRole={setUserRole} 
        />
        <Routes>
          <Route 
          path="/" 
          element={<Home />} />
          <Route 
          path="/login" 
          element={<Login 
          setLoginToken={setLoginToken} 
          setUserRole={setUserRole} />} 
          />
          <Route 
          path="/register" 
          element={<Register />} 
          />
          <Route 
          path="/courses" 
          element={<AllCourses 
          loginToken={loginToken} />} 
          />
          <Route 
          path="/course/:id" 
          element={<CourseDetail 
          loginToken={loginToken} />} 
          />
          {loginToken && userRole === "user" && (
            <>
              <Route 
              path="/user-dashboard" 
              element={<UserDashboard 
              loginToken={loginToken} />} 
              />
              <Route
                path="/user-profile"
                element={<UserProfile 
                loginToken={loginToken} 
                setLoginToken={setLoginToken} />}
              />
            </>
          )}
          {loginToken && userRole === "instructor" && (
            <>
              <Route 
              path="/instructor-dashboard" 
              element={<InstructorDashboard 
              loginToken={loginToken} />} 
              />
              <Route
                path="/instructor-profile"
                element={<InstructorProfile 
                loginToken={loginToken} setLoginToken={setLoginToken} />}
              />
            </>
          )}
          {loginToken && userRole === "admin" && (
            <Route 
            path="/admin-dashboard" 
            element={<AdminDashboard 
            loginToken={loginToken} />} 
            />
          )}
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App;