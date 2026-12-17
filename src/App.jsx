
import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  
  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem("myTodos");
  return savedTodos ? JSON.parse(savedTodos) : [];
});

const [filter, setFilter] = useState("all");

useEffect(() => {
  localStorage.setItem("myTodos", JSON.stringify(todos));
}, [todos]);
  

  const addTodo = (text) => {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false }
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };
  

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });
  const totalTasks = todos.length;

const completedTasks = todos.filter(
  (todo) => todo.completed
).length;

const activeTasks = totalTasks - completedTasks;

  return (
    <div className="app">
      <Header />

      <main className="todo-container">
        <div className="dashboard-stats">
  <div className="stat-card">
    <h3>{totalTasks}</h3>
    <p>Total Tasks</p>
  </div>

  <div className="stat-card">
    <h3>{activeTasks}</h3>
    <p>Active Tasks</p>
  </div>

  <div className="stat-card">
    <h3>{completedTasks}</h3>
    <p>Completed</p>
  </div>
</div>
        <TodoForm onAddTodo={addTodo} />

        <div className="filters">
          {["all", "active", "completed"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active-filter" : ""}
              onClick={() => setFilter(item)}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        <p className="task-count">
          Total Tasks: {todos.length} | Completed:{" "}
          {todos.filter((todo) => todo.completed).length}
        </p>
      </main>
    </div>
  );
}

export default App;
