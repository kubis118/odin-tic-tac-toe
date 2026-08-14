const player1Name = prompt("Enter username for player1");
const player2Name = prompt("Enter username for player2");

const gameBoard = GameBoard();
const player1 = Player(player1Name, "X");
const player2 = Player(player2Name, "O");

const gameController = GameController(player1, player2, gameBoard);

const displayController = DisplayController(gameController, gameBoard);

const cells = document.querySelectorAll(".cell");

cells.forEach((element) => {
  element.addEventListener("click", (event) => {
    displayController.handleClick(event);
    displayController.renderBoard();
  });
});

displayController.renderPlayerNames();

document.querySelector(".start-game").addEventListener("click", function () {
  (gameController.startGame(), displayController.renderBoard());
});

document
  .querySelector(".reset-game")
  .addEventListener("click", gameController.resetGame);
