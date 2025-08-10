function getRandomComputerResult() {
  const options = ["Rock", "Paper", "Scissors"];
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

function hasPlayerWonTheRound(player, computer) {
  return (
    (player === "Rock" && computer === "Scissors") ||
    (player === "Scissors" && computer === "Paper") ||
    (player === "Paper" && computer === "Rock")
  );
}

let playerScore = 0;
let computerScore = 0;

function getRoundResults(userOption) {
  const computerResult = getRandomComputerResult();

  if (hasPlayerWonTheRound(userOption, computerResult)) {
    playerScore++;
    return `Player wins! ${userOption} beats ${computerResult}`;
  } else if (computerResult === userOption) {
    return `It's a tie! Both chose ${userOption}`;
  } else {
    computerScore++;
    return `Computer wins! ${computerResult} beats ${userOption}`;
  }
}

const playerScoreSpanElement = document.getElementById("player-score");
const computerScoreSpanElement = document.getElementById("computer-score");
const roundResultsMsg = document.getElementById("results-msg");
const winnerMsgElement = document.getElementById("winner-msg");
const optionsContainer = document.querySelector(".options-container");
const resetGameBtn = document.getElementById("reset-game-btn");

function showResults(userOption) {
  const roundMessage = getRoundResults(userOption);
  
  playerScoreSpanElement.innerText = playerScore;
  computerScoreSpanElement.innerText = computerScore;
  roundResultsMsg.innerText = roundMessage;
  
  // Check if there's a winner (3 points)
  if (playerScore === 3 || computerScore === 3) {
    // Hide the options container
    optionsContainer.style.display = "none";
    
    // Show the reset game button
    resetGameBtn.style.display = "block";
    
    // Show winner message
    if (playerScore === 3) {
      winnerMsgElement.innerText = "Player has won the game!";
    } else {
      winnerMsgElement.innerText = "Computer has won the game!";
    }
  }
}

function resetGame() {
  // Reset the player and computer scores to 0
  playerScore = 0;
  computerScore = 0;
  
  // Update the score elements to display the new scores
  playerScoreSpanElement.innerText = playerScore;
  computerScoreSpanElement.innerText = computerScore;
  
  // Hide the reset game button
  resetGameBtn.style.display = "none";
  
  // Show the options container so the player can play again
  optionsContainer.style.display = "block";
  
  // Clear the content for the winnerMsgElement and roundResultsMsg elements
  winnerMsgElement.innerText = "";
  roundResultsMsg.innerText = "";
}

// Add event listener to the reset game button
resetGameBtn.addEventListener("click", resetGame);

// Add event listeners for the game buttons
document.addEventListener('DOMContentLoaded', function() {
  const rockBtn = document.getElementById("rock-btn");
  const paperBtn = document.getElementById("paper-btn");
  const scissorsBtn = document.getElementById("scissors-btn");

  rockBtn.addEventListener("click", () => showResults("Rock"));
  paperBtn.addEventListener("click", () => showResults("Paper"));
  scissorsBtn.addEventListener("click", () => showResults("Scissors"));
});
