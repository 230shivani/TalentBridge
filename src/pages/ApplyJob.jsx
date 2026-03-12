import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ApplyJob.css";

export default function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    currentCompany: "",
    currentCTC: "",
    expectedCTC: "",
    noticePeriod: "",
    location: "",
    skills: "",
    portfolio: "",
    linkedin: "",
    coverLetter: "",
    resume: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form); // future backend ke liye
    alert("Application Submitted Successfully ✅");

    navigate("/");
  };

  return (
    <>
      <Navbar />

      <div className="apply-page">
        <h1>Apply for Job #{jobId}</h1>
        <p className="apply-sub">
          Please fill the details carefully. All fields marked * are mandatory.
        </p>

        <form className="apply-form" onSubmit={handleSubmit}>
          {/* BASIC DETAILS */}
          <h3>Basic Details</h3>

          <input name="name" placeholder="Full Name *" required onChange={handleChange} />
          <input name="email" type="email" placeholder="Email Address *" required onChange={handleChange} />
          <input name="phone" placeholder="Phone Number *" required onChange={handleChange} />

          {/* PROFESSIONAL DETAILS */}
          <h3>Professional Details</h3>

          <input name="experience" placeholder="Total Experience (e.g. 0-2 Years) *" required onChange={handleChange} />
          <input name="currentCompany" placeholder="Current Company (Optional)" onChange={handleChange} />
          <input name="location" placeholder="Current Location *" required onChange={handleChange} />

          <input name="skills" placeholder="Key Skills (React, JS, HTML etc.) *" required onChange={handleChange} />

          {/* SALARY & NOTICE */}
          <h3>Salary & Availability</h3>

          <input name="currentCTC" placeholder="Current CTC (Optional)" onChange={handleChange} />
          <input name="expectedCTC" placeholder="Expected CTC (Optional)" onChange={handleChange} />

          <select name="noticePeriod" onChange={handleChange}>
            <option value="">Notice Period</option>
            <option>Immediate</option>
            <option>15 Days</option>
            <option>30 Days</option>
            <option>60 Days</option>
          </select>

          {/* LINKS */}
          <h3>Profile Links (Optional)</h3>

          <input name="portfolio" placeholder="Portfolio Website (Optional)" onChange={handleChange} />
          <input name="linkedin" placeholder="LinkedIn Profile (Optional)" onChange={handleChange} />

          {/* COVER LETTER */}
          <h3>Cover Letter</h3>

          <textarea
            name="coverLetter"
            placeholder="Why should we hire you? (Optional)"
            rows="4"
            onChange={handleChange}
          ></textarea>

          {/* RESUME */}
          <h3>Upload Resume *</h3>

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            name="resume"
            required
            onChange={handleChange}
          />

          <button type="submit" className="apply-btn">
            Submit Application
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
