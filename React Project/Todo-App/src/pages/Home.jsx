import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Home({ logoutUser, user }) {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("All");

  // Load tasks from local storage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(`${user.email}-todos`)) || [];
    setTodos(stored);
  }, [user.email]);

  useEffect(() => {
    localStorage.setItem(`${user.email}-todos`, JSON.stringify(todos));
  }, [todos, user.email]);

  const addTodo = (text, priority) => {
    setTodos([{ id: Date.now().toString(), text, priority }, ...todos]);
  };

  const editTodo = (id, newText, newPriority) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: newText, priority: newPriority } : t)));
  };

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const filteredTodos = filter === "All" ? todos : todos.filter((t) => t.priority === filter);

  return (
    <div className="home-page">
      <Sidebar filter={filter} setFilter={setFilter} />
      <div className="home-content">
        <header className="home-header">
          <h2>Welcome, {user.email}</h2>
          <button onClick={logoutUser} className="secondary-btn">Logout</button>
        </header>
        <TodoForm addTodo={addTodo} />
        <TodoList todos={filteredTodos} editTodo={editTodo} deleteTodo={deleteTodo} />
      </div>
    </div>
  );
}

export default Home;
