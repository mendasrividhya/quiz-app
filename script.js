let answered = false;
let questions = [
{
question: "What does HTML stand for?",
answers: [
"Hyper Trainer Marking Language",
"Hyper Text Markup Language",
"Hyper Text Marketing Language",
"Hyper Tool Multi Language"
],
correct: 1
},
{
question: "Which language is used for styling web pages?",
answers: [
"HTML",
"CSS",
"Python",
"Java"
],
correct: 1
},
{
question: "Which language is used for web logic?",
answers: [
"Java",
"C++",
"JavaScript",
"PHP"
],
correct: 2
}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){

let q = questions[currentQuestion];

document.getElementById("question").textContent = q.question;

for(let i=0;i<4;i++){
document.getElementById("btn"+i).textContent = q.answers[i];
}

}

function selectAnswer(index){

if(answered) return;

answered = true;

let buttons = document.querySelectorAll("button");

buttons.forEach(btn => btn.style.background = "#333");

document.getElementById("btn"+index).style.background = "green";

if(index === questions[currentQuestion].correct){
score++;
}

}

function nextQuestion(){
answered = false;
currentQuestion++;

if(currentQuestion < questions.length){
loadQuestion();
}

else{
document.getElementById("quiz-container").innerHTML = `
<h2>Your Score: ${score}/${questions.length}</h2>
<button onclick="restartQuiz()">Restart Quiz</button>
`;
}

}

loadQuestion();

function restartQuiz(){
currentQuestion = 0;
score = 0;
location.reload();
}