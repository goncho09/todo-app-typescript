import { TaskContext } from 'context/taskContext';
import { useContext } from 'react';

export default function useTasks() {
  const { getTasks, addTask, deleteTask, completeTask } =
    useContext(TaskContext);

  const get = () => {
    return getTasks();
  };

  const add = (name: string) => {
    const { error } = addTask(name);
    return { error };
  };

  const remove = (name: string) => {
    const { error } = deleteTask(name);
    return { error };
  };

  const complete = (name: string) => {
    const { error } = completeTask(name);
    return { error };
  };

  return {
    get,
    add,
    remove,
    complete,
  };
}
