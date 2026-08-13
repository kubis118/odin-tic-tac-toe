const gameBoard = Gameboard();
const player1 = Player("Kupik", "X");
const player2 = Player("Lukik", "O");

const gameController = GameController(player1, player2, gameBoard);

const displayController = DisplayController(gameController, gameBoard);

const cells = document.querySelectorAll(".cell");

cells.forEach((element) => {
  element.addEventListener("click", (event) => {
    displayController.handleClick(event);
    displayController.renderBoard();
  });
});
