import { FaTrash, FaCheck } from 'react-icons/fa';
import useTasks from 'hooks/useTasks';

export default function TodoList() {
  const { get, complete, remove } = useTasks();
  const tasks = get();
  return (
    <table className="w-full table-auto border-collapse border border-gray-300">
      <thead>
        <tr>
          <th>Tarea</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.name} className="text-center border-t border-gray-300">
            <td className="py-2">{task.name}</td>
            <td className="py-2">{task.completed ? 'Complete' : 'Pending'}</td>
            <td className="py-2 space-x-3">
              <button
                className="bg-transparent! text-green-500"
                onClick={() => complete(task.name)}
              >
                <FaCheck />
              </button>
              <button
                className="bg-transparent! text-red-500"
                onClick={() => remove(task.name)}
              >
                <FaTrash />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
