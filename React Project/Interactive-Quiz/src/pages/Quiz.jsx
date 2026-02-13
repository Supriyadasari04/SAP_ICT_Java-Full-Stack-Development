import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";

function Quiz() {
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === parseInt(courseId));

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");

  if (!course) return <p>Course not found!</p>;

  const questions = course.quiz;
  const currentQuestion = questions[currentQ];

  const handleNext = () => {
    if (selected === currentQuestion.answer) setScore(score + 1);
    setSelected("");
    setCurrentQ(currentQ + 1);
  };

  if (currentQ >= questions.length)
    return (
      <div className="quiz-result">
        <h2>Quiz Completed!</h2>
        <p>
          You scored {score} out of {questions.length}
        </p>
        <Link to="/dashboard" className="primary-btn">
          Go to Dashboard
        </Link>
      </div>
    );

  return (
    <div className="quiz-page">
      <h3>
        Question {currentQ + 1}/{questions.length}
      </h3>
      <p>{currentQuestion.question}</p>
      <div className="options">
        {currentQuestion.options.map((opt) => (
          <button
            key={opt}
            className={selected === opt ? "selected" : ""}
            onClick={() => setSelected(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      <button disabled={!selected} onClick={handleNext} className="primary-btn">
        Next
      </button>
    </div>
  );
}

export default Quiz;
