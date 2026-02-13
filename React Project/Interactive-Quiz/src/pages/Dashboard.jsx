import React from "react";
import { courses } from "../data/courses";

function Dashboard() {
  const totalCourses = courses.length;
  const completedTopics = courses.reduce(
    (acc, c) => acc + c.topics.filter((t) => t.completed).length,
    0
  );
  const totalTopics = courses.reduce((acc, c) => acc + c.topics.length, 0);

  return (
    <div className="dashboard-page">
      <h2>Dashboard</h2>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Courses</h3>
          <p>{totalCourses}</p>
        </div>
        <div className="stat-card">
          <h3>Completed Topics</h3>
          <p>
            {completedTopics} / {totalTopics}
          </p>
        </div>
      </div>
      <p>Quiz scores are shown after completing quizzes.</p>
    </div>
  );
}

export default Dashboard;
