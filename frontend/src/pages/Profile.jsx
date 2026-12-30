import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import "./Profile.css";

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState(() => ({
    name: user?.name || "Shivani Kumari",
    email: user?.email || "shivani@example.com",
    phone: user?.phone || "+91 9876543210",
    businessName: "Bexford Business Hub",
    role: user?.role || "Business Admin",
    address: user?.address || "Patna, Bihar, India",
    gender: "Female",
    joinedDate: "January 2026",
    bio: "Managing business operations, customers and daily activities."
  }));

  const [formData, setFormData] = useState(profile);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      alert("Please fill all password fields.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }

    alert("Password form validated. Connect your backend to change it.");

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="profile-page">

      {/* Page Header */}
      <div className="profile-header">
        <div>
          <p className="profile-breadcrumb">Dashboard / Profile</p>
          <h1>My Profile</h1>
          <p className="profile-subtitle">
            Manage your personal information and account settings.
          </p>
        </div>

        {!isEditing && (
          <button
            className="profile-edit-btn"
            onClick={() => {
              setFormData(profile);
              setIsEditing(true);
            }}
          >
            ✏️ Edit Profile
          </button>
        )}
      </div>

      {/* Profile Overview */}
      <div className="profile-overview">

        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {initials}
          </div>

          <div className="profile-user-info">
            <h2>{profile.name}</h2>
            <p>{profile.role}</p>
            <span className="profile-active-badge">
              ● Active Account
            </span>
          </div>
        </div>

        <div className="profile-overview-details">
          <div>
            <span>Business</span>
            <strong>{profile.businessName}</strong>
          </div>

          <div>
            <span>Member Since</span>
            <strong>{profile.joinedDate}</strong>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="profile-content-grid">

        {/* Personal Information */}
        <div className="profile-card">
          <div className="profile-card-header">
            <div>
              <h3>Personal Information</h3>
              <p>Your personal and contact details</p>
            </div>
            <span className="profile-card-icon">👤</span>
          </div>

          <form onSubmit={handleSave}>
            <div className="profile-form-grid">

              <div className="profile-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  disabled={!isEditing}
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>
              </div>

              <div className="profile-field">
                <label>Business Name</label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field">
                <label>Role</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  disabled
                />
              </div>

              <div className="profile-field full-width">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="profile-field full-width">
                <label>About Me</label>
                <textarea
                  name="bio"
                  rows="4"
                  value={formData.bio}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

            </div>

            {isEditing && (
              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                >
                  Save Changes
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Account Information */}
        <div className="profile-card account-card">
          <div className="profile-card-header">
            <div>
              <h3>Account Information</h3>
              <p>Your account details</p>
            </div>
            <span className="profile-card-icon">🔐</span>
          </div>

          <div className="account-info-list">
            <div className="account-info-item">
              <span>Account Status</span>
              <strong className="account-status">Active</strong>
            </div>

            <div className="account-info-item">
              <span>Account Type</span>
              <strong>Administrator</strong>
            </div>

            <div className="account-info-item">
              <span>Email</span>
              <strong>{profile.email}</strong>
            </div>

            <div className="account-info-item">
              <span>Joined Date</span>
              <strong>{profile.joinedDate}</strong>
            </div>

            <div className="account-info-item">
              <span>Business</span>
              <strong>{profile.businessName}</strong>
            </div>
          </div>

          <div className="profile-security-note">
            <span>🛡️</span>
            <div>
              <strong>Account Security</strong>
              <p>
                Keep your account information updated and use a strong password.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Change Password */}
      <div className="profile-card password-card">
        <div className="profile-card-header">
          <div>
            <h3>Change Password</h3>
            <p>Update your account password</p>
          </div>
          <span className="profile-card-icon">🔑</span>
        </div>

        <form onSubmit={handlePasswordSubmit}>
          <div className="profile-form-grid">

            <div className="profile-field">
              <label>Current Password</label>
              <input
                type="password"
                name="currentPassword"
                placeholder="Enter current password"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <div className="profile-field">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                placeholder="Enter new password"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                required
                minLength="8"
              />
            </div>

            <div className="profile-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm new password"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                required
                minLength="8"
              />
            </div>

          </div>

          <button type="submit" className="profile-save-btn password-submit">
            Update Password
          </button>
        </form>
      </div>

    </div>
  );
};

export default Profile;
