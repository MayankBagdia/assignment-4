# assignment-4
# Prompt Quizzer – A Quiz Game

A simple JavaScript quiz game that runs entirely in the browser console. It uses `prompt()` to ask questions and `alert()` to give feedback. No HTML or DOM manipulation is needed.

Made for **Web Dev I – Lab Assignment 4**.

## Features

- 10 questions stored in a `quizQuestions` array (each item is an object with `question`, `options`, `answer` and `hint`)
- `runQuiz()` function that handles the whole quiz flow
- `for` loop to ask questions one by one
- Input is normalized using `toLowerCase()` and `trim()`, so `paris`, ` PARIS ` and `Paris` all work
- Immediate feedback after every answer using `alert()`
- Score tracking with a `score` variable and a final score shown at the end

### Improvements added

- **More questions:** 10 questions covering general knowledge and web development
- **Multiple-choice options:** every question has options A, B, C and D (the user can type the letter or the full answer)
- **Timer:** 20 seconds per question (change `TIME_LIMIT` in the code). Since `prompt()` blocks the page, the time taken is measured, and an answer given after the limit counts as wrong
- **Hints:** a hint is shown along with the correct answer when the user answers wrong or runs out of time
- **High score:** the best score is saved in the browser's `localStorage`
- **Restart option and score-based messages:** a custom message is shown based on the final score, and the user can choose to play again

## How to Run

1. Open any web page in your browser (Chrome, Edge or Firefox).
2. Open the console: press `F12` (or `Ctrl + Shift + J` / `Cmd + Option + J`) and go to the **Console** tab.
3. Copy the entire code from `quiz.js` and paste it into the console.
4. Press **Enter** to start the quiz.
5. Answer each prompt, read the feedback, and check your final score at the end.

> Note: if pasting is blocked in Firefox, type `allow pasting` in the console first.

## Project Structure

```
.
├── quiz.js     # Quiz game code
└── README.md   # Project documentation
```

## Concepts Used

- Arrays and objects
- `for` loops
- Functions
- Conditional statements (`if-else`)
- `prompt()`, `alert()` and `confirm()`
- String methods: `toLowerCase()` and `trim()`
- `localStorage` for saving the high score

## Author

Mayank Bagdia
