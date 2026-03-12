import { useState } from "react";

export default function EditSkills() {
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ skills, experience });
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>Key Skills</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Skill (React, Node, etc)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
          <input
            placeholder="Experience Level"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />

          <button className="primary-btn">Save Skills</button>
        </form>
      </div>
    </div>
  );
}