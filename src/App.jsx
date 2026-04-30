import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext";
import { Suspense, lazy } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import "./App.css";

// lazy load pages
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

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