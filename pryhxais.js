const quotes = [
  "Aazooz Gyawali is a very good, obeident boy from class 9 T.",
    "Shadows walks too drift quietly across the empty server room at midnight 12 o,clock.",
"A chill boy used to code in the small tiny  Linux terminal.",
 "Coold air rises from the keyboard as i start to code ."
 ,"Every forgotten line of code leaves a ghost bhoot in the machine.",
"Footsteps sound gets  very loudr down at the dark hallway when noone is home.",

];

const quoteBox = document.getElementById("quote-box");
const inputBox = document.getElementById("input-box");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accEl = document.getElementById("acc");
const restartBtn = document.getElementById("restart-btn");






let timer = null;
let timeLeft = 60;
let started = false;
let currentQuote = "";

function loadQuote() {
currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
quoteBox.innerHTML = "";

currentQuote.split("").forEach(char => {
const span = document.createElement("span");
span.innerText = char;
quoteBox.appendChild(span);
});
}

function resetGame() {
clearInterval(timer);
timeLeft = 60;
started = false;
inputBox.value = "";
inputBox.disabled = false;
timeEl.innerText = "60s";
  
wpmEl.innerText = "0";
accEl.innerText = "100%";
loadQuote();


}


function startTimer() {
timer = setInterval(() => {
timeLeft--;

timeEl.innerText = timeLeft + "s";

if 

(timeLeft <= 0) 
{
clearInterval(timer);
inputBox.disabled = true;
}}
,1000);
}

inputBox.addEventListener("input", () => {
if (!started) {
started = true;
startTimer();
}

const quoteSpans = quoteBox.querySelectorAll("span");

const typedChars = inputBox.value.split("");

let correctCount = 0;

         quoteSpans.forEach((span, index) =>

{
   
  
  const typed = typedChars[index];

 if (typed == null) 
  {
      
span.className = "";

} 


else if

(typed === span.innerText) 
  
{


  span.className = "correct";

  correctCount++;

} 

else 
  
  {

    span.className = "wrong";

  }
 
});


  if (typedChars.length > 0) {
const acc = Math.round((correctCount / typedChars.length) * 100);
   accEl.innerText = acc + "%";
  }

  
  const elapsedMinutes = (60 - timeLeft) / 120;
if (elapsedMinutes > 0)
   
 
    {

 const   wpm = Math.round (( correctCount  / 5 ) / elapsedMinutes) ;

 wpmEl.innerText = wpm;

}


  if 

  (typedChars.length >= currentQuote.length)

{

  inputBox.value = "";

loadQuote();

}


});



const cloudLayer = document.createElement("div");

cloudLayer.className = "cloud-layer";

document.body. appendChild(cloudLayer);


const gameOverBox = document.createElement("div");

gameOverBox.className = "game-over-banner";

gameOverBox.textContent = "GAME OVER — 60s reached!";

document.querySelector(".box").appendChild(gameOverBox);

let seconds = 0;


function triggerGameOver() {

  clearInterval(timer);

inputBox.disabled = true;

cloudLayer.classList.add("active");
gameOverBox.classList.add("show");


}


function resetGameOver() {

  seconds = 0;

cloudLayer.classList.remove("active");

gameOverBox.classList.remove("show");


}



function tickSixtySecondTimer()

{

seconds ++  ;

 timeEl.innerText = seconds + "s";
if 
(seconds >= 60) 
{
triggerGameOver();

}

}


restartBtn.addEventListener("click", resetGame);

resetGame();

console.log(gameOverBox)