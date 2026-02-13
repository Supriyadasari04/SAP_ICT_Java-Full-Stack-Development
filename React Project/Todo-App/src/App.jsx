import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, priority) => {
    if (!text.trim()) return;
    setTodos([
      {
        id: Date.now().toString(),
        text,
        priority,
        completed: false,
        inProgress: false,
        starred: false,
      },
      ...todos,
    ]);
  };

  const editTodo = (id, newText, newPriority) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText, priority: newPriority } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleStatus = (id, field) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, [field]: !t[field] } : t
      )
    );
  };

  const filteredTodos = todos.filter((t) => {
    if (statusFilter === "All") return true;
    if (statusFilter === "Completed") return t.completed;
    if (statusFilter === "In Progress") return t.inProgress;
    if (statusFilter === "Starred") return t.starred;
    return true;
  });

  return (
    <div className="home-page">
      <Sidebar statusFilter={statusFilter} setStatusFilter={setStatusFilter} />
      <div className="main-content">
        <h1>ProTodo Dashboard</h1>
        <TodoForm addTodo={addTodo} />
        <TodoList
          todos={filteredTodos}
          editTodo={editTodo}
          deleteTodo={deleteTodo}
          toggleStatus={toggleStatus}
        />
      </div>
    </div>
  );
}

export default App;