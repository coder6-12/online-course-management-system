import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./InstructorProfile.css";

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

const InstructorProfile = ({ loginToken, setLoginToken }) => {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const instructorId = localStorage.getItem("instructorId")
      const option = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
        },
        url: `http://localhost:6090/api/instructors/getprofile/${instructorId}`,
      }
      const response = await axios(option);
      const data = parseData(response.data);
      setProfile(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const option = {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
        },
        url: `http://localhost:6090/api/instructors/Profile/${profile._id}`,
        data: profile,
      }
      await axios(option);
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 2000);
      setIsEditing(false);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  if (loading)
    return (
      <main className="profile-container">
        <p>Loading profile...</p>
      </main>
    )

  return (
    <main className="profile-container">
      <div className="profile-box">
        <h1>Instructor Profile</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {!isEditing ? (
          <div className="profile-view">
            {profile && (
              <>
                <div className="profile-field">
                  <label>Full Name:</label>
                  <p>{profile.fullName}</p>
                </div>
                <div className="profile-field">
                  <label>Email:</label>
                  <p>{profile.email}</p>
                </div>
                <div className="profile-field">
                  <label>Bio:</label>
                  <p>{profile.bio || "No bio added"}</p>
                </div>
                <div className="profile-field">
                  <label>Specialization:</label>
                  <p>{profile.specialization || "Not specified"}</p>
                </div>
                <div className="profile-field">
                  <label>Profile Picture:</label>
                  {profile.profilePicture && (
                    <img
                      src={profile.profilePicture || "NA"}
                      alt="Profile"
                      style={{ width: "100px", borderRadius: "8px" }}
                    />
                  )}
                </div>
                <button onClick={() => setIsEditing(true)} className="edit-button">
                  Edit Profile
                </button>
              </>
            )}
          </div>
        ) : (
          <form onSubmit={handleUpdateProfile} className="profile-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="fullName" value={profile?.fullName || ""} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={profile?.email || ""} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea name="bio" value={profile?.bio || ""} onChange={handleInputChange} rows="4" />
            </div>
            <div className="form-group">
              <label>Specialization</label>
              <input
                type="text"
                name="specialization"
                value={profile?.specialization || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <input type="number" name="experience" value={profile?.experience || ""} onChange={handleInputChange} />
            </div>
            <div className="button-group">
              <button type="submit" className="save-button">
                Save Changes
              </button>
              <button type="button" onClick={() => setIsEditing(false)} className="cancel-button">
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  )
}

export default InstructorProfile;