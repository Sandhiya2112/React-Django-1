import { Link } from "react-router-dom";

function Sidebar() {

  // 👇 FIX: READ ROLE FROM LOCAL STORAGE
  const role = localStorage.getItem("role");

  return (
    <div className="sidebar">
      <ul>

        <li><Link to="/admin">Dashboard</Link></li>

        {/* ADMIN ONLY MENU */}
        {role === "admin" && (
          <>
            <li><Link to="/employees">Employees</Link></li>
            <li><Link to="/attendance">Attendance</Link></li>
            <li><Link to="/leave">Leave</Link></li>
            <li><Link to="/work">Work</Link></li>

            {/* New Feature */}
            <li><Link to="/admin/daily-updates">All Employee Reports</Link></li>
          </>
        )}

        {/* EMPLOYEE ONLY MENU */}
        {role === "employee" && (
          <>
            <li><Link to="/daily-updates">WorkUpdates</Link></li>
            <li><Link to="/employee">Leaves</Link></li>
          </>
        )}

        {/* USER ONLY MENU */}
        {role === "user" && (
          <li><Link to="/user">User Dashboard</Link></li>
        )}

      </ul>
    </div>
  );
}

export default Sidebar;