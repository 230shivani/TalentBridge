export default function EmployerSidebar({ setOpen }) {
  return (
    <aside className="dashboard-sidebar">
      <h4 className="sidebar-title">Employer</h4>

      <ul className="sidebar-menu">
        <li onClick={() => setOpen("company")}>Company Profile</li>
        <li onClick={() => setOpen("postJob")}>Post a Job</li>
        <li onClick={() => setOpen("jobs")}>Manage Jobs</li>
        <li onClick={() => setOpen("applicants")}>Applicants</li>
        <li onClick={() => setOpen("saved")}>Saved Candidates</li>
        <li onClick={() => setOpen("interview")}>Interview Schedule</li>
        <li onClick={() => setOpen("subscription")}>Subscription</li>
      </ul>
    </aside>
  );
}
