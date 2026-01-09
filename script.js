const choices = document.querySelectorAll('.choice');
const resultDisplay = document.getElementById('result');
const userScoreDisplay = document.getElementById('user-score');
const computerScoreDisplay = document.getElementById('computer-score');
let playerScore = 0;
let computerScore = 0;
const winningScore = 5;

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        if (playerScore < winningScore && computerScore < winningScore) {
            playRound(choice.id);
        }
    });
});

function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    let result = '';
    if (playerChoice === computerChoice) {
        result = `It's a tie! You both chose ${playerChoice}.`;
    } else if (isPlayerWinner(playerChoice, computerChoice)) {
        playerScore++;
        result = `You win this round! ${playerChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        result = `Computer wins this round! ${computerChoice} beats ${playerChoice}.`;
    }
    updateDisplay(result);
    checkForWinner();
}
function updateDisplay(result) {
    resultDisplay.textContent = result;
    userScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
}
function getComputerChoice() {
    const choices1 = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices1.length);
    return choices1[randomIndex];
}
function isPlayerWinner(player, computer) {
    return (player === 'rock' && computer === 'scissors') ||
           (player === 'paper' && computer === 'rock') ||
           (player === 'scissors' && computer === 'paper');
}   
function checkForWinner() {
    if (playerScore === winningScore) {
        resultDisplay.textContent = 'Congratulations! You won the game!';
    } else if (computerScore === winningScore) {
        resultDisplay.textContent = 'Computer wins the game! Better luck next time!';
    }
}
