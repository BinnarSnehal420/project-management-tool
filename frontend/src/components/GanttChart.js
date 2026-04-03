import React from "react";
import { Gantt } from "gantt-task-react";

const GanttChart = ({ tasks }) => {
  return <Gantt tasks={tasks} />;
};

export default GanttChart;
