import React from "react";

const KanbanBoard = ({ tasks, updateTask }) => {
  const columns = ["todo", "inprogress", "done"];

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {columns.map((col) => (
        <div key={col}>
          <h3>{col}</h3>
          {tasks
            .filter((t) => t.status === col)
            .map((task) => (
              <div key={task._id}>
                {task.title}
                <button onClick={() => updateTask(task._id, col)}>Move</button>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
