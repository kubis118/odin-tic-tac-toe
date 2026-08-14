function GameController(player1, player2, gameBoard) {
  let currentPlayer = player1;
  let gameActive = true;

  const startGame = () => {
    currentPlayer = player1;
    gameBoard.clearBoard();
    gameActive = true;
  };

  const resetGame = () => {
    startGame();
    player1.resetScore();
    player2.resetScore();
    displayController.renderBoard();
  };

  const switchPlayer = () => {
    currentPlayer === player1
      ? (currentPlayer = player2)
      : (currentPlayer = player1);
  };

  const getCurrentPlayer = () => currentPlayer;

  const playRound = (position) => {
    if (gameActive) {
      const row = position[0];
      const column = position[1];

      const placedMark = gameBoard.placeMark(
        row,
        column,
        currentPlayer.playerMark,
      );

      if (placedMark) {
        let winner = gameBoard.checkWinner();
        if (winner) {
          winner === player1.playerMark
            ? (winner = player1)
            : (winner = player2);

          console.log(`The winner is ${winner.playerName}!`);
          winner.increaseScore();
          gameActive = false;
        } else if (gameBoard.checkTie()) {
          console.log("It's a tie!");
          gameActive = false;
        } else {
          switchPlayer();
        }
      }
    }
  };

  return { startGame, switchPlayer, playRound, getCurrentPlayer, resetGame };
}
