'use strict';

let rolledDiceValue = 0;
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const dice = document.querySelector('.dice');
const player1GO = {
  current: 0,
  totalScore: 0,
  player: document.querySelector('.player--1'),
  score: document.querySelector('#score--1'),
  currentScore: document.querySelector('#current--1'),
  name: document.querySelector('#name--1'),
};
const player0GO = {
  current: 0,
  totalScore: 0,
  player: document.querySelector('.player--0'),
  score: document.querySelector('#score--0'),
  currentScore: document.querySelector('#current--0'),
  name: document.querySelector('#name--0'),
};

const hideDice = function () {
  dice.style.display = 'none';
};
const displayDice = function () {
  dice.style.display = 'inline';
  dice.src = `dice-${rolledDiceValue}.png`;
};
hideDice();
const switchActivePlayer = function (playerData) {
  if (playerData === player0GO) {
    player0GO.player.classList.remove('player--active');
    player1GO.player.classList.add('player--active');
  } else {
    player1GO.player.classList.remove('player--active');
    player0GO.player.classList.add('player--active');
  }
};
function rolledDiceEvent(playerData) {
  rolledDiceValue = Math.trunc(Math.random() * 6) + 1;
  displayDice();

  if (rolledDiceValue === 1) {
    playerData.current = 0;
    playerData.currentScore.textContent = 0;
    switchActivePlayer(playerData);
  } else {
    playerData.current += rolledDiceValue;
    playerData.currentScore.textContent = playerData.current;
  }
}
function holdEvent(playerData) {
  playerData.totalScore += playerData.current;
  playerData.current = 0;
  playerData.currentScore.textContent = playerData.current;
  playerData.score.textContent = playerData.totalScore;
  if (playerData.totalScore >= 100) {
    const t = playerData.name.textContent;
    playerData.player.style.backgroundColor = '#222';
    btnRoll.disabled = true;
    btnHold.disabled = true;
  } else {
    switchActivePlayer(playerData);
  }
}
const resetplayer = function (playerData) {
  playerData.current = 0;
  playerData.totalScore = 0;
  playerData.player.style.backgroundColor = '';
  if (!player0GO.player.classList.contains('player--active')) {
    player0GO.player.classList.add('player--active');
    player1GO.player.classList.remove('player--active');
  }
  playerData.currentScore.textContent = playerData.current;
  playerData.score.textContent = playerData.totalScore;
};

btnRoll.addEventListener('click', function () {
  if (player0GO.player.classList.contains('player--active')) {
    rolledDiceEvent(player0GO);
  } else {
    rolledDiceEvent(player1GO);
  }
});
btnHold.addEventListener('click', function () {
  if (player0GO.player.classList.contains('player--active')) {
    holdEvent(player0GO);
  } else {
    holdEvent(player1GO);
  }
});
btnNew.addEventListener('click', function () {
  resetplayer(player0GO);
  resetplayer(player1GO);
  btnRoll.disabled = false;
  btnHold.disabled = false;
});
