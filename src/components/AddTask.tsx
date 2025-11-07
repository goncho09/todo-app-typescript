import { useState } from 'react';
import { FaX } from 'react-icons/fa6';
import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import useTasks from 'hooks/useTasks';

export default function AddTask() {
  const { add } = useTasks();
  const [taskName, setTaskName] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleAddTask = (name: string) => {
    const { error } = add(name);
    if (error) {
      setErrorMessage(error);
    } else {
      setIsOpen(false);
      setErrorMessage(null);
    }
  };

  return (
    <div>
      <button
        className="w-64  text-white px-4 py-2 rounded mt-4  "
        onClick={() => setIsOpen(true)}
      >
        Agregar Tarea
      </button>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 bg-black/25">
          <DialogPanel className="max-w-lg space-y-2 border bg-white p-12 rounded-md">
            <DialogTitle className="font-bold text-center">
              Add task
            </DialogTitle>
            <input
              onChange={(e) => setTaskName(e.target.value)}
              type="text"
              placeholder="Task name"
              className="p-2 rounded border border-indigo-500 focus:border-indigo-600"
            />
            {errorMessage && (
              <Description className="text-red-500 text-center">
                {errorMessage}
              </Description>
            )}
            <div className="flex gap-4">
              <button
                disabled={taskName == ''}
                onClick={() => handleAddTask(taskName)}
                className="w-full  text-white px-4 py-2 rounded"
              >
                Add task
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
      {/* {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="flex flex-col bg-white p-10 rounded shadow-md space-y-3">
            <div
              className="text-right text-xl"
              onClick={() => setIsOpen(false)}
            >
              <button className="bg-transparent!">
                <FaX />
              </button>
            </div>
            <input
              onChange={(e) => setTaskName(e.target.value)}
              type="text"
              placeholder="Nombre de la tarea"
              className="p-2 border border-gray-300 rounded focus:border-indigo-500"
            />
            <button
              className=" text-white px-4 py-2 rounded"
              onClick={() => {
                add(taskName);
                setIsOpen(false);
              }}
            >
              Agregar tarea
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
}
