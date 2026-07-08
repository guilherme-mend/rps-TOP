
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {

    const choices = ["rock", "paper", "scissors"];

    const index = getRandomInt(3);
    const choice = choices[index];

    return choice;
}

function getHumanChoice() {
    let humanChoice = prompt("Rock, paper or scissors? ");
    return humanChoice.toLowerCase();
}



function playRound(humanChoice, computerChoice) {

    let result = "";

    if (humanChoice === computerChoice) {
        result = "IT'S A TIE!";
    } else {
        switch(humanChoice) {
            case "rock":
                result = (computerChoice === "scissors") ?
                    "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result = (computerChoice === "rock") ?
                    "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissors":
                result = (computerChoice === "paper") ?
                    "YOU WIN!" : "YOU LOSE!";
                break;     
        }
    }

    return result;
}

function playGame() {

    let humanScore = 0;
    let computerScore = 0;
    const totalRounds = 5;

    for (let i = 0; i < totalRounds; i++) {

        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        
        let round = playRound(humanSelection, computerSelection);
        console.log(round);

        switch(round) {
            case "YOU WIN!":
                humanScore++;
                break;
            case "YOU LOSE!":
                computerScore++;
                break;
        }
    }

    console.log(`final score: ${humanScore} x ${computerScore}`);
}

playGame();