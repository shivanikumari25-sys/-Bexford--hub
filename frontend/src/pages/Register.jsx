
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api.js";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    gender: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match!");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!formData.terms) {
      setError("Please accept the Terms and Conditions.");
      return;
    }

    try {
      setLoading(true);

      await API.post("/auth/register", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
      });

      alert("Account created successfully! Please login.");
      navigate("/login", { replace: true });

    } catch (err) {
      console.error("Registration error:", err);
      if (!err.response && err.code === "ERR_NETWORK") {
        setError(
          "Server se connection nahi ho raha. Please backend start karo."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card signup-card">

        {/* HEADER */}
        <div className="auth-header">
          <div className="brand-icon"></div>

          <h1>Bexford Business Hub</h1>

          <p className="auth-subtitle">
            Create Your Account
          </p>

          <span>
            Join us and manage your business smarter.
          </span>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          <div className="form-section-title">
            <h3>Personal Information</h3>
            <p>Enter your basic details below.</p>
          </div>

          <div className="form-grid">

            {/* FULL NAME */}
            <div className="form-group">
              <label>Full Name <span>*</span></label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address <span>*</span></label>

              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number <span>*</span></label>

              <input
                type="tel"
                name="phone"
                placeholder="10 digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength={10}
                autoComplete="tel"
                required
              />
            </div>
            <div className="form-group">
              <label>Business Name <span>*</span></label>

              <input
                type="text"
                name="businessName"
                placeholder="Enter business name"
                value={formData.businessName}
                onChange={handleChange}
                required
              />
            </div>

            {/* GENDER */}
            <div className="form-group full-width">
              <label>Gender <span>*</span></label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select your gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">
                  Prefer not to say
                </option>
              </select>
            </div>

          </div>
          <div className="form-section-title password-section-title">
            <h3>Security Information</h3>
            <p>Create a strong password for your account.</p>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Password <span>*</span></label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>Confirm Password <span>*</span></label>

              <div className="password-field">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  minLength={8}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

          </div>
          <div className="auth-options terms-option">
            <label>
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                required
              />

              <span>
                I agree to the <Link to="/terms">Terms and Conditions</Link>
              </span>
            </label>
          </div>
          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>
        <div className="auth-footer">
          <p>
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Register;
