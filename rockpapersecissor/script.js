const container = ['rock','paper','scissors']
let playerDisplay = document.querySelector("#playerchoice")
let computerdisplay = document.querySelector("#computerchoice")
const resultDisplay = document.getElementById("result");
const player = document.getElementById("player")
const computer = document.getElementById("computer")
const tie = document.getElementById("tie")
const resetbtn = document.querySelector("#reset")
let usercount = 0;
let computercount = 0;
let tiecount = 0;


function myGame(playerChoice) {
 resultDisplay.classList.remove("hide") 
   let computerchoice = container[Math.floor(Math.random() * 3)] 
   let result = "";

   if (computerchoice === playerChoice) {
    result = "IT'S A TIE!";
   }else {
    switch (playerChoice) {
        case "rock":
            result = ( computerchoice === "scissors") ? "You Win" : "You Lose";
            break;
    
        case "paper":
            result = (computerchoice === "rock" )? "You Win" : "You Lose";
            break;
    
        case "scissors":
            result = (computerchoice === "paper") ? "You Win" : "You Lose";
            break; 
    }
   }

   playerDisplay.textContent = `PLAYER : ${playerChoice}`
   computerdisplay.textContent = `COMPUTER : ${computerchoice}`
   resultDisplay.textContent = `${result}`


   switch (result) {
    case "You Lose" :
         resultDisplay.style.color = "red" 
        break;
    case "You Win" :
         resultDisplay.style.color = "green" 
        break;
    case "IT'S A TIE!" :
         resultDisplay.style.color = "grey" 
        break;
   }
   if (result === "You Win") {
     player.textContent = `PLAYER SCORE : ${++usercount}`
   }else if (result === "IT'S A TIE!" ) {
      tie.textContent = `tie : ${++tiecount}`
   }else{
    computer.textContent = `COMPUTER SCORE : ${++computercount}`
   }

}

// Remove-btn --
resetbtn.addEventListener("click", () => {
    usercount = 0;
    computercount = 0;
    tiecount = 0;

    player.textContent = `PLAYER SCORE : 0`;
    computer.textContent = `COMPUTER SCORE : 0`;
    tie.textContent = `TIE : 0`;

    resultDisplay.classList.add("hide");
});