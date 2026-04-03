import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import KanbanBoard from "../components/KanbanBoard";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("/tasks").then((res) => setTasks(res.data));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <KanbanBoard tasks={tasks} />
    </div>
  );
};

export default Dashboard;
