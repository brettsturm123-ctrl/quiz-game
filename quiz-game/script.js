// DOM elements
const startScreen = document.getElementById("start-screen")
const quizScreen = document.getElementById("quiz-screen")
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "How long is an NHL hockey rink?",
    answers: [
      { text: "100 feet", correct: false },
      { text: "150 feet", correct: false },
      { text: "200 feet", correct: true },
      { text: "250 feet", correct: false },
    ],
  },
  {
    question: "When was the first Earth Day held?",
    answers: [
      { text: "1955", correct: false },
      { text: "1970", correct: true },
      { text: "1984", correct: false },
      { text: "1993", correct: false },
    ],
  },
  {
    question: "What color are Dorothy's slippers in the original Wizard of Oz book?",
    answers: [
      { text: "Black", correct: false },
      { text: "Orange", correct: false },
      { text: "Red", correct: false },
      { text: "Silver", correct: true },
    ],
  },
  {
    question: "Who sang I Will Always Love You for The Bodyguard soundtrack?",
    answers: [
      { text: "Elton John", correct: false },
      { text: "Michael Jackson", correct: false },
      { text: "Whitney Houston", correct: true },
      { text: "Prince", correct: false },
    ],
  },
  {
    question: "What is the highest-grossing horror film of all time?",
    answers: [
      { text: "Get Out", correct: false },
      { text: "The Conjuring", correct: false },
      { text: "IT (2017)", correct: true },
      { text: "Insidious", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    //reset vars
    currentQuestionIndex = 0;
    scoreSpan.textContent = 0

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion()
}

function showQuestion() {
    //reset state
    answersDisabled = false

    const currentQuestion = quizQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressBar + "%"

    questionText.textContent = currentQuestion.question

    //todo: explain
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")
    
        button.dataset.correct = answer.correct
        
        button.addEventListener("click" ,selectAnswer)

        answersContainer.appendChild(button)
    });
}

function selectAnswer(event) {
    if(answersDisabled) return

    answersDisabled = true

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach((button) => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        } else if (button === selectedButton) {
            button.classList.add("incorrect")
        }
    });

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score
    }

    setTimeout(() => {
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion()
        } else {
            showResults()
        }
        },1000)
}

function showResults() {
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100

    if(percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
    } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz(){
    resultScreen.classList.remove("active");

    startQuiz();
}

