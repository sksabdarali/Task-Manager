import { useState, useEffect, useCallback } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api/tasks";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";
import ErrorBanner from "./components/ErrorBanner";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ── Load tasks ──
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ── Handlers ──
  const handleAdd = async (title) => {
    const newTask = await createTask(title);
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggle = async (id, completed) => {
    const updated = await updateTask(id, { completed });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleEdit = async (id, title) => {
    const updated = await updateTask(id, { title });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // ── Derived data ──
  const counts = {
    all: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    incomplete: tasks.filter((t) => !t.completed).length,
  };

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((t) =>
          filter === "completed" ? t.completed : !t.completed
        );

  return (
    <main className="app" id="app-main">
      <header className="app__header">
        <div className="app__logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </div>
        <div>
          <h1 className="app__title">Task Manager</h1>
          <p className="app__subtitle">Stay organized, get things done</p>
        </div>
      </header>

      <section className="app__card">
        <TaskForm onAdd={handleAdd} />

        <ErrorBanner message={error} onRetry={loadTasks} />

        <TaskFilter current={filter} onChange={setFilter} counts={counts} />

        <TaskList
          tasks={filteredTasks}
          loading={loading}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />

        {!loading && counts.all > 0 && (
          <footer className="app__footer">
            {counts.incomplete} task{counts.incomplete !== 1 ? "s" : ""} remaining
          </footer>
        )}
      </section>
    </main>
  );
}
