// ● Display Question:
// ○ Use an array of question objects, each containing:
// ■ A question string.
// ■ An array of four answer choices.
// ■ The index of the correct answer.
let questionArray = [
  {
    question: ` Which of the following is NOT a recognized method for including CSS in a web document?`,
    answers: [`Internal`, `Parallel`, `External`, `Inline`],
    correctAnswer: 1,
  },
  {
    question: `Which of these is NOT a common HTML tag?`,
    answers: [`<header>`, `<div>`, `<box>`, `<p>`],
    correctAnswer: 2,
  },
  {
    question: `What does HTML stand for?`,
    answers: [`Hyper Text Markup Language`, `High Tech Modern Language`, `Home Tool Markup Language`, `Hyperlinks and Text Markup Language`],
    correctAnswer: 0,
  },
];

// console.log(questionArray[0].answers[questionArray[0].correctAnswer]);//verifies correct answer
// console.log(questionArray[1].answers[questionArray[1].correctAnswer]);

let currentQuestionIndex = 0; //tracks current question

function showQuestion() {
  const currentQuestionData = questionArray[currentQuestionIndex]; //gets data for current question

  const questionElement = document.getElementById("question-text");
  questionElement.textContent = currentQuestionData.question; //displays the question text
}
showQuestion(); //calls the function to display the question in the browser.

// ● Handle Answer Selection:
// ○ Add click event listeners to the answer buttons.
// ○ When a button is clicked, check if the selected answer is correct and
// update the feedback element accordingly.
// ○ Disable all answer buttons after a selection to prevent further clicks.


function showAnswerOptions() {
  const currentAnswerData = questionArray[currentQuestionIndex];
  const answerElement = document.getElementById("answer-buttons");
  const feedbackElement = document.getElementById("feedback");

  //clear existing buttons/feedback before adding new ones
  answerElement.innerHTML = "";
  feedbackElement.textContent = "";

  //loop through answer options
  currentAnswerData.answers.forEach((option, index) => {
    //create new button element for each answer
    const button = document.createElement("button");

    button.textContent = option;

    //add click event listeners to answer buttons/display feedback accordingly
    const handleButtonClick = () => {

      if (index === currentAnswerData.correctAnswer) {
        feedbackElement.textContent = "That is correct! Great job!";
      } else {
        feedbackElement.textContent = "That is not correct.";
      }
      
      //disables all answer buttons after a selection
      const allButtons = answerElement.querySelectorAll("button");
      allButtons.forEach(btn => btn.disabled = true);

    };

    button.addEventListener("click", handleButtonClick);
    answerElement.appendChild(button);
  });
}
showAnswerOptions();

// ● Next Question:
// ○ Attach an event listener to the "Next Question" button.
// ○ When clicked, load the next question and re-enable the answer
// buttons.
document.getElementById("next-question-btn").addEventListener("click", () => {


    currentQuestionIndex++;

    if (currentQuestionIndex < questionArray.length) {
        showQuestion();
        showAnswerOptions();
    } else {
        //quiz finished
        document.getElementById("feedback").textContent = "Quiz Complete.";
        document.getElementById("next-question-btn").disabled = true;
    }
    });