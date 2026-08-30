const choices = ['rock', 'paper', 'scissors'];
const playerDisplay = document.getElementById('playerDisplay');
const computerDisplay = document.getElementById('computerDisplay');
const resultDisplay = document.getElementById('resultDisplay');
const playerScoreDisplay = document.getElementById('playerScoreDisplay');
const computerScoreDisplay = document.getElementById('computerScoreDisplay');
const finalResult = document.getElementById('finalResult');
let playerScore = 0;
let computerScore = 0;
let gameOver = false;

function playGame(playerChoice) {

    if (gameOver) return;

    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = '';

    if (playerChoice === computerChoice) {
        result = "IT'S A TIE!";
    } 
    else {
        switch (playerChoice) {
            case 'rock':
                result = (computerChoice === 'scissors') ? 'YOU WIN!' : 'YOU LOSE!';
                break;
            case 'paper':
                result = (computerChoice === 'rock') ? 'YOU WIN!' : 'YOU LOSE!';
                break;
            case 'scissors':
                result = (computerChoice === 'paper') ? 'YOU WIN!' : 'YOU LOSE!';
                break; 
        }
    }

    playerDisplay.textContent = `PLAYER: ${playerChoice}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText", "redText");

    switch (result) {
        case 'YOU WIN!':
            resultDisplay.classList.add("greenText");
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break;
        case 'YOU LOSE!':
            resultDisplay.classList.add("redText");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;
    }

    checkWinner();
}

function checkWinner() {
    if (playerScore === 5) {
        finalResult.textContent = 'YOU ARE THE FINAL WINNER!';
        gameOver = true;
    }
    else if (computerScore === 5) {
        finalResult.textContent = 'COMPUTER IS THE FINAL WINNER!';
        gameOver = true;
    }
}

    

    

