
const questionElem = document.getElementById('question');
const form = document.getElementById('choices');
const choiceLabels = [
    document.getElementById('label1'),
    document.getElementById('label2'),
    document.getElementById('label3'),
    document.getElementById('label4'),
    document.getElementById('label5')
];
const choiceInputs = [
    document.getElementById('choice1'),
    document.getElementById('choice2'),
    document.getElementById('choice3'),
    document.getElementById('choice4'),
    document.getElementById('choice5')
];

let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];

const questions = [
    {
        question: "If your hobbies were a plate of jollof rice, how spicy would they be?",
        choice1: "Extra mild, just like Sunday lunch jollof",
        choice2: "Medium heat, like wedding jollof",
        choice3: "Hot enough to make you dance, like street-party jollof",
        choice4: "Fire-breathing dragon spicy, like my personality",
        choice5: "Sweet and smoky, no spice at all",
        answer: 2
    },
    {
        question: "When you're doing your hobbies, which soundtrack matches you?",
        choice1: "Afrobeats jam session",
        choice2: "Lo-fi chill beats",
        choice3: "Highlife classics",
        choice4: "Up-tempo EDM",
        choice5: "Total silence — I'm focused!",
        answer: 1
    },
    {
        question: "If you could only “season” your hobby with one spice, which would it be?",
        choice1: "Paprika — colorful and mild",
        choice2: "Curry powder — exotic twists",
        choice3: "Chili flakes — extra punch",
        choice4: "Garlic — classic and versatile",
        choice5: "Cinnamon — sweet and surprising",
        answer: 4
    },
    {
        question: "Which jollof-rice setting feels like your hobby time?",
        choice1: "Wedding party jollof (big and loud)",
        choice2: "Home-cooked jollof (cozy and familiar)",
        choice3: "Beach picnic jollof (free and breezy)",
        choice4: "Restaurant jollof (polished and curated)",
        choice5: "Midnight kitchen jollof (spontaneous fun)",
        answer: 5
    },
    {
        question: "After finishing your “hobby jollof,” how do you feel?",
        choice1: "Content and full",
        choice2: "Fired up for more",
        choice3: "Sleepy but happy",
        choice4: "Inspired to cook another batch",
        choice5: "Ready to share leftovers with friends",
        answer: 3
    }
];

//CONSTANTS

const SCORE_POINTS = 100;
const MAX_QUESTIONS = 5;


function startGame() {
    questionCounter = 0;
    score = 0;
    availableQuestions = [...questions];
    getNewQuestion();
}

function getNewQuestion() {
    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        localStorage.setItem('mostRecentScore', score);
        return window.location.assign('end.html');
    }
    questionCounter++;
    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    questionElem.innerText = currentQuestion.question;
    // Update radio button labels and values
    for (let i = 0; i < 5; i++) {
        choiceLabels[i].innerText = currentQuestion['choice' + (i + 1)];
        choiceInputs[i].checked = false;
    }
    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
}

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (!acceptingAnswers) return;
        let selected = null;
        for (let i = 0; i < choiceInputs.length; i++) {
            if (choiceInputs[i].checked) {
                selected = i + 1;
                break;
            }
        }
        if (selected === null) {
            alert('Please select an answer.');
            return;
        }
        acceptingAnswers = false;
        if (selected === currentQuestion.answer) {
            score += SCORE_POINTS;
        }
        getNewQuestion();
    });
}

// Only start game when quiz section is shown
document.addEventListener('DOMContentLoaded', function() {
    const quiz = document.getElementById('quiz');
    if (quiz && quiz.style.display !== 'none') {
        startGame();
    }
    // Also start game when quiz is shown (after clicking Start Quiz)
    const startBtn = document.getElementById('startQuizBtn');
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            startGame();
        });
    }
});
