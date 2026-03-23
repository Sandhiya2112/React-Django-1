import { useEffect, useState } from "react";
import API from "../services/api";

function Leave() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    API.get("leave/")
      .then((res) => setLeaves(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Leave Requests</h2>
      <ul>
        {leaves.map((item) => (
          <li key={item.id}>{item.employee_name} — {item.reason} — {item.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default Leave;