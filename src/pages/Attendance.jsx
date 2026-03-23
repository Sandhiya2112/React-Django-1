import { useEffect, useState } from "react";
import API from "../services/api";

function Attendance() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    API.get("attendance/")
      .then((res) => setAttendance(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Attendance</h2>
      <ul>
        {attendance.map((item) => (
          <li key={item.id}>{item.employee_name} — {item.date} — {item.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default Attendance;