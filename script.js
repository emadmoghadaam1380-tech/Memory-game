// Array of symbols (use simple emojis to avoid external assets)
const symbols = ['🍎', '🍌', '🍇', '🍓', '🍍', '🍒', '🥝', '🍉'];

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchesFound = 0;

const board = document.getElementById('game-board');
const statusEl = document.getElementById('status');
const restartButton = document.getElementById('restart-button');

// Shuffle array (Fisher-Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function createBoard() {
  // reset state
  board.innerHTML = '';
  cards = [];
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  matchesFound = 0;
  statusEl.textContent = 'روی کارت‌ها کلیک کنید تا جفت‌ها را پیدا کنید';

  // Duplicate symbols to make pairs and shuffle
  const symbolsForGame = shuffle([...symbols, ...symbols]);

  symbolsForGame.forEach((symbol) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${symbol}</div>
      </div>
    `;
    card.dataset.symbol = symbol;
    card.addEventListener('click', handleCardClick);
    board.appendChild(card);
    cards.push(card);
  });
}

function handleCardClick(e) {
  const card = e.currentTarget;
  if (lockBoard) return;
  if (card === firstCard) return; // clicked the same card

  card.classList.add('flipped');

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  lockBoard = true;

  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
  if (isMatch) {
    disableCards();
    matchesFound++;
    if (matchesFound === symbols.length) {
      statusEl.textContent = 'تبریک! همه‌ی جفت‌ها پیدا شد 🎉';
    }
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.removeEventListener('click', handleCardClick);
  secondCard.removeEventListener('click', handleCardClick);
  resetBoardState();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove('flipped');
    secondCard.classList.remove('flipped');
    resetBoardState();
  }, 800);
}

function resetBoardState() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

restartButton.addEventListener('click', createBoard);

// Initialize the game on page load
document.addEventListener('DOMContentLoaded', createBoard);