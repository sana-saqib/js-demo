/* =========================================================
   QUIZ DEMO — Promises
   ========================================================= */

const QUESTION_BANK = [
  {
    question: 'What does a closure let a function do?',
    options: [
      'Remember variables from where it was created',
      'Run twice as fast',
      'Skip type checking',
      'Delete the DOM',
    ],
    correct: 0,
  },
  {
    question: 'Which keyword is hoisted but NOT initialized (throws if read early)?',
    options: ['var', 'function', 'let', 'undefined'],
    correct: 2,
  },
  {
    question: 'What does event.target refer to inside a click handler?',
    options: [
      'The element the listener is attached to, always',
      'The exact element that was actually clicked',
      'The window object',
      'The previous event',
    ],
    correct: 1,
  },
  {
    question: 'A Promise that has "resolved" is in which state?',
    options: ['pending', 'fulfilled', 'cancelled', 'idle'],
    correct: 1,
  },
  {
    question: '"await" can only be used directly inside a function marked:',
    options: ['static', 'export', 'async', 'const'],
    correct: 2,
  },
];

/* ---------------------------------------------------------
   fetchQuestions() — returns a PROMISE, simulating a network
   call with setTimeout instead of an instant return. About
   1 in 6 calls rejects on purpose to demonstrate error handling.
--------------------------------------------------------- */
function fetchQuestions() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 1 / 6;
      if (shouldFail) {
        reject(new Error('Network hiccup — the question server timed out.'));
      } else {
        resolve(QUESTION_BANK);
      }
    }, 900);
  });
}

/* ---------------------------------------------------------
   submitScore() — a second promise-returning function,
   simulating "reporting" a score to a server.
--------------------------------------------------------- */
function submitScore(score, total) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ score, total, ranked: score / total >= 0.6 ? 'nice work' : 'keep practicing' });
    }, 500);
  });
}

const quizPanel = document.getElementById('quizPanel');

let questions = [];
let currentIndex = 0;
let score = 0;

function renderLoading(message) {
  quizPanel.innerHTML = `
    <div class="quiz-loading">
      <div class="spinner"></div>
      <span>${message}</span>
    </div>
  `;
}

function renderError(message) {
  quizPanel.innerHTML = `
    <div class="quiz-error">${message}</div>
    <button class="btn btn-accent" id="retryBtn" style="margin-top:16px;">Try again</button>
  `;
  document.getElementById('retryBtn').addEventListener('click', loadQuiz);
}

function renderQuestion() {
  const q = questions[currentIndex];

  quizPanel.innerHTML = `
    <div class="question-eyebrow">Question ${currentIndex + 1} of ${questions.length}</div>
    <p class="question-text">${q.question}</p>
    <div class="options" id="optionsList"></div>
  `;

  const optionsList = document.getElementById('optionsList');

  q.options.forEach((optionText, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.type = 'button';
    btn.textContent = optionText;
    btn.addEventListener('click', () => handleAnswer(i, btn, optionsList));
    optionsList.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, selectedBtn, optionsList) {
  const q = questions[currentIndex];
  const buttons = optionsList.querySelectorAll('.option-btn');

  buttons.forEach((b) => (b.disabled = true));

  if (selectedIndex === q.correct) {
    score += 1;
    selectedBtn.classList.add('correct');
  } else {
    selectedBtn.classList.add('incorrect');
    buttons[q.correct].classList.add('correct');
  }

  setTimeout(() => {
    currentIndex += 1;
    if (currentIndex < questions.length) {
      renderQuestion();
    } else {
      finishQuiz();
    }
  }, 700);
}

/* ---------------------------------------------------------
   finishQuiz() — async/await + try/catch, awaiting a second
   promise (submitScore) before rendering the final screen.
--------------------------------------------------------- */
async function finishQuiz() {
  renderLoading('Submitting your score…');

  try {
    const result = await submitScore(score, questions.length);

    quizPanel.innerHTML = `
      <div class="result-score">${result.score} / ${result.total}</div>
      <div class="result-label">${result.ranked}</div>
      <button class="btn btn-accent" id="restartBtn">Play again</button>
    `;
    document.getElementById('restartBtn').addEventListener('click', loadQuiz);
  } catch (err) {
    renderError('Could not submit your score. ' + err.message);
  }
}

/* ---------------------------------------------------------
   loadQuiz() — the main async/await + try/catch flow:
   1. show a loading state
   2. await fetchQuestions() (a Promise)
   3. render the first question, or handle a rejection
--------------------------------------------------------- */
async function loadQuiz() {
  currentIndex = 0;
  score = 0;
  renderLoading('Fetching questions…');

  try {
    questions = await fetchQuestions();
    renderQuestion();
  } catch (err) {
    renderError(err.message);
  }
}

loadQuiz();
