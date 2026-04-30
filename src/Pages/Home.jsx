import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTask } from "../Context/TaskContext";
import TaskInput from "../Components/TaskInput";
import TaskList from "../Components/TaskList";
import Stats from "../Components/Stats";

function Home() {
  const { xp, streak } = useTask();

  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://api.adviceslip.com/advice")
      .then((res) => res.json())
      .then((data) => {
        setQuote(data.slip.advice);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <div className="container">

        
        <div className="top-bar">
          <div className="title">
            <span className="icon">🎮</span>
            <h1>Task Manager</h1>
          </div>

          <Link to="/dashboard" className="dashboard-link">
            📊 Dashboard
          </Link>
        </div>

        
        {loading && <p>Loading quote...</p>}
        {error && <p>Failed to load quote</p>}
        {!loading && !error && (
          <p className="quote">"{quote}"</p>
        )}

        
        <Stats xp={xp} streak={streak} />

        
        <TaskInput />

        
        <TaskList />

      </div>
    </div>
  );
}

export default Home;