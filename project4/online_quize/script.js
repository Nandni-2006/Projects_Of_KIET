
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: [
            "HTML",
            "CSS",
            "Python",
            "Java"
        ],
        answer: 1
    },
    {
        question: "Which language makes web pages interactive?",
        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "<!-- -->",
            "//",
            "##",
            "**"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const progressElement = document.getElementById("progress");

function loadQuestion() {

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        optionsElement.appendChild(button);
    });

    document.getElementById("previousBtn").disabled =
        currentQuestion === 0;

    document.getElementById("nextBtn").textContent =
        currentQuestion === questions.length - 1
            ? "Submit Quiz"
            : "Next";

    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
}

function selectAnswer(index) {

    userAnswers[currentQuestion] = index;

    const correctAnswer = questions[currentQuestion].answer;

    const optionButtons = document.querySelectorAll(".option");

    optionButtons.forEach((button, i) => {

        button.classList.remove("selected");

        if (i === correctAnswer) {
            button.classList.add("correct");
        }

        if (i === index && index !== correctAnswer) {
            button.classList.add("incorrect");
        }
    });

    if (index === correctAnswer) {
        feedbackElement.textContent = "Correct Answer!";
        feedbackElement.style.color = "green";
    } else {
        feedbackElement.textContent = "Incorrect! Try the next question.";
        feedbackElement.style.color = "red";
    }
}

document.getElementById("nextBtn").addEventListener("click", function() {

    if (userAnswers[currentQuestion] === null) {
        feedbackElement.textContent = "Please select an answer!";
        feedbackElement.style.color = "red";
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        loadQuestion();

    } else {

        showResult();
    }
});

document.getElementById("previousBtn").addEventListener("click", function() {

    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

function showResult() {

    let score = 0;

    questions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            score++;
        }
    });

    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");

    document.getElementById("score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    document.getElementById("result-message").textContent =
        score === questions.length
            ? "Excellent! You got all answers correct!"
            : "Good attempt! Keep practicing.";
}

document.getElementById("restartBtn").addEventListener("click", function() {

    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);

    document.getElementById("result-box").classList.add("hidden");
    document.getElementById("quiz-box").classList.remove("hidden");

    loadQuestion();
});

loadQuestion();
