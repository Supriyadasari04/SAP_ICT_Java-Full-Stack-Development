import React from "react";

function Header() {
  return (
    <header className="header">
      <h1>ProTodo</h1>
      <nav>
        <a href="#all">All Tasks</a>
        <a href="#high">High</a>
        <a href="#medium">Medium</a>
        <a href="#low">Low</a>
      </nav>
    </header>
  );
}

export default Header;
