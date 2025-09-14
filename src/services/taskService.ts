import type { Task } from "../types";

export function createTask(
  id: string,
  name: string,
  description: string
): Task {
  const task: Task = {
    id: id,
    name: name,
    description: description,
    isFinalized: false,
    createdAt: new Date(),
  };

  return task;
}

export function startTask(task: Task): Task {
  if (!task.isFinalized) return task;
  return createTask(task.id, task.name, task.description);
}

export function finalizeTask(task: Task): Task {
  if (task.isFinalized) return task;
  return { ...task, isFinalized: true, finalizedAt: new Date() };
}
