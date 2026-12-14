document.getElementById('year').textContent = new Date().getFullYear();

const tower = document.getElementById('game-tower');
const count = document.querySelector('.game-count');
const colors = ['#f15c46', '#ffdc55', '#285cdd', '#80b78b', '#f4a79c', '#9d80d7', '#ff9e47'];
let bricks = 0;

document.getElementById('add-brick').addEventListener('click', () => {
  if (bricks >= 7) {
    count.textContent = 'Ale wieża! Kliknij „Od nowa” i zbuduj kolejną.';
    return;
  }
  const brick = document.createElement('span');
  brick.className = 'game-block';
  brick.style.backgroundColor = colors[bricks];
  tower.appendChild(brick);
  bricks += 1;
  count.textContent = bricks === 7 ? 'Super! Wieża sięga aż do nieba! ✨' : `Klocki w wieży: ${bricks} / 7`;
});

document.getElementById('reset-bricks').addEventListener('click', () => {
  tower.replaceChildren();
  bricks = 0;
  count.textContent = 'Twoja wieża czeka na pierwszy klocek!';
});
