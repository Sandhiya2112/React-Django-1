import { useEffect, useState } from "react";
import API from "../services/api";

function WorkUpdate() {
  const [work, setWork] = useState([]);

  useEffect(() => {
    API.get("work/")
      .then((res) => setWork(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Daily Work Updates</h2>
      <ul>
        {work.map((item) => (
          <li key={item.id}>{item.employee_name} — {item.date} — {item.task}</li>
        ))}
      </ul>
    </div>
  );
}

export default WorkUpdate;