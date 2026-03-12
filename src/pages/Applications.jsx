import React from "react";
import "./Dashboard.css";
import { LayoutDashboard, Briefcase, Bookmark, Bell, Mail, Settings, MapPin, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function Applications() {

const applications = [
{
id:1,
title:"Frontend Developer",
company:"SoftMech Solutions",
location:"Mumbai, India",
salary:"₹50k - ₹70k",
status:"Under Review",
date:"12 Feb 2026"
},
{
id:2,
title:"UI/UX Designer",
company:"Creative Minds",
location:"Delhi, India",
salary:"₹60k - ₹80k",
status:"Interview",
date:"10 Feb 2026"
},
{
id:3,
title:"Backend Developer",
company:"TechNova Inc.",
location:"Noida, India",
salary:"₹70k - ₹90k",
status:"Rejected",
date:"8 Feb 2026"
}
];

return(

<div className="dashboard-page">

<div className="container">

<div className="dashboard-layout">

{/* SIDEBAR */}


{/* MAIN CONTENT */}

<main className="dashboard-content">

<div className="applications-page">

<h2>My Applications</h2>

{applications.map((job)=> (

<div className="application-job-card" key={job.id}>

<div className="application-left">

<div className="company-logo">
{job.company.charAt(0)}
</div>

<div className="application-info">

<h3>{job.title}</h3>

<p className="company">{job.company}</p>

<div className="application-meta">

<span>
<MapPin size={14}/> {job.location}
</span>

<span>{job.salary}</span>

<span>
<Calendar size={14}/> {job.date}
</span>

</div>

</div>

</div>


<div className="application-right">

<span className={`status-badge ${job.status.toLowerCase().replace(" ","-")}`}>
{job.status}
</span>

<button className="view-btn">
View Details
</button>

</div>

</div>

))}

</div>

</main>

</div>

</div>

</div>

);

}