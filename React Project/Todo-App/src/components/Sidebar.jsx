import React from "react";

function Sidebar({ statusFilter, setStatusFilter }) {
  const sections = ["All", "Completed", "In Progress", "Starred"];

  return (
    <aside className="sidebar">
      <h2>Sections</h2>
      <ul>
        {sections.map((s) => (
          <li
            key={s}
            className={statusFilter === s ? "active" : ""}
            onClick={() => setStatusFilter(s)}
          >
            {s}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
