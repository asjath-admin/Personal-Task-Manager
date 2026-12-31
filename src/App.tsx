import { useEffect } from "react";
import {
  HashRouter,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useAuth } from "./store/auth";
import { useTasks } from "./store/tasks";
import {
  Dashboard,
  Login,
  Missing,
  TaskDetails,
  TaskEditor,
  TaskList,
} from "./pages/Pages";
function Layout() {
  const token = useAuth((s) => s.token);
  const logout = useAuth((s) => s.logout);
  const { load, loading, error, loaded } = useTasks();
  const location = useLocation();
  useEffect(() => {
    if (token) void load();
  }, [token, load]);
  useEffect(() => {
    document.getElementById("main-content")?.focus();
  }, [location.pathname]);
  if (!token) return <Navigate to="/login" replace />;
  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header className="topbar">
        <NavLink className="brand" to="/">
          Personal Task Manager
        </NavLink>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Overview
          </NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
          <button className="secondary" onClick={logout}>
            Log out
          </button>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <p className="notice">
          Demo workspace · Sample tasks · Changes reset on refresh
        </p>
        {loading || (!loaded && !error) ? (
          <p role="status">Loading tasks…</p>
        ) : error ? (
          <section role="alert" className="panel">
            <h1>Unable to load tasks</h1>
            <p>{error}</p>
            <button onClick={() => void load()}>Try again</button>
          </section>
        ) : (
          <Outlet />
        )}
      </main>
      <footer className="site-footer">
        Personal Task Manager · React & TypeScript coursework
      </footer>
    </>
  );
}
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="tasks" element={<TaskList />} />
          <Route path="tasks/new" element={<TaskEditor />} />
          <Route path="tasks/:id" element={<TaskDetails />} />
          <Route path="tasks/:id/edit" element={<TaskEditor edit />} />
          <Route path="*" element={<Missing />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
