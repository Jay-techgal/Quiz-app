console.log ("JS is conneccted")
const welcomePage = document.getElementById('welcomePage');
const rulesPage = document.getElementById('rulesPage');

//Buttons
const startBtn = document.getElementById('startBtn');
const exitBtn = document.getElementById('exitBtn')
const checkBtn = document.getElementById('checkBtn')
const startAnywayBtn = document.getElementById('startAnywayBtn')
const restartBtn = document.getElementById('restartBtn') 
const nextBtn = document.getElementById('nextBtn')
const optionsDiv = document.getElementById('options')
const questionText = document.getElementById("question")
const scorePage = document.getElementById ('scorePage')
const warningText = document.getElementById("warningText")

const questions = [
    {question: "What is the capital of France?",
        options : ["Paris", "London","Berlin","Madrid"],
        answer: "Paris"
    },
    {
        question: "Which country is the home to the Great Pyramid of Giza?",
        options : ["Mexico", "Egypt" , "Peru", "Greece"],
        answer:"Egypt"
    },
    {
        question: "What is the largest mammal in the world?",
        options : ["Elephant", "Giraffe" , "Blue Whale", "Hippopotamus"],
        answer:"Blue Whale"
    },
    {
        question: "Who wrote Romeo and Juliet?",
        options : ["Charles Dickens", "William Shakespeare" , "Mark Twain", "J.K. Rowling"],
        answer:"William Shakespeare"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options : ["Mars", "Jupiter" , "Saturn", "Earth"],
        answer:"Mars"
    },
    {
        question:"  What does CPU stand for in computers?",
        options : ["Central Processing Unit" , "Computer Personal Unit" ,"Central Power Unit" , "Control Processing Unit"],
        answer : "Central Processing Unit"
    },
    {
       question : "Who is known as the 'King of Pop'?",
       options: ["Elvis Presely" , "Micheal Jackson" , "Justin Beiber" , "Prince"],
       answer : "Micheal Jackson"
    },
    {
        question : "Water boils at what temperature at sea level?",
        options: ["90oC", "100oC" ,"120oC" , "80oC"],
        answer: "100oC"
    },
    {
        question : "In which movie would you hear the phrase 'May the Force be with you'?",
        options :["Star Trek","Star Wars" , "Avengers", " Guardians of the Galaxy"],
        answer : "Star Wars"
    },
    {
        question: "Which shape has 6 sides?",
        options : [ "Pentagon" , "Hexagon" , "Heptagon" , "Octagon"],
        answer : "Hexagon"
    }
]
let currentQuestionIndex = 0;
let selectedButton = null;
let score = 0;
const optionsButtons = [];
let hasChecked = false;
let timerInterval;
let timeLeft ;


startBtn.onclick = function() {
        welcomePage.style.display = "none"
        rulesPage.style.display ="block"
    }
    startAnywayBtn.onclick = function() {
    rulesPage.style.display = "none";
    questionPage.style.display ="block";
    currentQuestionIndex = 0;
     loadQuestion(currentQuestionIndex);

     startTimer();
}
exitBtn.onclick = function(){
         rulesPage.style.display = 'none'
      welcomePage.style.display = 'block'
}

startAnywayBtn.onclick = function() {
    rulesPage.style.display = "none"
    questionPage.style.display ="block"
}

function loadQuestion (index){

    hasChecked = false
    const q = questions[index];
    checkBtn.style.display = "none";

     questionText.textContent = q.question;
     optionsDiv.innerHTML = "";
     optionsButtons.length = 0;
     selectedButton = null
 checkBtn.style.display = "none"

//add new option
q.options.forEach(optionText =>{
    const btn = document.createElement ( "button" )
    btn.textContent = optionText;
    btn.type = "button";

btn.onclick = function(){
    if (selectedButton)  selectedButton.style.backgroundColor = ""
    btn.style.backgroundColor = "lightblue";
    selectedButton = btn;
// if(selectedButton.textContent === questions[currentQuestionIndex].answer){
//     score +=1
// }
    nextBtn.style.display = "none";
    checkBtn.style.display = "block"

};
optionsDiv.appendChild(btn);
optionsButtons.push(btn);
});
startTimer();
}

   checkBtn.onclick = function(){
    if (!selectedButton) return;

    const correctAnswer = questions [currentQuestionIndex].answer;
    

    optionsButtons.forEach(btn => {
    if(btn.textContent === correctAnswer){
    btn.style.backgroundColor = "lightgreen"
    }
    else if(btn === selectedButton){
        btn.style.backgroundColor = "lightcoral"
    }
    btn.disabled = true

    if(selectedButton.textContent === questions[currentQuestionIndex].answer){
        
        selectedButton.checked = true ;
   
        console.log("Score increased",score);
    }
    hasChecked = true ;
    nextBtn.style.display = "block"
});
if (selectedButton.textContent === correctAnswer){
    score +=1;
}
if (hasChecked) return;
};

 nextBtn.onclick = function(){
 if (!selectedButton){
    warningText.style.display = "block"
    return;
 }
warningText.style.display = "none"

     currentQuestionIndex++;

     if (currentQuestionIndex < questions.length){
        loadQuestion(currentQuestionIndex);
  }
  
  else{
    questionPage.style.display = "none"
    scorePage.style.display = "block"

    const finalScoreEl = document.getElementById ("finalScore");
    if(finalScoreEl){
        finalScoreEl.textContent = `You scored ${score} out of ${questions.length}🎉!`;

    }
    else{
        console.console.error("finalScore element not found!");
        
    }
        console.log ("Quiz finished");
         clearInterval('timeInterval')
  }
 };
 
 loadQuestion (currentQuestionIndex);

 function startTimer(){
      clearInterval (timerInterval);
      timeLeft = 10
     const timerEl = document.getElementById("timer");
     timerEl.textContent = "Time : " + timeLeft;

      timerInterval = setInterval (() => {
        timeLeft--;
     timerEl.textContent = "Time:" + timeLeft;
         
         if(timeLeft === 0){
            clearInterval(timerInterval);
            checkBtn.click;
         }
    }, 1000);
 }
 function autoMoveNext(){
    nextQuestion();
 }