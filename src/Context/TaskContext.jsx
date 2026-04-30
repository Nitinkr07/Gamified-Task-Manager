import { createContext, useContext, useState } from "react";

const TaskContext = createContext();
export const useTask = () => useContext(TaskContext);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  const addTask = (text) => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
  };

  const completeTask = (id) => {
    const updated = tasks.map((t) =>
      t.id === id && !t.done ? { ...t, done: true } : t
    );
    setTasks(updated);
    setXp((prev) => prev + 20);
    setStreak((prev) => prev + 1);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const clearAllTasks = () => {
    if (window.confirm("Delete all tasks?")) {
      setTasks([]);
      setXp(0);
      setStreak(0);
    }
  };

  return (
    <TaskContext.Provider
      value={{ tasks, xp, streak, addTask, completeTask, deleteTask, clearAllTasks }}
    >
      {children}
    </TaskContext.Provider>
  );
}