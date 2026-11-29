// Quiz questions are stored as an array of objects.
const questions = [
  { question: "Which language is used to structure the content of a web page?", options: ["CSS", "HTML", "JavaScript", "Python"], answer: 1 },
  { question: "Which HTML tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
  { question: "Which technology is mainly used to style a web page?", options: ["HTML", "SQL", "CSS", "Node.js"], answer: 2 },
  { question: "Which symbol is used for an ID selector in CSS?", options: [".", "#", "*", "&"], answer: 1 },
  { question: "Which keyword declares a block-scoped variable in JavaScript?", options: ["var", "let", "define", "dim"], answer: 1 },
  { question: "Which method selects an element by its ID?", options: ["getElementById()", "queryById()", "selectId()", "getElement()"], answer: 0 },
  { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"], answer: 2 },
  { question: "Which Git command records staged changes?", options: ["git push", "git commit", "git pull", "git status"], answer: 1 },
  { question: "Which AWS service can host a static website?", options: ["Amazon S3", "Amazon RDS", "Amazon EC2 only", "AWS IAM"], answer: 0 },
  { question: "Which JavaScript method is commonly used to handle a button click?", options: ["addEventListener()", "styleClick()", "buttonAction()", "onButton()"], answer: 0 }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let submitted = false;

const questionCounter = document.getElementById("questionCounter");
const answeredCounter = document.getElementById("answeredCounter");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedback = document.getElementById("feedback");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const quizContent = document.getElementById("quizContent");
const resultPanel = document.getElementById("resultPanel");

function renderQuestion() {
  const item = questions[currentQuestion];
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  answeredCounter.textContent = `${userAnswers.filter(answer => answer !== null).length} answered`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  questionText.textContent = item.question;
  optionsContainer.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";

  item.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    if (userAnswers[currentQuestion] === index) button.classList.add("selected");
    button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector("span:last-child").textContent = optionText;
    button.disabled = submitted;
    button.addEventListener("click", () => selectAnswer(index));
    optionsContainer.appendChild(button);
  });

  prevBtn.disabled = currentQuestion === 0 || submitted;
  nextBtn.textContent = currentQuestion === questions.length - 1 ? "Submit quiz ✓" : "Next →";
  nextBtn.disabled = submitted;
}

function selectAnswer(index) {
  if (submitted) return;
  userAnswers[currentQuestion] = index;
  renderQuestion();
  const isCorrect = index === questions[currentQuestion].answer;
  feedback.textContent = isCorrect ? "Correct answer! Well done." : "Answer saved. Keep going!";
  feedback.classList.add(isCorrect ? "good" : "bad");
}

function showResults() {
  submitted = true;
  const score = userAnswers.reduce((total, answer, index) =>
    total + (answer === questions[index].answer ? 1 : 0), 0);
  quizContent.classList.add("hidden");
  resultPanel.classList.remove("hidden");
  document.getElementById("scoreText").textContent = `${score} / ${questions.length}`;
  const percentage = (score / questions.length) * 100;
  document.getElementById("resultMessage").textContent =
    percentage >= 80 ? "Excellent work! You have a strong understanding." :
    percentage >= 50 ? "Good effort! A little more practice will help." :
    "Keep practising. Review the topics and try again!";
}

function restartQuiz() {
  currentQuestion = 0;
  userAnswers = new Array(questions.length).fill(null);
  submitted = false;
  resultPanel.classList.add("hidden");
  quizContent.classList.remove("hidden");
  renderQuestion();
}

prevBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResults();
  }
});

document.getElementById("restartBtn").addEventListener("click", restartQuiz);

renderQuestion();
