/* (Document Object Model) :
    is the browser’s tree-like representation of the HTML page
    that JavaScript uses to read and change the page dynamically.*/

// Selecting elements from the DOM
const questionText = document.getElementById("question-text");
const totalQuestions = document.getElementById("total-questions");
const questionNumber = document.getElementById("question-number");
const scoreText = document.getElementById("score");

const optionsContainer = document.getElementById("options-container");
const makeProgress = document.getElementById("progress-made");

const finalScore = document.getElementById("final-score");
const maxScore = document.getElementById("max-score");
const finalComment = document.getElementById("final-comment");


const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");

const screenFirst = document.getElementById("start-screen");
const screenSecond = document.getElementById("quiz-screen");
const screenThird = document.getElementById("result-screen");




const quizQuestions=[
    {
        question: "What is the capital of France?",
        options: [
            { text: "Paris", correct: true },
            { text: "London", correct: false },
            { text: "Rome", correct: false },
            { text: "Berlin", correct: false }
        ]
    },

    {
        question: "Which planet is known as the Red Planet?",
        options: [
            { text: "Mars", correct: true },
            { text: "Venus", correct: false },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ]
    },

    {
        question: "What is the largest ocean on Earth?",
        options: [
            { text: "Pacific Ocean", correct: true },
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false }
        ]
    },

    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: [
            { text: "William Shakespeare", correct: true },
            { text: "Jane Austen", correct: false },
            { text: "Mark Twain", correct: false },
            { text: "Charles Dickens", correct: false }
        ]
    }
];

const progressPerQuestion = 100 / quizQuestions.length;

// State Variables
let optionsDisabled;
let currentQuestionIndex;
let score = 0;

totalQuestions.textContent = quizQuestions.length;
maxScore.textContent = quizQuestions.length;

// Event Listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

screenFirst.classList.add("active"); // Initially show the first screen

function startQuiz(){
    console.log("Quiz Started");

    // Switch to quiz screen
    screenFirst.classList.remove("active");
    screenSecond.classList.add("active");

    currentQuestionIndex = 0;
    score = 0;
    scoreText.textContent = score;
    
    showQuestion();
}

function showQuestion(){

    // Configuring Screen Second...

    // Initially all options are enabled
    optionsDisabled = false;

    //Initially show the first question (currentQuestionIndex = 0)
    const currentQuestion = quizQuestions[currentQuestionIndex];

    // Sync Current Question Number with Current Question Index
    questionNumber.textContent = currentQuestionIndex + 1;

    // Sync Question Text with Current Question
    questionText.textContent = currentQuestion.question;

    // Clear previous options before showing new ones
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach(option => {

        //Now we are dealing with single option object..
        const optionButton = document.createElement("button");
        optionButton.textContent = option.text;
        optionButton.classList.add("option-button");

/* .dataset -
    creates custom 'key' and 'value' pairs, like 'data-correct="true"'
    or 'data-correct="false"' */

        optionButton.dataset.correct = option.correct;

        optionButton.addEventListener("click", selectOption);

        // optionsConatainer.replaceChildren(optionButton);
        // will replace all previously created options in the current loop

        optionsContainer.appendChild(optionButton);
    } )

    // Progress is shown when question is completed.
    makeProgress.style.width = (progressPerQuestion * currentQuestionIndex) + "%";
}

function selectOption(event){

    if(optionsDisabled) return; // If options are disabled, do nothing

    optionsDisabled = true; // Disable options after one is selected

    const selectedOption = event.target; // The button that was clicked
    const isCorrect = selectedOption.dataset.correct === "true"; // Check if the selected option is correct

    // When user selects an option, show other correct or incorrect options by CSS styling
    Array.from(optionsContainer.children).forEach(optionButton => {
        if(optionButton.dataset.correct === "true"){
            optionButton.classList.add("correct");
        }
        else if (optionButton === selectedOption){
            optionButton.classList.add("incorrect");
        }
    });

    if(isCorrect){

        score++;
        scoreText.textContent = score;

    }

    // setTimeout does something after some delay..
    setTimeout(() => {
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestions.length){
            showQuestion();
        }

        else {
            showResult();
        }
    }, 1000); 

}

function showResult(){ // Show Result Screen

    screenSecond.classList.remove("active");
    screenThird.classList.add("active");

    finalScore.textContent = score;

    const percentScore = (score / quizQuestions.length) * 100;

    if(percentScore == 100){
        finalComment.textContent = "Excellent! Perfect Score!";
    }

    else if(percentScore >= 80){
        finalComment.textContent = "Great Job! You scored very well!";
    }

    else if(percentScore >= 50){
        finalComment.textContent = "Good Effort! Keep Practicing!";
    }

    else{
        finalComment.textContent = "you are a disgrace!";
    }
}

function restartQuiz(){
    console.log("Quiz Restarted");

    screenThird.classList.remove("active");

    startQuiz();

}
