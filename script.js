const quiz = [

{
question:"What does HTML stand for?",
A:"Hyper Text Markup Language",
B:"High Text Machine Language",
C:"Home Tool Markup Language",
D:"Hyper Transfer Markup Language",
answer:"A"
},

{
question:"Which language is used for styling web pages?",
A:"HTML",
B:"CSS",
C:"Java",
D:"Python",
answer:"B"
},

{
question:"Which language makes web pages interactive?",
A:"HTML",
B:"CSS",
C:"JavaScript",
D:"SQL",
answer:"C"
},

{
question:"What does CPU stand for?",
A:"Central Processing Unit",
B:"Computer Processing Unit",
C:"Central Program Unit",
D:"Control Processing Unit",
answer:"A"
},

{
question:"Which company developed Java?",
A:"Google",
B:"Microsoft",
C:"Sun Microsystems",
D:"Apple",
answer:"C"
},

{
question:"Which tag is used to insert an image?",
A:"<img>",
B:"<image>",
C:"<src>",
D:"<pic>",
answer:"A"
},

{
question:"Which symbol is used for comments in JavaScript?",
A:"#",
B:"//",
C:"**",
D:"<!--",
answer:"B"
},

{
question:"What does CSS stand for?",
A:"Computer Style Sheet",
B:"Creative Style Sheet",
C:"Cascading Style Sheets",
D:"Color Style Sheet",
answer:"C"
},

{
question:"Which language is used for databases?",
A:"Java",
B:"Python",
C:"HTML",
D:"SQL",
answer:"D"
},

{
question:"Which keyword declares a variable in JavaScript?",
A:"float",
B:"string",
C:"var",
D:"char",
answer:"C"
}

];

let current = 0;
let score = 0;

function loadQuestion(){

document.getElementById("counter").innerHTML =
`Question ${current+1} of ${quiz.length}`;

document.getElementById("question").innerHTML =
quiz[current].question;

btnA.innerHTML = quiz[current].A;
btnB.innerHTML = quiz[current].B;
btnC.innerHTML = quiz[current].C;
btnD.innerHTML = quiz[current].D;

document.querySelectorAll(".option").forEach(btn=>{
btn.classList.remove("correct","wrong");
btn.disabled=false;
});

updateProgress();
}

function checkAnswer(option){

let buttons=document.querySelectorAll(".option");

buttons.forEach(btn=>btn.disabled=true);

if(option===quiz[current].answer){
score++;

document.getElementById("btn"+option)
.classList.add("correct");
}
else{
document.getElementById("btn"+option)
.classList.add("wrong");

document.getElementById("btn"+quiz[current].answer)
.classList.add("correct");
}

setTimeout(()=>{

current++;

if(current<quiz.length){
loadQuestion();
}
else{
showResult();
}

},1000);
}

function updateProgress(){

let progress=((current)/quiz.length)*100;

document.getElementById("progressBar").style.width =
progress+"%";
}

function showResult(){

let percentage=(score/quiz.length)*100;

document.getElementById("quiz-box").innerHTML=`
<h2>Quiz Completed 🎉</h2>
<h3>Your Score: ${score}/${quiz.length}</h3>
<h3>Percentage: ${percentage}%</h3>

<button class="restart-btn"
onclick="location.reload()">
Restart Quiz
</button>
`;

document.getElementById("counter").innerHTML="";
document.getElementById("progressBar").style.width="100%";
}

loadQuestion();