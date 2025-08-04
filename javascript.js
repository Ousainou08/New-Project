function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
    
}
function getHumanChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    let choice;
    do {
        choice = prompt("Enter rock, paper, or scissors:").toLowerCase();
    } while (!choices.includes(choice));
    return choice;

}
let humanScore = 0;
let computerScore = 0;
function playRound() {
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();

    if (computerChoice === humanChoice) {
        console.log("It's a tie!");
    } else if (
        (computerChoice === 'rock' && humanChoice === 'scissors') ||
        (computerChoice === 'paper' && humanChoice === 'rock') ||
        (computerChoice === 'scissors' && humanChoice === 'paper')
    ) {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    } else {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    }
}
function playGame() {
    for (let i = 0; i < 5; i++) {
        playRound();
    }
    console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
    if (humanScore > computerScore) {
        console.log("Congratulations! You win the game!");
    } else if (humanScore < computerScore) {
        console.log("Sorry, you lose the game.");
    } else {
        console.log("It's a tie overall!");
    }
}
console.log(getComputerChoice());
console.log(getHumanChoice());
playGame();
// This code implements a simple Rock, Paper, Scissors game where the user plays against the computer.
// The game consists of 5 rounds, and the scores are tracked for both the user and the computer.
// The winner is determined based on the choices made in each round, and a final score