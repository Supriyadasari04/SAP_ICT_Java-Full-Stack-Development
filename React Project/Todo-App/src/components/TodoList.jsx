import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, editTodo, deleteTodo, toggleStatus }) {
  if (!todos.length) return <p className="empty">No tasks available.</p>;
  return (
    <div className="todo-list">
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          editTodo={editTodo}
          deleteTodo={deleteTodo}
          toggleStatus={toggleStatus}
        />
      ))}
    </div>
  );
}

export default TodoList;
