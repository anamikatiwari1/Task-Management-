import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks, addTask, deleteTask, updateTask } from "../services/api";
import { clearSession, getStoredUser } from "../utils/auth";
import "./Dashboard.css";

const PRIORITIES = ["Low", "Medium", "High", "Urgent"];
const STATUSES = ["Pending", "In Progress", "Completed"];
const FILTERS = ["All", ...STATUSES];

function priorityClass(priority) {
  return `pri-${(priority || "medium").toLowerCase()}`;
}

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function Dashboard() {
  const navigate = useNavigate();
  const user = getStoredUser();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editFields, setEditFields] = useState({});
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      setLoadError(
        err.response?.data?.message || "Couldn't load your tasks. Try refreshing."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!title.trim()) {
      setFormError("Give the task a title first");
      return;
    }

    setCreating(true);
    try {
      await addTask({
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate || null,
      });
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
      fetchTasks();
    } catch (err) {
      setFormError(err.response?.data?.message || "Couldn't add that task.");
    } finally {
      setCreating(false);
    }
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditFields({
      title: task.title,
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
      dueDate: task.due_date ? task.due_date.slice(0, 10) : "",
    });
    setConfirmDeleteId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditFields({});
  };

  const saveEdit = async (id) => {
    if (!editFields.title?.trim()) return;
    setBusyId(id);
    try {
      await updateTask(id, {
        title: editFields.title.trim(),
        description: editFields.description,
        priority: editFields.priority,
        status: editFields.status,
        dueDate: editFields.dueDate || null,
      });
      setEditingId(null);
      fetchTasks();
    } catch {
      // leave the card in edit mode so the person can retry
    } finally {
      setBusyId(null);
    }
  };

  const changeStatus = async (task, status) => {
    setBusyId(task.id);
    try {
      await updateTask(task.id, { status });
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, status } : t))
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteClick = (id) => {
    if (confirmDeleteId === id) {
      performDelete(id);
    } else {
      setConfirmDeleteId(id);
    }
  };

  const performDelete = async (id) => {
    setBusyId(id);
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } finally {
      setBusyId(null);
      setConfirmDeleteId(null);
    }
  };

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter = filter === "All" || task.status === filter;
      const matchesSearch =
        !search.trim() ||
        task.title.toLowerCase().includes(search.trim().toLowerCase()) ||
        (task.description || "").toLowerCase().includes(search.trim().toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  const counts = useMemo(() => {
    const base = { All: tasks.length, Pending: 0, "In Progress": 0, Completed: 0 };
    tasks.forEach((t) => {
      if (base[t.status] !== undefined) base[t.status] += 1;
    });
    return base;
  }, [tasks]);

  return (
    <div className="dash-screen">
      <header className="dash-topbar">
        <div className="dash-brand">
          <span className="dot" />
          TaskFlow
        </div>
        <div className="dash-user">
          <span>
            Signed in as <strong>{user?.name || "you"}</strong>
          </span>
          <button className="ghost-btn" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>

      <main className="dash-main">
        <section className="composer">
          <h2>Add a task</h2>
          <form onSubmit={handleAddTask} className="composer-form">
            <input
              className="composer-title"
              placeholder="What needs doing?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="composer-desc"
              placeholder="Add a short description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="composer-row">
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p} priority
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
              <button className="primary-btn" type="submit" disabled={creating}>
                {creating ? "Adding..." : "Add task"}
              </button>
            </div>
            {formError && <div className="composer-error">{formError}</div>}
          </form>
        </section>

        <section className="task-controls">
          <div className="filter-tabs">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-tab ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
                <span className="count">{counts[f] ?? 0}</span>
              </button>
            ))}
          </div>
          <input
            className="search-input"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </section>

        {loading && <div className="state-message">Loading your tasks...</div>}
        {!loading && loadError && (
          <div className="state-message error">{loadError}</div>
        )}
        {!loading && !loadError && visibleTasks.length === 0 && (
          <div className="state-message">
            {tasks.length === 0
              ? "No tasks yet — add your first one above."
              : "Nothing matches those filters."}
          </div>
        )}

        <section className="task-grid">
          {visibleTasks.map((task) => {
            const isEditing = editingId === task.id;
            const isBusy = busyId === task.id;
            const due = formatDate(task.due_date);

            return (
              <article
                key={task.id}
                className={`task-card ${priorityClass(task.priority)} ${
                  task.status === "Completed" ? "is-done" : ""
                }`}
              >
                {isEditing ? (
                  <div className="task-edit">
                    <input
                      value={editFields.title}
                      onChange={(e) =>
                        setEditFields((f) => ({ ...f, title: e.target.value }))
                      }
                    />
                    <textarea
                      rows={2}
                      value={editFields.description}
                      onChange={(e) =>
                        setEditFields((f) => ({ ...f, description: e.target.value }))
                      }
                      placeholder="Description"
                    />
                    <div className="task-edit-row">
                      <select
                        value={editFields.priority}
                        onChange={(e) =>
                          setEditFields((f) => ({ ...f, priority: e.target.value }))
                        }
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      <select
                        value={editFields.status}
                        onChange={(e) =>
                          setEditFields((f) => ({ ...f, status: e.target.value }))
                        }
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <input
                        type="date"
                        value={editFields.dueDate}
                        onChange={(e) =>
                          setEditFields((f) => ({ ...f, dueDate: e.target.value }))
                        }
                      />
                    </div>
                    <div className="task-edit-actions">
                      <button className="ghost-btn" onClick={cancelEdit}>
                        Cancel
                      </button>
                      <button
                        className="primary-btn small"
                        onClick={() => saveEdit(task.id)}
                        disabled={isBusy}
                      >
                        {isBusy ? "Saving..." : "Save"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="task-card-head">
                      <span className="priority-tag">{task.priority || "Medium"}</span>
                      {due && <span className="due-tag">{due}</span>}
                    </div>
                    <h3>{task.title}</h3>
                    {task.description && <p className="task-desc">{task.description}</p>}

                    <div className="status-switch">
                      {STATUSES.map((s) => (
                        <button
                          key={s}
                          className={`status-pill ${task.status === s ? "active" : ""}`}
                          onClick={() => changeStatus(task, s)}
                          disabled={isBusy}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    <div className="task-card-actions">
                      <button className="text-btn" onClick={() => startEdit(task)}>
                        Edit
                      </button>
                      <button
                        className={`text-btn danger ${
                          confirmDeleteId === task.id ? "confirming" : ""
                        }`}
                        onClick={() => handleDeleteClick(task.id)}
                        onBlur={() => setConfirmDeleteId(null)}
                        disabled={isBusy}
                      >
                        {confirmDeleteId === task.id ? "Click to confirm" : "Delete"}
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
