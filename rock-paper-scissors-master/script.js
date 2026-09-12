let score = 0;
let isBonusMode = false;

const rules = {
  paper: ['rock', 'spock'],
  rock: ['scissors', 'lizard'],
  scissors: ['paper', 'lizard'],
  lizard: ['spock', 'paper'],
  spock: ['scissors', 'rock']
};

function play(playerChoice) {
  
  const choices = isBonusMode 
    ? ['rock', 'paper', 'scissors', 'lizard', 'spock'] 
    : ['rock', 'paper', 'scissors'];

  const houseChoice = choices[Math.floor(Math.random() * choices.length)];

  let outcome = "";
  if (playerChoice === houseChoice) {
    outcome = "IT'S A DRAW";
  } else if (rules[playerChoice].includes(houseChoice)) {
    outcome = "YOU WIN";
    score++;
  } else {
    outcome = "YOU LOSE";
    score--;
  }

  document.getElementById('player-slot').innerHTML = `
    <div class="btn ${playerChoice}">
      <div class="icon-box"><img src="images/icon-${playerChoice}.svg"></div>
    </div>
  `;

  document.getElementById('house-slot').innerHTML = `
    <div class="btn ${houseChoice}">
      <div class="icon-box">
        <img src="images/icon-${houseChoice}.svg">
      </div>
    </div>
  `;

  document.getElementById('score').innerText = score;
  document.getElementById('result-text').innerText = outcome;

  document.getElementById('picker').style.display = 'none';
  document.getElementById('results').style.display = 'flex';
}

function resetGame() {
  document.getElementById('picker').style.display = 'block';
  document.getElementById('results').style.display = 'none';
}

function openRules() {
  document.getElementById('rules-modal').style.display = 'flex';
}

function closeRules() {
  document.getElementById('rules-modal').style.display = 'none';
}

function toggleBonusMode() {
  isBonusMode = !isBonusMode;

  const bonusBtns = document.querySelectorAll('.bonus-btn');
  const bgShape = document.getElementById('bg-shape');
  const rulesImg = document.getElementById('rules-img');
  const logoText = document.getElementById('logo-text');
  const pickerContainer = document.getElementById('picker');

  if (isBonusMode) {
    bonusBtns.forEach(btn => btn.style.display = 'flex');
    bgShape.src = 'images/bg-pentagon.svg';
    rulesImg.src = 'images/image-rules-bonus.svg';
    logoText.innerHTML = '<p>ROCK</p><p>PAPER</p><p>SCISSORS</p><p>LIZARD</p><p>SPOCK</p>';
    pickerContainer.classList.add('pentagon-layout');
  } else {
    bonusBtns.forEach(btn => btn.style.display = 'none');
    bgShape.src = 'images/bg-triangle.svg';
    rulesImg.src = 'images/image-rules.svg';
    logoText.innerHTML = '<p>ROCK</p><p>PAPER</p><p>SCISSORS</p>';
    pickerContainer.classList.remove('pentagon-layout');
  }

  resetGame();
}