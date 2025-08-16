import React from "react";
import Task from "../models/Task";
import TaskItem from "./TaskItem";

type Props = {
  tasks: Task[];
  onRemove: (id: number) => void;
  onToggle: (id: number) => void;
};

export default function TaskList({ tasks, onRemove, onToggle }: Props) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-4 italic">
        No tasks yet. Add one above ✨
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.getId()}
          task={task}
          onRemove={onRemove}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
