import { useState } from "react";

export default function EditEducation() {
  const [form, setForm] = useState({
    tenthSchool: "",
    tenthYear: "",
    twelfthSchool: "",
    twelfthYear: "",
    degree: "",
    college: "",
    graduationYear: "",
    percentage: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>Education Details</h2>

        <form onSubmit={handleSubmit}>
          <h4>10th</h4>
          <input name="tenthSchool" placeholder="School Name" onChange={handleChange} />
          <input name="tenthYear" placeholder="Year" onChange={handleChange} />

          <h4>12th</h4>
          <input name="twelfthSchool" placeholder="School Name" onChange={handleChange} />
          <input name="twelfthYear" placeholder="Year" onChange={handleChange} />

          <h4>Graduation</h4>
          <input name="degree" placeholder="Degree" onChange={handleChange} />
          <input name="college" placeholder="College" onChange={handleChange} />
          <input name="graduationYear" placeholder="Year" onChange={handleChange} />
          <input name="percentage" placeholder="CGPA / %" onChange={handleChange} />

          <button className="primary-btn">Save Education</button>
        </form>
      </div>
    </div>
  );
}