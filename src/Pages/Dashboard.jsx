import { Link } from "react-router-dom";
import { useTask } from "../Context/TaskContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

function Dashboard() {
  const { tasks, xp, streak } = useTask();

  const completed = tasks.filter((t) => t.done).length;
  const pending = tasks.length - completed;

  const data = [
    { name: "Completed", value: completed || 0.1 },
    { name: "Pending", value: pending || 0.1 },
  ];

  return (
    <div className="app">
      <div className="container">

        {/* HEADER */}
        <div className="top-bar">
          <div className="dashboard-title">
            <span className="icon">📊</span>
            <h1>Dashboard</h1>
          </div>

          <Link to="/" className="back-link">
            ← Back
          </Link>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="stat-card">
            <h3>XP</h3>
            <p>{xp}</p>
          </div>

          <div className="stat-card">
            <h3>🔥 Streak</h3>
            <p>{streak}</p>
          </div>
        </div>

        {/* CHART */}
        <div className="chart-card">
          <h3>Task Overview</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />

              <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={index === 0 ? "#22c55e" : "#ef4444"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;