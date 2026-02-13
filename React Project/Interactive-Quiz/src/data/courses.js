export const courses = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn React fundamentals",
    topics: [
      { id: 1, name: "JSX & Components", completed: false },
      { id: 2, name: "State & Props", completed: false },
    ],
    quiz: [
      {
        id: 1,
        question: "What is JSX?",
        options: ["A template language", "JavaScript XML", "A CSS library", "None"],
        answer: "JavaScript XML",
      },
      {
        id: 2,
        question: "What hook is used for state?",
        options: ["useState", "useEffect", "useContext", "useReducer"],
        answer: "useState",
      },
    ],
  },
  {
    id: 2,
    title: "JavaScript Advanced",
    description: "Deep dive into JS concepts",
    topics: [
      { id: 1, name: "Closures", completed: false },
      { id: 2, name: "Promises", completed: false },
    ],
    quiz: [
      {
        id: 1,
        question: "What is a closure?",
        options: ["Function inside function", "A promise", "An object", "Array method"],
        answer: "Function inside function",
      },
      {
        id: 2,
        question: "What does Promise.all do?",
        options: ["Runs all promises", "Rejects all", "Resolves first", "None"],
        answer: "Runs all promises",
      },
    ],
  },
];
