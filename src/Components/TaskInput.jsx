import { useState } from "react";
import { useTask } from "../Context/TaskContext";

function TaskInput() {
  const [text, setText] = useState("");
  const { addTask } = useTask();

  const handleAdd = () => {
    if (!text.trim()) return;
    addTask(text);
    setText("");
  };

  return (
    <div className="task-input">

      
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task..."
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
        />

        <button onClick={handleAdd}>
          Add
        </button>
      </div>

    </div>
  );
}

export default TaskInput;