export interface Task {
  name: string;
  completed: boolean;
}

export interface TaskContextType {
  getTasks: () => Task[];
  addTask: (name: string) => { error: string | null };
  deleteTask: (name: string) => { error: string | null };
  completeTask: (name: string) => { error: string | null };
}
