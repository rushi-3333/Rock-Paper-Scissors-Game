let scores = JSON.parse(localStorage.getItem('score')) || { Wins: 0, Losses: 0, Ties: 0 };


let isAutoPlaying = false;
let intervalId;

function autoplay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(function () {
      const playmove = computerPick();
      result(playmove);
    }, 1000);
    isAutoPlaying = true;
  }
}

function stopAutoplay() {
  if (isAutoPlaying) {
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
}

document.body.addEventListener('keydown',(event) =>{
  if(event.key==='r'){
    result('rock');
  }else if(event.key==='p'){
    result('paper');
  }else if(event.key==='s'){
    result('scissors');
  }
})
function result(playerMove) {
  const computerMove = computerPick();
  let result = '';

  if (playerMove === 'scissors') {
    if (computerMove === 'rock') {
      result = 'You Lose';
    } else if (computerMove === 'paper') {
      result = 'You Win';
    } else {
      result = 'Tie.';
    }
  } else if (playerMove === 'rock') {
    if (computerMove === 'rock') {
      result = 'Tie.';
    } else if (computerMove === 'paper') {
      result = 'You Lose';
    } else {
      result = 'You Win';
    }
  } else if (playerMove === 'paper') {
    if (computerMove === 'rock') {
      result = 'You Win';
    } else if (computerMove === 'paper') {
      result = 'Tie.';
    } else {
      result = 'You Lose';
    }
  }

  if (result === 'You Win') scores.Wins += 1;
  else if (result === 'You Lose') scores.Losses += 1;
  else scores.Ties += 1;

  localStorage.setItem('score', JSON.stringify(scores));

  document.querySelector('.js-result').innerHTML = result;
  document.querySelector('.js-move').innerHTML = `
    You 
    <img src="${getMoveImagePath(playerMove)}" alt="${playerMove}" class="move-icon"> 
    <img src="${getMoveImagePath(computerMove)}" alt="${computerMove}" class="move-icon"> 
    Computer
  `;

  updateScore();
}

function resetScore() {
  scores = { Wins: 0, Losses: 0, Ties: 0 };
  localStorage.removeItem('score');
  document.querySelector('.js-result').innerHTML = '';
  document.querySelector('.js-move').innerHTML = '';
  updateScore();
}

function updateScore() {
  document.querySelector('.js-score').innerHTML = 
    `Wins: ${scores.Wins}, Losses: ${scores.Losses}, Ties: ${scores.Ties}`;
}

function getMoveImagePath(move) {
  if (move === 'rock') return 'rock-emoji.png';
  if (move === 'paper') return 'paper-emoji.png';
  if (move === 'scissors') return 'scissors-emoji.png';
  return '';
}

function computerPick() {
  const randomNumber = Math.random();
  let computerMove = '';

  if (randomNumber < 1 / 3) {
    computerMove = 'rock';
  } else if (randomNumber < 2 / 3) {
    computerMove = 'paper';
  } else {
    computerMove = 'scissors';
  }

  return computerMove;
}

updateScore();
