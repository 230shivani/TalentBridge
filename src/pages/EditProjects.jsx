import { useState } from "react";

export default function EditProjects() {
  const [project, setProject] = useState({
    name: "",
    github: "",
    demo: "",
    description: "",
  });

  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>Project Details</h2>

        <input name="name" placeholder="Project Name" onChange={handleChange} />
        <input name="github" placeholder="GitHub Link" onChange={handleChange} />
        <input name="demo" placeholder="Live Demo" onChange={handleChange} />
        <textarea name="description" placeholder="Description" onChange={handleChange} />

        <button className="primary-btn">Save Project</button>
      </div>
    </div>
  );
}