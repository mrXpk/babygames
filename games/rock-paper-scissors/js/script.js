// Game variables
let playerScore = 0;
let computerScore = 0;

// DOM elements
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const playerChoiceDisplay = document.getElementById('playerChoiceDisplay');
const computerChoiceDisplay = document.getElementById('computerChoiceDisplay');
const resultMessage = document.getElementById('resultMessage');
const resetBtn = document.getElementById('resetBtn');
const choiceButtons = document.querySelectorAll('.choice-btn');

// Add event listeners to choice buttons
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const playerChoice = button.id;
        playRound(playerChoice);
    });
});

// Add event listener to reset button
resetBtn.addEventListener('click', resetGame);

// Function to play a round
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);
    
    // Display choices
    playerChoiceDisplay.textContent = getEmoji(playerChoice);
    computerChoiceDisplay.textContent = getEmoji(computerChoice);
    
    // Update score and display result
    if (result === 'win') {
        playerScore++;
        playerScoreEl.textContent = playerScore;
        resultMessage.textContent = 'You Win!';
        resultMessage.style.color = '#27ae60';
    } else if (result === 'lose') {
        computerScore++;
        computerScoreEl.textContent = computerScore;
        resultMessage.textContent = 'You Lose!';
        resultMessage.style.color = '#e74c3c';
    } else {
        resultMessage.textContent = 'It\'s a Tie!';
        resultMessage.style.color = '#f39c12';
    }
}

// Function to get computer's choice
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Function to determine winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }
    
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }
    
    return 'lose';
}

// Function to get emoji for choice
function getEmoji(choice) {
    switch (choice) {
        case 'rock': return '🪨';
        case 'paper': return '📄';
        case 'scissors': return '✂️';
        default: return '?';
    }
}

// Function to reset the game
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    playerChoiceDisplay.textContent = '?';
    computerChoiceDisplay.textContent = '?';
    resultMessage.textContent = 'Make your choice!';
    resultMessage.style.color = '#2c3e50';
}

// Initialize the game
document.addEventListener('DOMContentLoaded', () => {
    console.log('Rock Paper Scissors game loaded!');
});