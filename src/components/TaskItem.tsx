import React from "react";
import Task from "../models/Task";
import { Trash2, CheckCircle } from "lucide-react"; // ikonlar üçün

type Props = {
  task: Task;
  onRemove: (id: number) => void;
  onToggle: (id: number) => void;
};

export default function TaskItem({ task, onRemove, onToggle }: Props) {
  return (
    <li className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition p-3 rounded-xl shadow-sm">
      <div
        onClick={() => onToggle(task.getId())}
        className={`flex-1 cursor-pointer select-none ${
          task.getStatus() ? "line-through text-gray-400" : "text-gray-800"
        }`}
      >
        {task.getTitle()}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(task.getId())}
          className="text-green-600 hover:text-green-700"
        >
          <CheckCircle size={20} />
        </button>
        <button
          onClick={() => onRemove(task.getId())}
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </li>
  );
}
