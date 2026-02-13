import React, { useState, useRef, useEffect } from "react";

function TodoItem({ todo, editTodo, deleteTodo, toggleStatus }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) inputRef.current.focus();
  }, [isEditing]);

  const saveEdit = () => {
    if (!text.trim()) setText(todo.text);
    else editTodo(todo.id, text, todo.priority);
    setIsEditing(false);
  };

  const colors = { High: "#f87171", Medium: "#fbbf24", Low: "#34d399" };

  return (
    <div className="todo-card">
      <div className="task-left">
        {isEditing ? (
          <input
            ref={inputRef}
            className="edit-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") setText(todo.text);
            }}
          />
        ) : (
          <span className="task-text" onClick={() => setIsEditing(true)}>
            {todo.text}
          </span>
        )}
        <span
          className="priority-badge"
          style={{ backgroundColor: colors[todo.priority] }}
        >
          {todo.priority}
        </span>
      </div>
      <div className="task-actions">
        <button
          className={`status-btn ${todo.completed ? "active" : ""}`}
          onClick={() => toggleStatus(todo.id, "completed")}
        >
          ✅
        </button>
        <button
          className={`status-btn ${todo.inProgress ? "active" : ""}`}
          onClick={() => toggleStatus(todo.id, "inProgress")}
        >
          ⏳
        </button>
        <button
          className={`status-btn ${todo.starred ? "active" : ""}`}
          onClick={() => toggleStatus(todo.id, "starred")}
        >
          ⭐
        </button>
        <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
          ✕
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
