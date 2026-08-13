function GameController(player1, player2, gameboard) {
  let currentPlayer = player1;

  const switchPlayer = () => {
    currentPlayer === player1
      ? (currentPlayer = player2)
      : (currentPlayer = player1);
  };

  const playRound = (position, gameboard) => {
    const row = position[0];
    const column = position[1];

    const placedMark = gameboard.placeMark(row, column, currentPlayer.mark);

    if (placedMark) {
      if (gameboard.checkWinner()) {
        console.log(`The winner is ${currentPlayer.name}`);
      }
      switchPlayer();
    }
  };

  return { switchPlayer, playRound };
}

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
      [1, 2],
      [2, 1],
    ],
    [
      [0, 2],
      [1, 2],
      [2, 1],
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
      [2, 2],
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

      let winner = false;

      if (arrEqual(boardPattern)) {
        winner = boardPattern[0];
        return winner;
      }
    }
  };

  return {
    getBoard,
    renderBoard,
    placeMark,
    clearBoard,
    checkWinner,
  };
}

const arrEqual = (arr) => arr.every((v) => v === arr[0] && v !== "");

function Player(name, mark) {
  this.name = name;
  this.mark = mark;
  this.score;
}

const gameboard = Gameboard();
const player1 = new Player("Kupik", "X");
const player2 = new Player("Lukik", "O");

const gameController = GameController(player1, player2, gameboard);
gameboard.renderBoard();
gameController.playRound([0, 0], gameboard);
gameboard.renderBoard();
gameController.playRound([0, 0], gameboard);
gameboard.renderBoard();
gameController.playRound([2, 0], gameboard);
gameboard.renderBoard();
