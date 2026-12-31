import { Icon } from "./components/Icon";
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
    <div className="workspace">
      <a
        className="skip"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="topbar">
        <NavLink className="brand" to="/">
          <span className="brand-mark">
            <Icon name="tasks" />
          </span>
          <span>
            Personal
            <br />
            Task Manager
          </span>
        </NavLink>
        <p className="nav-caption">Workspace</p>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            <Icon name="grid" /> Overview
          </NavLink>
          <NavLink to="/tasks" end>
            <Icon name="tasks" /> Tasks
          </NavLink>
          <NavLink to="/tasks/new">
            <Icon name="plus" /> New task
          </NavLink>
          <button className="secondary" onClick={logout}>
            <Icon name="logout" /> Log out
          </button>
        </nav>
        <div className="sidebar-note">
          <span className="demo-heading">
            <span className="status-dot" /> Demo workspace
          </span>
          <p>Task changes are stored for this session and reset on refresh.</p>
        </div>
        <span className="sidebar-foot">Personal Task Manager</span>
      </header>
      <main id="main-content" tabIndex={-1}>
        <div className="workspace-bar">
          <span>
            My workspace{" "}
            <span className="breadcrumb">
              / {location.pathname === "/" ? "Overview" : "Tasks"}
            </span>
          </span>
          <span className="workspace-label">
            <span className="status-dot" /> Demo workspace
          </span>
        </div>
        <p className="notice">Sample tasks · Changes reset on refresh</p>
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
    </div>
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
