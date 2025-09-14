import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Task } from "../types";

interface TasksProps {
  tasks: Task[];
  onTaskClick: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

function Tasks({ tasks, onTaskClick, onDeleteTask }: TasksProps) {
  const navigate = useNavigate();

  function onSeDetailClick(task: Task) {
    const query = new URLSearchParams();
    query.set("name", task.name);
    query.set("description", task.description);
    query.set("createdAt", task.createdAt.toString());

    navigate(`/task?${query.toString()}`);
  }

  return (
    <div>
      <ul
        className={` ${
          tasks.length > 0 ? " bg-slate-200 rounded-md shadow" : " "
        } space-y-4 p-6`}
      >
        {tasks.map((task) => (
          <li key={task.id} className="flex gap-2">
            <button
              onClick={() => onTaskClick(task.id)}
              className={`bg-slate-400 text-left w-full text-white p-2 rounded-md transition-all duration-200 ${
                task.isFinalized ? "line-through italic opacity-60" : ""
              }`}
            >
              {task.name}
            </button>

            <button
              onClick={() => onSeDetailClick(task)}
              className="bg-slate-400 p-2 rounded-md text-white"
            >
              <ChevronRightIcon />
            </button>

            <button
              onClick={() => onDeleteTask(task.id)}
              className="bg-slate-400 p-2 rounded-md text-white"
            >
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;
