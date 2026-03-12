import { useState } from "react";

export default function EditExperience() {
  const [exp, setExp] = useState({
    company: "",
    role: "",
    duration: "",
    description: "",
  });

  const handleChange = (e) => {
    setExp({ ...exp, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>Work Experience</h2>

        <input name="company" placeholder="Company Name" onChange={handleChange} />
        <input name="role" placeholder="Job Role" onChange={handleChange} />
        <input name="duration" placeholder="Duration" onChange={handleChange} />
        <textarea name="description" placeholder="Job Description" onChange={handleChange} />

        <button className="primary-btn">Save Experience</button>
      </div>
    </div>
  );
}