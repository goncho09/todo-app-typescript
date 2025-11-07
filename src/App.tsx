import './App.css';

import AddTask from 'components/AddTask.tsx';
import TodoList from 'components/TodoList.tsx';

function App() {
  return (
    <main className="w-full h-screen flex flex-col items-center mt-20">
      <h1 className="font-bold text-3xl">TODO LIST WITH TYPESCRIPT</h1>
      <section className="w-3/4 mt-10 flex flex-col items-end space-y-4">
        <AddTask />
        <TodoList />
      </section>
    </main>
  );
}

export default App;
