import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import type { Task } from "../types";
import { createTask, finalizeTask, startTask } from "../services/taskService";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      const parsedTasks = JSON.parse(saved);
      return parsedTasks;
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function onTaskClick(taskId: string) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return task.isFinalized ? startTask(task) : finalizeTask(task);
      }
      return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTask(taskId: string) {
    const newTasks = tasks.filter((task) => task.id != taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(name: string, description: string) {
    if (!name.trim() || !description.trim())
      return alert("Name and descriptions are necessary");

    const newTask = createTask(uuid(), name, description);
    setTasks((prev) => [...prev, newTask]);
  }

  return { tasks, onTaskClick, onDeleteTask, onAddTaskSubmit };
}
