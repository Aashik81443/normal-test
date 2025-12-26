// DOM Elements
const screens = {
  welcome: document.getElementById('welcome-screen'),
  quiz: document.getElementById('quiz-screen'),
  result: document.getElementById('result-screen')
};

const userForm = document.getElementById('user-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');

// Quiz Elements
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const currentQNum = document.getElementById('current-q-num');
const timerDisplay = document.getElementById('timer');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');

// User Display
const displayName = document.getElementById('display-name');
const userAvatar = document.getElementById('user-avatar');

// State
let currentUser = {
  name: '',
  email: ''
};

let quizState = {
  currentQuestionIndex: 0,
  score: 0,
  answers: {}, // Map question ID to selected answer
  timeLeft: 20 * 60, // 20 minutes in seconds
  timerInterval: null,
  shuffledQuestions: []
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  checkExistingSession();

  userForm.addEventListener('submit', (e) => {
    e.preventDefault();
    startQuiz();
  });

  nextBtn.addEventListener('click', () => {
    if (quizState.currentQuestionIndex < quizState.shuffledQuestions.length - 1) {
      quizState.currentQuestionIndex++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (quizState.currentQuestionIndex > 0) {
      quizState.currentQuestionIndex--;
      renderQuestion();
    }
  });
});

function checkExistingSession() {
  const savedUser = localStorage.getItem('mcq_user');
  if (savedUser) {
    // Optional: Auto-fill or auto-start. For now, let's just pre-fill.
    const user = JSON.parse(savedUser);
    usernameInput.value = user.name;
    emailInput.value = user.email;
  }
}

function startQuiz() {
  // Save User
  currentUser = {
    name: usernameInput.value,
    email: emailInput.value
  };
  localStorage.setItem('mcq_user', JSON.stringify(currentUser));

  // Update UI
  displayName.textContent = currentUser.name;
  userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();

  // Switch Screens
  screens.welcome.classList.add('hidden');
  screens.quiz.classList.remove('hidden');

  // Start Logic
  // Shuffle Questions
  quizState.shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);

  startTimer();
  renderQuestion();
}

function startTimer() {
  quizState.timerInterval = setInterval(() => {
    quizState.timeLeft--;

    // Format Time
    const minutes = Math.floor(quizState.timeLeft / 60);
    const seconds = quizState.timeLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    if (quizState.timeLeft <= 0) {
      finishQuiz();
    }
  }, 1000);
}

function renderQuestion() {
  const question = quizState.shuffledQuestions[quizState.currentQuestionIndex];

  // Update Progress
  currentQNum.textContent = quizState.currentQuestionIndex + 1;
  const progressPercent = ((quizState.currentQuestionIndex + 1) / quizState.shuffledQuestions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
  progressText.textContent = `${Math.round(progressPercent)}%`;

  // Render Text
  questionText.textContent = question.question;

  // Render Options
  optionsContainer.innerHTML = '';
  question.options.forEach(option => {
    const btn = document.createElement('div');
    btn.className = `option-card glass-card p-4 rounded-xl flex items-center gap-3 border border-white/10`;

    // Check if selected
    const isSelected = quizState.answers[question.id] === option;
    if (isSelected) {
      btn.classList.add('selected', 'bg-purple-500/20', 'border-purple-400');
    }

    btn.innerHTML = `
            <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-purple-400 bg-purple-400' : 'border-white/30'}">
                ${isSelected ? '<div class="w-2 h-2 bg-white rounded-full"></div>' : ''}
            </div>
            <span class="text-lg text-white/90">${option}</span>
        `;

    btn.addEventListener('click', () => selectOption(question.id, option));
    optionsContainer.appendChild(btn);
  });

  // Button States
  prevBtn.disabled = quizState.currentQuestionIndex === 0;
  if (quizState.currentQuestionIndex === quizState.shuffledQuestions.length - 1) {
    nextBtn.textContent = 'Finish Quiz';
    nextBtn.classList.add('bg-green-500'); // Add distinct style for finish
  } else {
    nextBtn.textContent = 'Next Question';
    nextBtn.classList.remove('bg-green-500');
  }
}

function selectOption(questionId, answer) {
  quizState.answers[questionId] = answer;
  renderQuestion(); // Re-render to show selection state
}

function finishQuiz() {
  clearInterval(quizState.timerInterval);

  // Calculate Score
  let score = 0;
  quizState.shuffledQuestions.forEach(q => {
    if (quizState.answers[q.id] === q.answer) {
      score++;
    }
  });

  // Save Results
  const results = {
    user: currentUser,
    score: score,
    total: quizState.shuffledQuestions.length,
    answers: quizState.answers,
    date: new Date().toISOString()
  };
  localStorage.setItem('mcq_results', JSON.stringify(results));

  // Show Results
  screens.quiz.classList.add('hidden');
  screens.result.classList.remove('hidden');

  document.getElementById('result-message').innerHTML = `
        Congratulations <span class="text-purple-300 font-bold">${currentUser.name}</span>! <br>
        You have completed the Web Dev Mastery Quiz.
    `;

  document.getElementById('final-score').textContent = `${score} / ${quizState.shuffledQuestions.length}`;

  const accuracy = Math.round((score / quizState.shuffledQuestions.length) * 100);
  document.getElementById('final-accuracy').textContent = `${accuracy}%`;

  const timeTakenSeconds = (20 * 60) - quizState.timeLeft;
  const takenMin = Math.floor(timeTakenSeconds / 60);
  const takenSec = timeTakenSeconds % 60;
  document.getElementById('time-taken').textContent = `${takenMin}m ${takenSec}s`;
}
