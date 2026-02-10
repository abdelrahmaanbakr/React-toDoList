import React, { useState } from "react";

export default function Application() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  function addTask() {
    if (task === "") return;
    setTasks([...tasks, task]);
    setTask("");
  }

  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  const filteredTasks = tasks.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1 className="title">To Do List</h1>

      <input
        className="input-btn"
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        className="input-btn"
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter your tasks"
      />

      <button className="btn" onClick={addTask}>
        Add Task
      </button>

      <ul className="list">
        {filteredTasks.map((task, i) => (
          <li className="list-item" key={i}>
            {task}
            <button onClick={() => deleteTask(i)}>❌</button>
          </li>
        ))}
      </ul>
    </>
  );
}
