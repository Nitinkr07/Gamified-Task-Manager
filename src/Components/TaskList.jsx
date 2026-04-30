import { useState, useMemo } from "react";
import { useTask } from "../context/TaskContext";

function TaskList() {
  const { tasks, completeTask, deleteTask, clearAllTasks } = useTask();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      const matchSearch = task.text.toLowerCase().includes(search.toLowerCase());
      const matchFilter =
        filter === "all" ||
        (filter === "done" && task.done) ||
        (filter === "pending" && !task.done);

      return matchSearch && matchFilter;
    });
  }, [tasks, search, filter]);

  return (
    <>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("done")}>Done</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button className="clear-btn" onClick={clearAllTasks}>
          🗑 Clear All
        </button>
      </div>

      <ul>
        {filtered.map((task) => (
          <li key={task.id}>
            <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
              {task.text}
            </span>

            {!task.done && (
              <button onClick={() => completeTask(task.id)}>✅</button>
            )}

            <button onClick={() => deleteTask(task.id)}>❌</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TaskList;