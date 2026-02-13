import React from "react";
import { Link } from "react-router-dom";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

function Home() {
  return (
    <div className="home-page">
      <h2>Welcome to EBox Quiz</h2>
      <p>Select a course and start learning!</p>
      <div className="course-grid">
        {courses.map((course) => (
          <Link key={course.id} to={`/courses?courseId=${course.id}`}>
            <CourseCard course={course} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
