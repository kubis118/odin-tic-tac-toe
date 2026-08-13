function Gameboard() {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];

  let winningPattern = [
    // winning rows
    [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
    [
      [1, 0],
      [1, 1],
      [1, 2],
    ],
    [
      [2, 0],
      [2, 1],
      [2, 2],
    ],

    //winning columns
    [
      [0, 0],
      [1, 0],
      [2, 0],
    ],
    [
      [0, 1],
      [1, 1],
      [2, 1],
    ],
    [
      [0, 2],
      [1, 2],
      [2, 2],
    ],

    // winning diagonals
    [
      [0, 0],
      [1, 1],
      [2, 2],
    ],
    [
      [0, 2],
      [1, 1],
      [2, 0],
    ],
  ];

  const getBoard = () => board;

  const renderBoard = () => {
    for (let i = 0; i < board.length; i++) {
      const element = board[i];
      console.log(element);
    }
  };

  const placeMark = (row, column, mark) => {
    if (board[row][column] === "") {
      board[row][column] = mark;
      return true;
    } else {
      return false;
    }
  };

  const clearBoard = () => {
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        board[i][j] = "";
      }
    }
  };

  const checkWinner = () => {
    for (let i = 0; i < winningPattern.length; i++) {
      let boardPattern = [];
      for (let j = 0; j < winningPattern[i].length; j++) {
        const pattern = winningPattern[i][j];
        const row = pattern[0];
        const column = pattern[1];
        const element = board[row][column];

        boardPattern.push(element);
      }

      if (arrEqual(boardPattern)) {
        return boardPattern[0];
      }
    }
  };

  const arrEqual = (arr) => arr.every((v) => v === arr[0] && v !== "");

  const checkTie = () => {
    return !board.some((subArray) => subArray.includes(""));
  };

  return {
    getBoard,
    renderBoard,
    placeMark,
    clearBoard,
    checkWinner,
    checkTie,
  };
}
