// App.jsx — Main React component with controlled form and validation
import { useState } from 'react';

// ─────────────────────────────────────────────
// VALIDATION HELPER FUNCTIONS
// Each function returns an error string or empty string if valid
// ─────────────────────────────────────────────

const validateFullName = (name) => {
  if (!name.trim()) return 'Full Name is required.';
  if (name.trim().length < 3) return 'Full Name must be at least 3 characters.';
  return '';
};

const validateEmail = (email) => {
  if (!email.trim()) return 'Email is required.';
  // Standard email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Please enter a valid email address.';
  return '';
};

const validatePassword = (password) => {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter.';
  if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter.';
  if (!/[0-9]/.test(password)) return 'Password must contain at least one number.';
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password))
    return 'Password must contain at least one special character.';
  return '';
};

const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
};

const validatePhone = (phone) => {
  if (!phone.trim()) return 'Phone number is required.';
  if (!/^\d{10}$/.test(phone)) return 'Phone number must be exactly 10 digits.';
  return '';
};

const validateGender = (gender) => {
  if (!gender) return 'Please select a gender.';
  return '';
};

// ─────────────────────────────────────────────
// INITIAL FORM STATE
// ─────────────────────────────────────────────
const initialFormData = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  gender: '',
  terms: false,
};

const initialErrors = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  gender: '',
};

// ─────────────────────────────────────────────
// MAIN APP COMPONENT
// ─────────────────────────────────────────────
function App() {
  // State for all form fields
  const [formData, setFormData] = useState(initialFormData);

  // State for validation error messages
  const [errors, setErrors] = useState(initialErrors);

  // State for password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // State to show success message after submission
  const [submitted, setSubmitted] = useState(false);

  // ─────────────────────────────────────────────
  // VALIDATE A SINGLE FIELD ON CHANGE (real-time)
  // ─────────────────────────────────────────────
  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':      return validateFullName(value);
      case 'email':         return validateEmail(value);
      case 'password':      return validatePassword(value);
      case 'confirmPassword': return validateConfirmPassword(formData.password, value);
      case 'phone':         return validatePhone(value);
      case 'gender':        return validateGender(value);
      default:              return '';
    }
  };

  // ─────────────────────────────────────────────
  // HANDLE INPUT CHANGE — Controlled Component Pattern
  // Updates formData state and validates the changed field
  // ─────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;

    // Update the form data state
    setFormData((prev) => ({ ...prev, [name]: newValue }));

    // Validate non-checkbox fields in real time
    if (type !== 'checkbox') {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }

    // If password changes, re-validate confirmPassword too
    if (name === 'password') {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(value, formData.confirmPassword),
      }));
    }
  };

  // ─────────────────────────────────────────────
  // CHECK IF FORM IS FULLY VALID
  // Used to enable/disable the Submit button
  // ─────────────────────────────────────────────
  const isFormValid = () => {
    return (
      !validateFullName(formData.fullName) &&
      !validateEmail(formData.email) &&
      !validatePassword(formData.password) &&
      !validateConfirmPassword(formData.password, formData.confirmPassword) &&
      !validatePhone(formData.phone) &&
      !validateGender(formData.gender) &&
      formData.terms === true
    );
  };

  // ─────────────────────────────────────────────
  // HANDLE FORM SUBMISSION
  // ─────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default browser form submission

    if (!isFormValid()) return; // Extra safety check

    console.log('Form Submitted:', formData); // Log data (no backend needed)
    setSubmitted(true);
  };

  // ─────────────────────────────────────────────
  // HANDLE RESET — Clear everything back to initial state
  // ─────────────────────────────────────────────
  const handleReset = () => {
    setFormData(initialFormData);
    setErrors(initialErrors);
    setShowPassword(false);
    setShowConfirm(false);
    setSubmitted(false);
  };

  // ─────────────────────────────────────────────
  // RENDER — Success Message after valid submission
  // ─────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="page-wrapper">
        <div className="card success-card">
          <div className="success-icon">🎉</div>
          <h2 className="success-title">Registration Successful!</h2>
          <p className="success-subtitle">
            Welcome, <strong>{formData.fullName}</strong>! Your account has been created.
          </p>
          <div className="success-details">
            <p><span>📧 Email:</span> {formData.email}</p>
            <p><span>📞 Phone:</span> {formData.phone}</p>
            <p><span>🧑 Gender:</span> {formData.gender}</p>
          </div>
          <button className="btn btn-reset" onClick={handleReset}>
            ↩ Fill Another Form
          </button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────
  // RENDER — The Main Form
  // ─────────────────────────────────────────────
  return (
    <div className="page-wrapper">
      <div className="card form-card">

        {/* ── Header ── */}
        <div className="form-header">
          <div className="logo">✦</div>
          <h1 className="form-title">Create Account</h1>
          <p className="form-subtitle">Fill in the details below to register</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* ── Full Name ── */}
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              placeholder="e.g. Arjun Sharma"
              value={formData.fullName}
              onChange={handleChange}
              className={errors.fullName ? 'input-error' : formData.fullName ? 'input-success' : ''}
            />
            {errors.fullName && <span className="error-msg">⚠ {errors.fullName}</span>}
          </div>

          {/* ── Email ── */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="e.g. arjun@example.com"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : formData.email ? 'input-success' : ''}
            />
            {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
          </div>

          {/* ── Password ── */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Min 8 chars, A-Z, 0-9, @#$..."
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'input-error' : formData.password ? 'input-success' : ''}
              />
              {/* Password show/hide toggle button */}
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? '🙈' : '👁'}
              </button>
            </div>
            {errors.password && <span className="error-msg">⚠ {errors.password}</span>}
          </div>

          {/* ── Confirm Password ── */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="input-wrapper">
              <input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={
                  errors.confirmPassword
                    ? 'input-error'
                    : formData.confirmPassword
                    ? 'input-success'
                    : ''
                }
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? '🙈' : '👁'}
              </button>
            </div>
            {errors.confirmPassword && (
              <span className="error-msg">⚠ {errors.confirmPassword}</span>
            )}
          </div>

          {/* ── Phone Number ── */}
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="10-digit number e.g. 9876543210"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              className={errors.phone ? 'input-error' : formData.phone ? 'input-success' : ''}
            />
            {errors.phone && <span className="error-msg">⚠ {errors.phone}</span>}
          </div>

          {/* ── Gender Dropdown ── */}
          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={errors.gender ? 'input-error' : formData.gender ? 'input-success' : ''}
            >
              <option value="">— Select Gender —</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
            {errors.gender && <span className="error-msg">⚠ {errors.gender}</span>}
          </div>

          {/* ── Terms & Conditions Checkbox ── */}
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                id="terms"
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
              />
              <span>
                I agree to the{' '}
                <a href="#terms" className="link">
                  Terms &amp; Conditions
                </a>
              </span>
            </label>
            {!formData.terms && (
              <span className="terms-hint">* You must accept to continue</span>
            )}
          </div>

          {/* ── Action Buttons ── */}
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-reset"
              onClick={handleReset}
            >
              ↺ Reset
            </button>

            {/* Submit is disabled until all fields are valid */}
            <button
              type="submit"
              className="btn btn-submit"
              disabled={!isFormValid()}
            >
              Register →
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default App;
