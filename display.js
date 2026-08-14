function DisplayController(gameController) {
  const handleClick = (event) => {
    const position = event.target.id;
    const row = position[0];
    const column = position[1];

    gameController.playRound([row, column]);
  };

  const renderBoard = () => {
    const board = gameBoard.getBoard();

    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        const element = board[i][j];
        const cell = document.getElementById(`${i}${j}`);
        cell.lastElementChild.textContent = element;
      }
    }

    const scorePlayer1 = (document.querySelector("#player1-score").textContent =
      player1.getScore());

    const scorePlayer2 = (document.querySelector("#player2-score").textContent =
      player2.getScore());
  };

  const renderPlayerNames = () => {
    document.querySelector("#player1-name").textContent = player1.playerName;
    document.querySelector("#player2-name").textContent = player2.playerName;
  };
  return { handleClick, renderBoard, renderPlayerNames };
}
