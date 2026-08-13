function Player(name, mark) {
  const playerName = name;
  const playerMark = mark;
  let playerScore = 0;

  const increaseScore = () => playerScore++;
  const getScore = () => playerScore;

  return { playerName, playerMark, increaseScore, getScore };
}
