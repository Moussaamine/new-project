export const QUESTION_BANK = [
  // --- HTML ---
  {
    id: 1,
    category: "HTML",
    type: "SCQ",
    question: "Which HTML5 element is used to specify a footer for a document or section?",
    options: ["<bottom>", "<footer>", "<section>", "<aside>"],
    correctAnswer: "<footer>"
  },
  {
    id: 2,
    category: "HTML",
    type: "MCQ",
    question: "Which of the following are valid HTML5 self-closing tags?",
    options: ["<br>", "<img>", "<input>", "<div>"],
    correctAnswer: ["<br>", "<img>", "<input>"]
  },
  
  // --- CSS ---
  {
    id: 3,
    category: "HTML",
    type: "SCQ",
    question: "In the CSS box model, which property is outermost?",
    options: ["Padding", "Border", "Margin", "Content"],
    correctAnswer: "Margin"
  },
  {
    id: 4,
    category: "HTML",
    type: "MCQ",
    question: "Which properties can be used to align items in a Flexbox container?",
    options: ["justify-content", "align-items", "float", "text-align"],
    correctAnswer: ["justify-content", "align-items"]
  },

  // --- TAILWIND CSS ---
  {
    id: 5,
    category: "HTML",
    type: "SCQ",
    question: "How do you apply a horizontal padding of 1rem (16px) in Tailwind?",
    options: ["p-4", "py-4", "px-4", "padding-x-4"],
    correctAnswer: "px-4"
  },
  {
    id: 6,
    category: "HTML",
    type: "SCQ",
    question: "Which utility class is used to create a flex container in Tailwind?",
    options: ["d-flex", "flex-box", "flex", "display-flex"],
    correctAnswer: "flex"
  },
  {
    id: 7,
    category: "HTML",
    type: "MCQ",
    question: "Which classes change the text color to red in Tailwind?",
    options: ["text-red-500", "font-red", "bg-red-500", "hover:text-red-600"],
    correctAnswer: ["text-red-500", "hover:text-red-600"]
  },

  // --- JAVASCRIPT ---
  {
    id: 8,
    category: "HTML",
    type: "SCQ",
    question: "What is the output of 'typeof []' in JavaScript?",
    options: ["array", "object", "list", "undefined"],
    correctAnswer: "object"
  },
  {
    id: 9,
    category: "HTML",
    type: "SCQ",
    question: "Which method is used to add an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: "push()"
  },
  {

    id: 10,
    category: "HTML",
    type: "MCQ",
    question: "Which of these are JavaScript data types?",
    options: ["Boolean", "Undefined", "Float", "Symbol"],
    correctAnswer: ["Boolean", "Undefined", "Symbol"]
  },
  {
    id: 11,
    category: "HTML",
    type: "SCQ",
    question: "Which keyword is used to declare a block-scoped variable that can be reassigned?",
    options: ["var", "let", "const", "fixed"],
    correctAnswer: "let"
  },

  // --- REACT ---
  {
    id: 12,
    category: "HTML",
    type: "SCQ",
    question: "What is the primary purpose of 'keys' in React lists?",
    options: ["To style elements", "To uniquely identify elements for performance", "To index arrays", "To bind events"],
    correctAnswer: "To uniquely identify elements for performance"
  },
  {
    id: 13,
    category: "HTML",
    type: "SCQ",
    question: "Which hook would you use to store a persistent value that doesn't trigger a re-render?",
    options: ["useState", "useMemo", "useRef", "useEffect"],
    correctAnswer: "useRef"
  },
  {
    id: 14,
    category: "HTML",
    type: "MCQ",
    question: "Which of the following are built-in React Hooks?",
    options: ["useState", "useReducer", "useFetcher", "useContext"],
    correctAnswer: ["useState", "useReducer", "useContext"]
  },
  {
    id: 15,
    category: "HTML",
    type: "SCQ",
    question: "In React, data is passed from parent to child via _______.",
    options: ["State", "Props", "Links", "Hooks"],
    correctAnswer: "Props"
  },
  {
    id: 16,
    category: "HTML",
    type: "SCQ",
    question: "Which command is used to create a new React app using Vite?",
    options: ["npm create vite@latest", "npx create-react-app", "npm init react", "vite-new-app"],
    correctAnswer: "npm create vite@latest"
  },
  {
    id: 17,
    category: "HTML",
    type: "MCQ",
    question: "Which of these are rules of Hooks?",
    options: ["Only call hooks at the top level", "Only call hooks from React functions", "Hooks can be called inside loops", "Hooks can be called inside conditions"],
    correctAnswer: ["Only call hooks at the top level", "Only call hooks from React functions"]
  },

  // --- GENERAL WEB ---
  {
    id: 18,
    category: "HTML",
    type: "SCQ",
    question: "What does DOM stand for?",
    options: ["Data Object Model", "Document Object Model", "Display Object Management", "Document Oriented Module"],
    correctAnswer: "Document Object Model"
  },
  {
    id: 19,
    category: "HTML",
    type: "SCQ",
    question: "Which HTTP status code represents 'Not Found'?",
    options: ["200", "404", "500", "403"],
    correctAnswer: "404"
  },
  {
    id: 20,
    category: "HTML",
    type: "MCQ",
    question: "Which of the following are considered 'Frontend' technologies?",
    options: ["HTML", "MySQL", "CSS", "React"],
    correctAnswer: ["HTML", "CSS", "React"]
  }
];

export const QUIZ_SETTINGS = {
  questionsPerSession: 15,
  passingScore: 50
};