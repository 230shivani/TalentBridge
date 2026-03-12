import React from "react";
import "./jobs-page.css";

const jobs = [
  {
    title: "UI UX Designer",
    type: "Full Time",
    salary: "$2500 - $3000",
    location: "Delhi",
    company: "SoftMech Solutions",
    date: "2 days ago"
  },
  {
    title: "Full Stack Developer",
    type: "Contract",
    salary: "$4000 - $6000",
    location: "Noida",
    company: "TechNova",
    date: "1 day ago"
  },
  {
    title: "Graphic Designer",
    type: "Internship",
    salary: "$1000 - $1500",
    location: "Gurgaon",
    company: "Creative Studio",
    date: "3 days ago"
  },
  {
    title: "Marketing Analyst",
    type: "Full Time",
    salary: "$3000 - $5000",
    location: "Bangalore",
    company: "MarketHub",
    date: "5 days ago"
  }
];

export default function JobsPage() {
  return (
    <div className="jobs-page">

      {/* LEFT FILTER */}
      <div className="jobs-filter">

        <h3>Job Type</h3>
        <label><input type="checkbox"/> Full Time</label>
        <label><input type="checkbox"/> Contract</label>
        <label><input type="checkbox"/> Part Time</label>
        <label><input type="checkbox"/> Internship</label>

        <h3>Location</h3>
        <label><input type="checkbox"/> Delhi</label>
        <label><input type="checkbox"/> Noida</label>
        <label><input type="checkbox"/> Bangalore</label>
        <label><input type="checkbox"/> Gurgaon</label>

        <h3>Industry</h3>
        <label><input type="checkbox"/> IT</label>
        <label><input type="checkbox"/> Marketing</label>
        <label><input type="checkbox"/> Design</label>

      </div>


      {/* RIGHT JOB LIST */}
      <div className="jobs-list">

        <div className="jobs-header">
          <h2>18 Jobs Found</h2>
          <select>
            <option>Most Recent</option>
            <option>Highest Salary</option>
          </select>
        </div>

        <div className="jobs-grid">

          {jobs.map((job, index) => (
            <div className="job-card" key={index}>

              <span className="job-type">{job.type}</span>

              <h3>{job.title}</h3>

              <p className="salary">{job.salary}</p>

              <p className="location">📍 {job.location}</p>

              <div className="company">
                <span>{job.company}</span>
                <span className="date">{job.date}</span>
              </div>

              <button className="apply-btn">Apply Now</button>

            </div>
          ))}

        </div>


        <div className="pagination">
          <button>Previous</button>
          <button className="active">1</button>
          <button>2</button>
          <button>3</button>
          <button>Next</button>
        </div>

      </div>

    </div>
  );
}