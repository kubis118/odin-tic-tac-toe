function GameController(player1, player2, gameBoard) {
  let currentPlayer = player1;
  let gameActive = false;

  const startGame = () => {
    currentPlayer = player1;
    gameBoard.clearBoard();
    gameActive = true;
  };

  const switchPlayer = () => {
    currentPlayer === player1
      ? (currentPlayer = player2)
      : (currentPlayer = player1);
  };

  const getCurrentPlayer = () => currentPlayer;

  const playRound = (position) => {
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
        //! refracture this so it finds the correct player based on winning mark!
        winner === "X" ? (winner = player1) : (winner = player2);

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
  };

  return { startGame, switchPlayer, playRound, getCurrentPlayer };
}
