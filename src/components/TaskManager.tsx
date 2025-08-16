"use client";
import React, { useEffect, useState } from "react";
import TaskManagerClass from "../models/TaskManager";
import Task from "../models/Task";
import TaskList from "./TaskList";

export default function TaskManager() {
  const [taskManager, setTaskManager] = useState<TaskManagerClass | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const manager = new TaskManagerClass();
    setTaskManager(manager);
    setTasks(manager.getTasks());
  }, []);

  const handleAdd = () => {
    if (!title.trim() || !taskManager) return;
    taskManager.addTask(title);
    setTasks([...taskManager.getTasks()]);
    setTitle("");
  };

  const handleRemove = (id: number) => {
    if (!taskManager) return;
    taskManager.removeTask(id);
    setTasks([...taskManager.getTasks()]);
  };

  const handleToggle = (id: number) => {
    if (!taskManager) return;
    taskManager.toggleTask(id);
    setTasks([...taskManager.getTasks()]);
  };

  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-6">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
        Task Manager
      </h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task..."
          className="flex-1 px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition"
        >
          Add
        </button>
      </div>

      <TaskList tasks={tasks} onRemove={handleRemove} onToggle={handleToggle} />
    </div>
  );
}
