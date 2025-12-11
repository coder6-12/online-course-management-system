import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ loginToken, userRole, setLoginToken, setUserRole }) => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    setLoginToken(null);
    setUserRole(null);
    navigate("/");
  }

  const getDashboardLink = () => {
    if (userRole === "admin") return "/admin-dashboard"
    if (userRole === "instructor") return "/instructor-dashboard"
    if (userRole === "user") return "/user-dashboard"
    return "/"
  }

  const getProfileLink = () => {
    if (userRole === "admin") return "/admin-dashboard"
    if (userRole === "instructor") return "/instructor-profile"
    if (userRole === "user") return "/user-profile"
    return "/"
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          OCMS
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/courses" className="nav-link">
            Courses
          </Link>

          {loginToken ? (
            <div className="dropdown">
              <button className="nav-link dropdown-toggle" onClick={() => setShowDropdown(!showDropdown)}>
                {userRole?.charAt(0).toUpperCase() + userRole?.slice(1)}
              </button>
              {showDropdown && (
                <div className="dropdown-menu">
                  <Link to={getDashboardLink()} className="dropdown-item">
                    Dashboard
                  </Link>
                  <Link to={getProfileLink()} className="dropdown-item">
                    Profile
                  </Link>
                  <button onClick={handleLogout} className="dropdown-item logout-btn">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar;