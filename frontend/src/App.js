import React, { useEffect, useState } from "react";
import api from "./api";
import KanbanBoard from "./components/KanbanBoard";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async () => {
    await api.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const updateTask = async (id, status) => {
    const next =
      status === "todo"
        ? "inprogress"
        : status === "inprogress"
          ? "done"
          : "todo";
    await api.put(`/tasks/${id}`, { status: next });
    fetchTasks();
  };

  return (
    <div>
      <h1>Project Management Tool</h1>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={createTask}>Add Task</button>

      <KanbanBoard tasks={tasks} updateTask={updateTask} />
    </div>
  );
}

export default App;
