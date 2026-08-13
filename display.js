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
        cell.textContent = element;
      }
    }
  };

  return { handleClick, renderBoard };
}
