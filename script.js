const questions = [
    {
        question: "HTML is used for?",
        options: [
            "Creating web pages",   // index 0 ✅
            "Playing games",
            "Editing videos",
            "Sending emails"
        ],
        answer: 0   // ✅ Correct index
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2   // ✅ CSS index = 2
    },
    {
        question: "Which is used for web scripting?",
        options: ["PHP", "Python", "JavaScript", "Java"],
        answer: 2   // ✅ JavaScript index = 2
    },
    {
        question: "HTML is a?",
        options: [
            "Markup language",      // index 0 ✅
            "Programming language",
            "Database",
            "Browser"
        ],
        answer: 0   // ✅ Correct index
    },
    {
        question: "HTML is mainly used to create?",
        options: [
            "Web pages",            // index 0 ✅
            "Mobile apps",
            "Operating systems",
            "Games"
        ],
        answer: 0   // ✅ Correct index
    }
];

let currentQuestion = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreText = document.getElementById("score-text");
const nextBtn = document.getElementById("next-btn");

function startQuiz() {
    startScreen.classList.remove("active");
    quizScreen.style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    nextBtn.style.display = "none";
    optionsEl.innerHTML = "";

    let q = questions[currentQuestion];
    questionEl.textContent = q.question;

    q.options.forEach((option, index) => {
        let div = document.createElement("div");
        div.textContent = option;
        div.classList.add("option");
        div.onclick = () => checkAnswer(index, div);
        optionsEl.appendChild(div);
    });
}

function checkAnswer(selected, element) {
    const correctAnswer = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach(opt => opt.onclick = null);

    if (selected === correctAnswer) {
        element.classList.add("correct");
        score++;
    } else {
        element.classList.add("wrong");
        options[correctAnswer].classList.add("correct");
    }

    nextBtn.style.display = "block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.style.display = "none";
    resultScreen.style.display = "block";
    scoreText.textContent = `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultScreen.style.display = "none";
    startScreen.classList.add("active");
}
