document.getElementById('year').textContent = new Date().getFullYear();

const tower = document.getElementById('game-tower');
const moving = document.getElementById('game-moving');
const scene = document.querySelector('.game-scene');
const count = document.querySelector('.game-count');
const dropButton = document.getElementById('add-brick');
const resetButton = document.getElementById('reset-bricks');
const colors = ['#f15c46', '#ffdc55', '#285cdd', '#80b78b', '#f4a79c', '#9d80d7', '#ff9e47'];
const widths = [120, 94, 132, 82, 110, 75, 100];
const speeds = [2.4, 1.65, 2.8, 1.4, 2.1, 1.25, 1.8];
const blockHeight = 27;
let bricks = 0;
let previousOffset = 0;
let previousWidth = 210;
let busy = false;
let finished = false;
let timer;

function prepareBrick() {
  moving.style.backgroundColor = colors[bricks];
  moving.style.width = `${widths[bricks]}px`;
  moving.style.left = `calc(50% - ${widths[bricks] / 2}px)`;
  moving.style.animationDuration = `${speeds[bricks]}s`;
  moving.style.top = '8px';
  moving.style.transform = '';
  moving.className = 'game-moving game-block is-active';
}

function resetGame() {
  clearTimeout(timer);
  tower.replaceChildren();
  tower.className = 'game-tower';
  bricks = 0;
  previousOffset = 0;
  previousWidth = 210;
  busy = false;
  finished = false;
  dropButton.disabled = false;
  count.textContent = 'Gotowe? Upuść pierwszy klocek!';
  prepareBrick();
}

dropButton.addEventListener('click', () => {
  if (busy || finished) return;
  busy = true;
  dropButton.disabled = true;
  // Read the animated position once, then let CSS handle the fall.
  const blockWidth = widths[bricks];
  const offset = moving.getBoundingClientRect().left + blockWidth / 2 - (scene.getBoundingClientRect().left + scene.clientWidth / 2);
  moving.className = 'game-moving game-block is-dropping';
  moving.style.transform = `translateX(${offset}px)`;
  moving.style.top = `${scene.clientHeight - 18 - blockHeight * (bricks + 1)}px`;
  timer = setTimeout(() => {
    const brick = document.createElement('span');
    brick.className = 'game-block';
    brick.style.backgroundColor = colors[bricks];
    brick.style.width = `${blockWidth}px`;
    brick.style.left = `${-blockWidth / 2}px`;
    brick.style.bottom = `${bricks * blockHeight}px`;
    brick.style.transform = `translateX(${offset}px)`;
    tower.appendChild(brick);
    moving.className = 'game-moving game-block is-hidden';
    bricks += 1;
    // The center of the new brick must have enough support underneath.
    const supportedDistance = Math.min(previousWidth / 2, (previousWidth + blockWidth) / 2 - 20);
    if (Math.abs(offset - previousOffset) > supportedDistance) {
      finished = true;
      tower.classList.add(offset < previousOffset ? 'is-falling-left' : 'is-falling-right');
      count.textContent = `Ojej, wieża się przewróciła! Ułożone klocki: ${bricks - 1}. Spróbuj jeszcze raz!`;
    } else if (bricks === colors.length) {
      finished = true;
      count.textContent = 'Brawo! Cała wieża stoi! ✨ Zagraj jeszcze raz.';
    } else {
      previousOffset = offset;
      previousWidth = blockWidth;
      count.textContent = `Klocki w wieży: ${bricks} / ${colors.length}. Celuj w poprzedni klocek!`;
      busy = false;
      dropButton.disabled = false;
      prepareBrick();
    }
  }, 340);
});
resetButton.addEventListener('click', resetGame);
resetGame();
