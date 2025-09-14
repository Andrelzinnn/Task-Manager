import { useState } from "react";
import { Input } from "./Input";

interface AddTaskProps {
  onAddClickSubmit: (name: string, description: string) => void;
}

export function AddTask({ onAddClickSubmit }: AddTaskProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <Input
        value={title}
        type={"text"}
        placeholder="Enter the task name"
        onChange={setTitle}
      />

      <Input
        value={description}
        type={"text"}
        placeholder="Enter the task description"
        onChange={setDescription}
      />

      <button
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
        onClick={() => {
          onAddClickSubmit(title, description);
          setDescription("");
          setTitle("");
        }}
      >
        Add Task
      </button>
    </div>
  );
}
