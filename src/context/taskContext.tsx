import { createContext, useState, type ReactNode } from 'react';
import { type Task, type TaskContextType } from '../interfaces';

export const TaskContext = createContext<TaskContextType>({
  getTasks: () => [],
  addTask: () => ({ error: null }),
  deleteTask: () => ({ error: null }),
  completeTask: () => ({ error: null }),
});

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  });

  const updateTasksStorage = (tasks: Task[]) => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    setTasks(tasks);
  };

  const getTasks = () => tasks;

  const addTask = (name: string) => {
    let error = null;
    const existe = tasks.find((task) => task.name === name);
    if (existe) {
      error = 'La tarea ya existe';
    } else {
      const newTask: Task = { name, completed: false };
      updateTasksStorage([...tasks, newTask]);
    }
    return { error };
  };

  const deleteTask = (name: string) => {
    let error = null;
    const existe = tasks.find((task) => task.name === name);
    if (!existe) {
      error = 'La tarea no existe';
    } else {
      updateTasksStorage(tasks.filter((task) => task.name !== name));
    }
    return { error };
  };

  const completeTask = (name: string) => {
    let error = null;
    const task = tasks.find((task) => task.name === name);
    if (!task || task.completed) {
      error = 'La tarea no existe o ya está completada';
    } else {
      task.completed = true;
      updateTasksStorage([...tasks]);
    }
    return { error };
  };

  return (
    <TaskContext.Provider
      value={{ getTasks, addTask, deleteTask, completeTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};
