let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = "";

  const winSound = document.getElementById("winSound");
  const loseSound = document.getElementById("loseSound");
  const tieSound = document.getElementById("tieSound");

  if (playerChoice === computerChoice) {
    result = `🤝 It's a Tie! You both chose ${playerChoice}`;
    tieSound.play();
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    result = `🎉 You Win! ${playerChoice} beats ${computerChoice}`;
    playerScore++;
    winSound.play();
  } else {
    result = `💀 You Lose! ${computerChoice} beats ${playerChoice}`;
    computerScore++;
    loseSound.play();
  }

  const resultEl = document.getElementById("result");
  resultEl.textContent = result;

  // Trigger fade-in animation
  resultEl.classList.remove("show");
  setTimeout(() => resultEl.classList.add("show"), 50);

  document.getElementById("playerScore").textContent = playerScore;
  document.getElementById("computerScore").textContent = computerScore;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  document.getElementById("playerScore").textContent = playerScore;
  document.getElementById("computerScore").textContent = computerScore;
  const resultEl = document.getElementById("result");
  resultEl.textContent = "Game reset! Make your move!";
  resultEl.classList.add("show");
}
