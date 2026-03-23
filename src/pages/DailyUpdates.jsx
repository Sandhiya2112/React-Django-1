import React, { useEffect, useState } from "react";
import API from "../services/api";
import AddWorkUpdate from "./AddWorkUpdate";

function DailyUpdates() {
  const [updates, setUpdates] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const username = localStorage.getItem("username");

  const fetchData = async () => {
    const res = await API.get(`/work/?employee=${username}`);
    setUpdates(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📘 Daily Updates</h2>

      <button
        onClick={() => setOpenForm(true)}
        style={{
          background: "#0f7d5c",
          color: "white",
          padding: "10px 20px",
          borderRadius: "5px",
          marginBottom: "20px",
        }}
      >
        ➕ Add Update
      </button>

      {/* SUMMARY BOXES */}
      <div style={{ display: "flex", gap: "20px" }}>
        <SummaryBox label="Completed" value={updates.filter(u => u.status === "completed").length} color="green" />
        <SummaryBox label="In Progress" value={updates.filter(u => u.status === "in-progress").length} color="blue" />
        <SummaryBox label="Blocked" value={updates.filter(u => u.status === "blocked").length} color="red" />
      </div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Project</th>
            <th>Task Done</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {updates.map((u, i) => (
            <tr key={u.id}>
              <td>{i + 1}</td>
              <td>{u.project}</td>
              <td>{u.task_done}</td>
              <td>
                <span className={`badge ${u.status}`}>{u.status.toUpperCase()}</span>
              </td>
              <td>{u.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {openForm && <AddWorkUpdate close={() => setOpenForm(false)} refresh={fetchData} />}
    </div>
  );
}

function SummaryBox({ label, value, color }) {
  return (
    <div
      style={{
        width: "180px",
        padding: "20px",
        borderRadius: "10px",
        border: `2px solid ${color}`,
      }}
    >
      <h4>{label}</h4>
      <h2>{value}</h2>
    </div>
  );
}

export default DailyUpdates;