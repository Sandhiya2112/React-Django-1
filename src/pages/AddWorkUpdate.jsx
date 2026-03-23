import React, { useState } from "react";
import API from "../services/api";

function AddWorkUpdate({ close, refresh }) {
  const [project, setProject] = useState("");
  const [taskDone, setTaskDone] = useState("");
  const [status, setStatus] = useState("in-progress");

  const username = localStorage.getItem("username");

  const submit = async () => {
    await API.post("/work/", {
      employee: username,
      project,
      task_done: taskDone,
      status,
    });

    refresh();
    close();
  };

  return (
    <div className="modal-bg">
      <div className="modal">
        <h2>Add Work Update</h2>

        <input placeholder="Project Name" value={project} onChange={e => setProject(e.target.value)} />

        <textarea
          placeholder="Task Done"
          value={taskDone}
          onChange={e => setTaskDone(e.target.value)}
        />

        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="completed">Completed</option>
          <option value="in-progress">In Progress</option>
          <option value="blocked">Blocked</option>
        </select>

        <button onClick={submit}>Save</button>
        <button onClick={close} className="cancel">Cancel</button>
      </div>
    </div>
  );
}

export default AddWorkUpdate;