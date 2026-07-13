import React, { useState } from 'react';

function Register({ setUsersList, usersList, navigateTo }) {
  const initialState = {
    fullName: '', email: '', mobile: '', password: '', confirmPassword: '',
    gender: '', dob: '', collegeName: '', branch: '', graduationYear: '',
    skills: '', tcChecked: false
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const validateForm = () => {
    let tempErrors = {};
    
    // Required Fields Check
    if (!formData.fullName.trim()) tempErrors.fullName = "Full Name is required";
    
    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) tempErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) tempErrors.email = "Invalid Email format";

    // Mobile Validation (10 Digits)
    const mobileRegex = /^\d{10}$/;
    if (!formData.mobile) tempErrors.mobile = "Mobile number is required";
    else if (!mobileRegex.test(formData.mobile)) tempErrors.mobile = "Must be exactly 10 digits";

    // Password Validation (8 chars, 1 upper, 1 lower, 1 number, 1 special char)
    const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/;
    if (!formData.password) tempErrors.password = "Password is required";
    else if (!passwordRegex.test(formData.password)) {
      tempErrors.password = "Password must have 8+ chars, 1 Uppercase, 1 Lowercase, 1 Number & 1 Special Char";
    }

    // Confirm Password
    if (!formData.confirmPassword) tempErrors.confirmPassword = "Confirm Password is required";
    else if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
    }

    // Terms & Conditions Check
    if (!formData.tcChecked) tempErrors.tcChecked = "You must accept Terms & Conditions";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setUsersList([...usersList, formData]);
      setSuccessMsg("🎉 Registration Successful!");
      setFormData(initialState); // Clear form using state
      setErrors({});
      setTimeout(() => {
        setSuccessMsg('');
        navigateTo('login'); // Automatically redirect to Login after success
      }, 2500);
    }
  };

  const handleReset = () => {
    setFormData(initialState);
    setErrors({});
  };

  return (
    <div className="auth-card">
      <h2>Student Registration</h2>
      {successMsg && <div className="alert-success">{successMsg}</div>}
      
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Full Name *</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
          {errors.fullName && <p className="error-text">{errors.fullName}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email Address *</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label>Mobile Number *</label>
            <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} />
            {errors.mobile && <p className="error-text">{errors.mobile}</p>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Password *</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} />
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>
          <div className="form-group">
            <label>Confirm Password *</label>
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
            {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>College Name</label>
          <input type="text" name="collegeName" value={formData.collegeName} onChange={handleChange} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Branch</label>
            <input type="text" name="branch" value={formData.branch} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Graduation Year</label>
            <input type="number" name="graduationYear" value={formData.graduationYear} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>Skills (Comma separated)</label>
          <input type="text" name="skills" placeholder="Java, React, SQL" value={formData.skills} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Resume Upload (UI Only)</label>
          <input type="file" disabled />
        </div>

        <div className="form-group checkbox-group">
          <input type="checkbox" name="tcChecked" id="tc" checked={formData.tcChecked} onChange={handleChange} />
          <label htmlFor="tc">I Accept Terms & Conditions</label>
          {errors.tcChecked && <p className="error-text">{errors.tcChecked}</p>}
        </div>

        <div className="btn-group">
          <button type="submit" className="btn-primary">Register</button>
          <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
        </div>
      </form>
    </div>
  );
}

export default Register;