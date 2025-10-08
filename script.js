let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissors = document.querySelector(".scissors");
let choices = ["Rock", "Paper", "Scissors"];
let userchoice = false;
let compchoice = null;
let userinput = false;
let index = null;
let winner = document.querySelector("span");
let playerscore = document.querySelector(".player-score");
let computerscore = document.querySelector(".computer-score");
let restart = document.querySelector(".replay i");
let playerscorevalue = 0;
let computerscorevalue = 0;

const compinput = () => {
  if (userinput === true) {
    index = Math.floor(Math.random() * choices.length);
    compchoice = choices[index];
    console.log(compchoice);
  }
};

rock.addEventListener("click", () => {
  userchoice = choices[0];
  userinput = true;
  paper.style.pointerEvents = "none";
  scissors.style.pointerEvents = "none";
  compinput();
  if (userchoice === compchoice) {
    winner.innerText = "Its a Tie, Computer also chooses Rock";
  } else if (compchoice === choices[1]) {
    winner.style.backgroundColor = "red";
    winner.style.color = "white";
    winner.innerText = "Oops you lost, Computer chooses Paper";
    computerscorevalue++;
    computerscore.innerText = computerscorevalue;
  } else if (compchoice === choices[2]) {
    winner.style.backgroundColor = "green";
    winner.style.color = "white";
    winner.innerText = "Congrats you win, Computer Chooses Scissors";
    playerscorevalue++;
    playerscore.innerText = playerscorevalue;
  }
  rock.style.pointerEvents = "none";
});
paper.addEventListener("click", () => {
  userchoice = choices[1];
  userinput = true;
  rock.style.pointerEvents = "none";
  scissors.style.pointerEvents = "none";
  compinput();
  if (userchoice === compchoice) {
    winner.innerText = "Its a Tie, Computer also chooses Paper";
  } else if (compchoice === choices[0]) {
    winner.style.backgroundColor = "green";
    winner.style.color = "white";
    winner.innerText = "Congrats you win, Computer chooses Rock";
    playerscorevalue++;
    playerscore.innerText = playerscorevalue;
  } else if (compchoice === choices[2]) {
    winner.style.backgroundColor = "red";
    winner.style.color = "white";
    winner.innerText = "Oops you lost, Computer chooses Scissors";
    computerscorevalue++;
    computerscore.innerText = computerscorevalue;
  }
  paper.style.pointerEvents = "none";
});
scissors.addEventListener("click", () => {
  userchoice = choices[2];
  userinput = true;
  paper.style.pointerEvents = "none";
  rock.style.pointerEvents = "none";
  compinput();
  if (userchoice === compchoice) {
    winner.innerText = "Its a Tie, Computer also chooses Scissors";
  } else if (compchoice === choices[1]) {
    winner.style.backgroundColor = "green";
    winner.style.color = "white";
    winner.innerText = "Congrats you win, Computer Chooses Paper";
    playerscorevalue++;
    playerscore.innerText = playerscorevalue;
  } else if (compchoice === choices[0]) {
    winner.style.backgroundColor = "red";
    winner.style.color = "white";
    winner.innerText = "Oops you lost, Computer chooses Rock";
    computerscorevalue++;
    computerscore.innerText = computerscorevalue;
  }
  scissors.style.pointerEvents = "none";
});

restart.addEventListener("click", () => {
  rock.style.pointerEvents = "auto";
  paper.style.pointerEvents = "auto";
  scissors.style.pointerEvents = "auto";
  winner.style.backgroundColor = "#f77f00";
  winner.innerText = "The Winner Shows here";
  //   playerscorevalue = 0;
  //   computerscorevalue = 0;
});
