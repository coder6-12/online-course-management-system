import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <main className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to OCMS</h1>
          <p>Online Course Management System</p>
          <Link to="/courses" className="cta-button">
            Explore Courses
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose OCMS?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Expert Instructors</h3>
            <p>Learn from industry professionals with years of experience</p>
          </div>
          <div className="feature-card">
            <h3>Flexible Learning</h3>
            <p>Study at your own pace with lifetime access to course materials</p>
          </div>
          <div className="feature-card">
            <h3>Certification</h3>
            <p>Earn recognized certificates upon course completion</p>
          </div>
          <div className="feature-card">
            <h3>Community Support</h3>
            <p>Connect with other learners and get help from instructors</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home;