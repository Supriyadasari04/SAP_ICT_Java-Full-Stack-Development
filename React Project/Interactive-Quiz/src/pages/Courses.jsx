import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { courses as allCourses } from "../data/courses";

function Courses() {
  const [searchParams] = useSearchParams();
  const courseId = parseInt(searchParams.get("courseId"));
  const course = allCourses.find((c) => c.id === courseId);

  const [topics, setTopics] = useState(course?.topics || []);

  const toggleCompleted = (id) => {
    setTopics(
      topics.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  useEffect(() => {
    // Could persist to localStorage later
  }, [topics]);

  if (!course) return <p>Course not found!</p>;

  return (
    <div className="courses-page">
      <h2>{course.title}</h2>
      <ul>
        {topics.map((t) => (
          <li key={t.id} className={t.completed ? "completed" : ""}>
            {t.name}
            <button onClick={() => toggleCompleted(t.id)}>
              {t.completed ? "Completed" : "Mark as Completed"}
            </button>
          </li>
        ))}
      </ul>
      <Link to={`/quiz/${course.id}`} className="primary-btn">Start Quiz</Link>
    </div>
  );
}

export default Courses;
