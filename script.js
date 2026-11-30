
const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
    hint: "The Eiffel Tower is located in this city.",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "Mars",
    hint: "It is named after the Roman god of war.",
  },
  {
    question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"],
    answer: "12",
    hint: "5 + 5 = 10, now add 2 more.",
  },
  {
    question: "Which language is used to add interactivity to web pages?",
    options: ["Python", "JavaScript", "C++", "SQL"],
    answer: "JavaScript",
    hint: "It runs directly inside the browser (and you are using it right now!).",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    answer: "Cascading Style Sheets",
    hint: "The first word describes how styles flow down, like a waterfall.",
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    options: ["<h6>", "<head>", "<heading>", "<h1>"],
    answer: "<h1>",
    hint: "Heading tags go from 1 (biggest) to 6 (smallest).",
  },
  {
    question: "Which is the largest ocean in the world?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean",
    hint: "It covers more than 30% of the Earth's surface.",
  },
  {
    question: "Which JavaScript array method adds an element at the END of an array?",
    options: ["pop()", "push()", "shift()", "splice()"],
    answer: "push()",
    hint: "It is the opposite of pop().",
  },
  {
    question: "Who wrote the Indian national anthem, 'Jana Gana Mana'?",
    options: [
      "Bankim Chandra Chatterjee",
      "Sarojini Naidu",
      "Rabindranath Tagore",
      "Mahatma Gandhi",
    ],
    answer: "Rabindranath Tagore",
    hint: "He was the first Asian to win the Nobel Prize in Literature.",
  },
  {
    question: 'What does typeof "hello" return in JavaScript?',
    options: ["number", "boolean", "undefined", "string"],
    answer: "string",
    hint: "Text inside quotes is always of this type.",
  },
];

const TIME_LIMIT = 20; // seconds allowed per question
const OPTION_LETTERS = ["A", "B", "C", "D"];

// ---------- High score (stored in the browser's local storage) ----------
function getHighScore() {
  try {
    return Number(localStorage.getItem("quizHighScore")) || 0;
  } catch (error) {
    return 0; // local storage not available
  }
}

function saveHighScore(score) {
  try {
    localStorage.setItem("quizHighScore", score);
  } catch (error) {
  }
}

function getScoreMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent === 100) return "Perfect score! You are a genius!";
  if (percent >= 70) return "Great job! Keep it up!";
  if (percent >= 40) return "Good effort! A little more practice and you will ace it.";
  return "Don't give up! Try again and you will improve.";
}

function askQuestion(q, index, total) {
  const optionsText = q.options
    .map((option, i) => `${OPTION_LETTERS[i]}. ${option}`)
    .join("\n");

  const startTime = Date.now();

  const userAnswer = prompt(
    `Question ${index + 1} of ${total}  (Time limit: ${TIME_LIMIT} sec)\n\n` +
      `${q.question}\n\n${optionsText}\n\nType A, B, C or D`
  );

  const timeTaken = (Date.now() - startTime) / 1000;

  const correctAnswer = q.answer.toLowerCase().trim();
  const correctIndex = q.options.findIndex(
    (option) => option.toLowerCase().trim() === correctAnswer
  );
  const correctLetter = OPTION_LETTERS[correctIndex];

  if (timeTaken > TIME_LIMIT) {
    alert(
      `Time's up! You took ${timeTaken.toFixed(1)} sec (limit: ${TIME_LIMIT} sec).\n` +
        `The correct answer is: ${correctLetter}. ${q.answer}\nHint: ${q.hint}`
    );
    return false;
  }

  const cleanedAnswer = userAnswer ? userAnswer.toLowerCase().trim() : "";

  const isCorrect =
    cleanedAnswer === correctLetter.toLowerCase() || cleanedAnswer === correctAnswer;

  if (isCorrect) {
    alert(`Correct! (answered in ${timeTaken.toFixed(1)} sec)`);
    return true;
  }

  alert(
    `Wrong! The correct answer is: ${correctLetter}. ${q.answer}\nHint: ${q.hint}`
  );
  return false;
}

function runQuiz() {
  let score = 0; // Initialize score

  for (let i = 0; i < quizQuestions.length; i++) {
    if (askQuestion(quizQuestions[i], i, quizQuestions.length)) {
      score++;
    }
  }

  const previousBest = getHighScore();
  let highScoreText = `High score: ${previousBest}`;
  if (score > previousBest) {
    saveHighScore(score);
    highScoreText = `New high score! (Previous best: ${previousBest})`;
  }

  alert(
    `Quiz Over! Your final score is ${score} out of ${quizQuestions.length}\n\n` +
      `${getScoreMessage(score, quizQuestions.length)}\n${highScoreText}`
  );

  if (confirm("Do you want to play again?")) {
    runQuiz();
  } else {
    alert("Thanks for playing Prompt Quizzer!");
  }
}

runQuiz();