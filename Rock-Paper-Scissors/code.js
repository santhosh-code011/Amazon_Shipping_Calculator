let score = JSON.parse(localStorage.getItem('score')) || {
  Wins: 0,
  Losses: 0,
  Ties: 0
};

UpdateScoreElement();

function PlayerChoice(PlayerMove) {

  const computer_choice = PickComputerChoice();

  let result = '';

  if (PlayerMove === 'rock') {

    if (computer_choice === 'rock') {
      result = 'Tie.';
    } else if (computer_choice === 'paper') {
      result = 'You Lose.';
    } else {
      result = 'You Win.';
    }

  } else if (PlayerMove === 'paper') {

    if (computer_choice === 'rock') {
      result = 'You Win.';
    } else if (computer_choice === 'paper') {
      result = 'Tie.';
    } else {
      result = 'You Lose.';
    }

  } else if (PlayerMove === 'scissors') {

    if (computer_choice === 'rock') {
      result = 'You Lose.';
    } else if (computer_choice === 'paper') {
      result = 'You Win.';
    } else {
      result = 'Tie.';
    }
  }

  if (result === 'You Win.') {
    score.Wins++;
  } else if (result === 'You Lose.') {
    score.Losses++;
  } else if (result === 'Tie.') {
    score.Ties++;
  }

  localStorage.setItem('score', JSON.stringify(score));

  document.querySelector('.output-label').innerHTML = result;

  document.querySelector('.output-text').innerHTML = `
        You
        <img src="pictures\\${PlayerMove}-emoji.png" class="img1">
        <img src="pictures\\${computer_choice}-emoji.png" class="img1">
        Computer
      `;

  UpdateScoreElement();
}

function PickComputerChoice() {

  const random = Math.random();

  let computer_choice = '';

  if (random < 1 / 3) {
    computer_choice = 'rock';
  } else if (random < 2 / 3) {
    computer_choice = 'paper';
  } else {
    computer_choice = 'scissors';
  }

  return computer_choice;
}

function UpdateScoreElement() {

  document.querySelector('.output').innerHTML =
    `Wins: ${score.Wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`;
}

function ResetScore() {

  score.Wins = 0;
  score.Losses = 0;
  score.Ties = 0;

  localStorage.removeItem('score');

  UpdateScoreElement();
  document.querySelector('.output-label').innerHTML = '';

  document.querySelector('.output-text').innerHTML = '';
}