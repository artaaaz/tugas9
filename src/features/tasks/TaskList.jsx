import { useDispatch, useSelector } from "react-redux";
import { deleteTask } from "./taskSlice";

export default function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const categories = ["To-Do", "In Progress", "Done"];
  const colors = {
    "To-Do": "bg-green-100",
    "In Progress": "bg-yellow-100",
    Done: "bg-red-100",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {categories.map((category) => (
        <div key={category} className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-bold mb-4 text-lg">{category}</h3>
          <div className="space-y-3">
            {tasks.filter((t) => t.status === category).length === 0 && (
              <p className="text-gray-400 text-sm italic">No tasks yet</p>
            )}

            {tasks
              .filter((t) => t.status === category)
              .map((task) => (
                <div
                  key={task.id}
                  className={`${colors[category]} p-4 rounded-lg shadow-sm border border-gray-200`}
                >
                  <h4 className="font-semibold text-gray-800">
                    {task.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    {task.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    Priority: {task.priority}
                  </p>

                  <div className="flex gap-3 mt-2 text-sm">
                    <button
                      onClick={() => dispatch(deleteTask(task.id))}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                    <button className="text-blue-600 hover:underline">
                      Edit
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
