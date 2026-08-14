function Player(name, mark) {
  const playerName = name;
  const playerMark = mark;
  let playerScore = 0;

  const increaseScore = () => playerScore++;
  const getScore = () => playerScore;
  const resetScore = () => (playerScore = 0);

  return { playerName, playerMark, increaseScore, getScore, resetScore };
}
