import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TaskProvider } from "./Context/TaskContext";
import { Suspense, lazy } from "react";
import ErrorBoundary from "./Components/ErrorBoundary";
import "./App.css";

// lazy load pages
const Home = lazy(() => import("./Pages/Home"));
const Dashboard = lazy(() => import("./Pages/Dashboard"));

function App() {
  return (
    <TaskProvider>
      <Router>

        <ErrorBoundary>
          <Suspense fallback={<p style={{ color: "white" }}>Loading...</p>}>

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>

          </Suspense>
        </ErrorBoundary>

      </Router>
    </TaskProvider>
  );
}

export default App;