import React, { useEffect, useState } from "react";
import API from "../services/api";

function AdminDailyUpdates() {
  const [reports, setReports] = useState([]);

  const fetchAll = async () => {
    const res = await API.get("/work/");
    setReports(res.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 All Employees Daily Reports</h2>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Employee</th>
            <th>Project</th>
            <th>Task</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((r, i) => (
            <tr key={r.id}>
              <td>{i + 1}</td>
              <td>{r.employee}</td>
              <td>{r.project}</td>
              <td>{r.task_done}</td>
              <td>
                <span className={`badge ${r.status}`}>{r.status.toUpperCase()}</span>
              </td>
              <td>{r.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDailyUpdates;