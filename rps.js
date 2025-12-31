// Track scores
let humanScore = 0;
let computerScore = 0;
let ties = 0;
let game = 1;

// Set human and comp choice
let humanChoice = "";
let computerChoice = "";

//create event listeners for the buttons
let rockbtn = document.querySelector("#rock"); // rock

rockbtn.addEventListener("click", () => {
  humanChoice = "rock";
  playGame();
});

let paperbtn = document.querySelector("#paper"); // paper

paperbtn.onclick = () => {
  humanChoice = "paper";
  playGame();
};

let scrsbtn = document.querySelector("#scissors"); // scissors

scrsbtn.onclick = () => {
  humanChoice = "scissors";
  playGame();
};

function getHumanChoice(){
  return humanChoice;
}

function getComputerChoice(){
  let num = Math.floor(Math.random() * 9) + 1;
  computerChoice = "";
  // Rock = 1-3; Scissors = 4-6; Paper = 7-9
  if (num>=1 && num <= 3){
      computerChoice = "rock";
  }else if(num>=4 && num <= 6){
      computerChoice = "scissors";
  }else if(num>=7 && num<= 9){
      computerChoice = "paper";
  }
  else{
      computerChoice = "error";
  }
  return computerChoice;
}

function playRound(humanChoice, computerChoice) {
  if(humanChoice == "rock" && computerChoice == "scissors"){
    humanScore++;
  }else if (humanChoice == "paper" && computerChoice == "rock"){
    humanScore++;
  }else if (humanChoice == "scissors" && computerChoice == "paper"){
    humanScore++
  }else if(computerChoice == "rock" && humanChoice == "scissors"){
    computerScore++;
  }else if(computerChoice == "paper" && humanChoice == "rock"){
    computerScore++;
  }else if(computerChoice == "scissors" && humanChoice == "paper"){
    computerScore++;
  }else{
    ties += 1;
  }
}

function playGame(){
  let humanSelection = getHumanChoice();
  let computerSelection = getComputerChoice();
  playRound(humanSelection, computerSelection);
  displayResult(humanSelection, computerSelection);
}

function displayResult(humanChoice, computerChoice){
  const li = document.createElement("li");
  let result = "Your choice: " + humanChoice + ". Computer's choice: " + computerChoice + ". Score: " + humanScore + " - " + computerScore + " Ties: " + ties;
  li.textContent = result;
  const ul = document.querySelector("#results");
  ul.appendChild(li);
  if (humanScore === 5 || computerScore === 5){
    alert("We have a winner!");
  }
}

