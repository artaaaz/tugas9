import TaskInput from "./features/tasks/TaskInput";
import TaskList from "./features/tasks/TaskList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Task Management Dashboard
        </h1>

        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <TaskInput />
        </div>

        <TaskList />
      </div>
    </div>
  );
}
