import "./App.css";
import { AddTask } from "./components/AddTask";
import Tasks from "./components/Tasks";
import { useTasks } from "./hooks/useTasks";

function App() {
  const { tasks, onTaskClick, onDeleteTask, onAddTaskSubmit } = useTasks();

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Tasks Manager
        </h1>

        <AddTask onAddClickSubmit={onAddTaskSubmit} />

        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </div>
  );
}

export default App;
