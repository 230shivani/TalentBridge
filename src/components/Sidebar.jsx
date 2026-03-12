export default function Sidebar({ onOpen }) {
  return (
    <aside className="dashboard-sidebar">
      <h4 className="sidebar-title">Profile</h4>

      <ul className="sidebar-menu">
        <li onClick={() => onOpen("resume")}>
          Resume <span className="side-hint">Upload</span>
        </li>

        <li onClick={() => onOpen("headline")}>
          Resume Headline <span className="side-hint">Add</span>
        </li>

        <li onClick={() => onOpen("skills")}>
          Key Skills <span className="side-hint">Add</span>
        </li>

        <li onClick={() => onOpen("education")}>
          Education <span className="side-hint">Add</span>
        </li>

        <li onClick={() => onOpen("projects")}>
          Projects <span className="side-hint">Add</span>
        </li>

        
        <li onClick={() => onOpen("projects")}>
          IT skills <span className="side-hint">Add</span>
        </li>
        
        <li onClick={() => onOpen("projects")}>
          Profile summary <span className="side-hint">Add</span>
        </li>
        
        <li onClick={() => onOpen("projects")}>
          Accomplishments
<span className="side-hint">Add</span>
        </li>

        
        <li onClick={() => onOpen("projects")}>
          Career profile
 <span className="side-hint">Add</span>
        </li>

        
        <li onClick={() => onOpen("projects")}>
         Personal details

 <span className="side-hint">Add</span>
        </li>

      </ul>
    </aside>
  );
}
