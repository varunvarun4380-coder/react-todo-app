
import { useEffect, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("taskflow_tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Automatically save tasks
  useEffect(() => {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add new task
  const addTask = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      name: task.trim(),
      priority,
      dueDate,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setPriority("Medium");
    setDueDate("");
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ));
  };

  // Edit task
  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.name);
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;

    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, name: editText.trim() }
        : item
    ));

    setEditingId(null);
    setEditText("");
  };

  // Clear completed tasks
  const clearCompleted = () => {
    setTasks(tasks.filter(item => !item.completed));
  };

  // Statistics
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  const progress = total
    ? Math.round((completed / total) * 100)
    : 0;

  // Search and filter
  const filteredTasks = tasks.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Active" && !item.completed) ||
      (filter === "Completed" && item.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page tasks-page">

      <div className="tasks-heading">
        <div>
          <h1>My Tasks ✨</h1>
          <p>Stay focused. Get things done.</p>
        </div>
        <span className="task-badge">{active} Active</span>
      </div>

      {/* Statistics */}
      <div className="task-stats">
        <div className="stat-card">
          <span>Total Tasks</span>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <h2>{completed}</h2>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <h2>{active}</h2>
        </div>
      </div>

      {/* Progress */}
      <div className="progress-section">
        <div className="progress-heading">
          <strong>Overall Progress</strong>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Add task form */}
      <form className="task-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit">+ Add Task</button>
      </form>

      {/* Search */}
      <input
        className="search-box"
        type="text"
        placeholder="🔍 Search your tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filters */}
      <div className="filter-buttons">
        {["All", "Active", "Completed"].map(option => (
          <button
            key={option}
            type="button"
            className={filter === option ? "selected" : ""}
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <h2>📋 No tasks found</h2>
            <p>Add a task or change your search.</p>
          </div>
        ) : (
          filteredTasks.map(item => (
            <div className="task-item" key={item.id}>

              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleTask(item.id)}
              />

              <div className="task-details">
                {editingId === item.id ? (
                  <div className="edit-area">
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => saveEdit(item.id)}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className={item.completed ? "done" : ""}>
                      {item.name}
                    </h3>

                    <div className="task-meta">
                      <span className={`priority ${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </span>

                      {item.dueDate && (
                        <span>📅 {item.dueDate}</span>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="task-actions">
                {editingId !== item.id && (
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => startEdit(item)}
                  >
                    Edit
                  </button>
                )}

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => deleteTask(item.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        )}
      </div>

      <button
        type="button"
        className="clear-btn"
        onClick={clearCompleted}
        disabled={completed === 0}
      >
        Clear Completed Tasks
      </button>

    </div>
  );
}

export default Tasks;
