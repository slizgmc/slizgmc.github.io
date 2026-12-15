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
let placedBricks = [];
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
  placedBricks = [];
  busy = false;
  finished = false;
  dropButton.disabled = false;
  count.textContent = 'Gotowe? Upuść pierwszy klocek!';
  prepareBrick();
}

// Check the center of mass above every supporting brick, not only the top pair.
function instabilityDirection(stack) {
  let mass = 0;
  let moment = 0;
  for (let i = stack.length - 1; i >= 0; i -= 1) {
    mass += stack[i].width;
    moment += stack[i].offset * stack[i].width;
    const support = i === 0 ? { offset: 0, width: 210 } : stack[i - 1];
    const center = moment / mass;
    const safeHalfWidth = Math.max(0, support.width / 2 - 8);
    if (Math.abs(center - support.offset) > safeHalfWidth) {
      return center < support.offset ? 'left' : 'right';
    }
  }
  return null;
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
    placedBricks.push({ offset, width: blockWidth });
    const direction = Math.abs(offset - previousOffset) > supportedDistance
      ? (offset < previousOffset ? 'left' : 'right')
      : instabilityDirection(placedBricks);
    if (direction) {
      finished = true;
      tower.classList.add(`is-falling-${direction}`);
      count.textContent = `Ojej, wieża się przewróciła! Ułożone klocki: ${bricks - 1}. Spróbuj jeszcze raz!`;
    } else if (bricks === colors.length) {
      finished = true;
      count.textContent = 'Brawo! Cała wieża stoi! ✨ Zagraj jeszcze raz.';
      celebrate();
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

const ideas = [
  'Kosmiczny statek dla bardzo małego odkrywcy 🚀',
  'Zamek, w którym mieszka przyjazny smok 🐉',
  'Samochód, który potrafi latać i pływać 🚗',
  'Tajna baza ukryta na tropikalnej wyspie 🏝️',
  'Robot, który robi najlepsze kanapki 🤖',
  'Park rozrywki dla klockowych zwierzaków 🎡',
  'Łódź podwodna do odkrywania skarbów 🐙',
  'Domek na drzewie z tajnym przejściem 🌳'
];
let ideaIndex = 0;
const ideaText = document.getElementById('idea-text');
const ideaCard = document.querySelector('.idea-card');
document.getElementById('new-idea').addEventListener('click', () => {
  // Avoid drawing the same idea twice in a row.
  ideaIndex = (ideaIndex + 1 + Math.floor(Math.random() * (ideas.length - 1))) % ideas.length;
  ideaText.textContent = ideas[ideaIndex];
  ideaCard.classList.remove('pop');
  void ideaCard.offsetWidth;
  ideaCard.classList.add('pop');
});

function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'celebration';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 18; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'celebration-piece celebration-brick';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty('--drift', `${Math.random() * 120 - 60}px`);
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2300);
}

document.querySelectorAll('.film-thumb[data-video-id]').forEach((button) => {
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = `https://drive.google.com/file/d/${button.dataset.videoId}/preview`;
    player.title = `${button.dataset.videoTitle} — film SlizgMC`;
    player.allow = 'autoplay; fullscreen';
    player.allowFullscreen = true;
    const videoSection = document.getElementById(button.getAttribute('aria-controls'));
    document.querySelectorAll('.shop-video').forEach((section) => {
      section.querySelector('.shop-video-player').replaceChildren();
      section.hidden = true;
    });
    videoSection.querySelector('h3').textContent = button.dataset.videoTitle;
    videoSection.querySelector('.shop-video-player').replaceChildren(player);
    videoSection.hidden = false;
    videoSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    player.focus({ preventScroll: true });
  });
});

const categoryButtons = document.querySelectorAll('.category-card[aria-controls]');
function setCategoryOpen(button, open) {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  panel.hidden = !open;
  button.setAttribute('aria-expanded', String(open));
  if (!open) {
    panel.querySelector('.shop-video-player').replaceChildren();
    panel.querySelector('.shop-video').hidden = true;
  }
}
categoryButtons.forEach((button) => {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => {
    const open = panel.hidden;
    categoryButtons.forEach((other) => setCategoryOpen(other, false));
    if (open) {
      setCategoryOpen(button, true);
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  panel.querySelector('.close-category').addEventListener('click', () => {
    setCategoryOpen(button, false);
    button.focus();
  });
});

// Animate only while the pointer is moving, and skip touch and reduced-motion devices.
if (window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  const follower = document.createElement('span');
  follower.className = 'cursor-brick';
  follower.setAttribute('aria-hidden', 'true');
  document.body.appendChild(follower);
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = null;
  let started = false;
  function followPointer() {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(12deg)`;
    if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.5) {
      frame = requestAnimationFrame(followPointer);
    } else {
      frame = null;
    }
  }
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    targetX = event.clientX + 18;
    targetY = event.clientY + 22;
    if (!started) {
      currentX = targetX;
      currentY = targetY;
      started = true;
    }
    follower.classList.add('is-visible');
    if (frame === null) frame = requestAnimationFrame(followPointer);
  }, { passive: true });
  document.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget) follower.classList.remove('is-visible');
  });
}

// Add the entrance animation only when a category first comes into view.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const categoryGrid = document.querySelector('.category-grid');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    if (entries[0].isIntersecting) {
      categoryGrid.classList.add('categories-arrived');
      observer.disconnect();
    }
  }, { threshold: 0.15 });
  revealObserver.observe(categoryGrid);
}

function scatterBricks(origin) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = origin.getBoundingClientRect();
  for (let i = 0; i < 8; i += 1) {
    const brick = document.createElement('span');
    brick.className = 'scatter-brick';
    brick.setAttribute('aria-hidden', 'true');
    brick.style.left = `${rect.left + rect.width / 2}px`;
    brick.style.top = `${rect.top + rect.height / 2}px`;
    brick.style.backgroundColor = colors[i % colors.length];
    const angle = (Math.PI * 2 * i) / 8;
    brick.style.setProperty('--scatter-x', `${Math.cos(angle) * 90}px`);
    brick.style.setProperty('--scatter-y', `${Math.sin(angle) * 70}px`);
    document.body.appendChild(brick);
    brick.addEventListener('animationend', () => brick.remove(), { once: true });
  }
}

document.querySelector('.brand').addEventListener('click', (event) => scatterBricks(event.currentTarget));
document.querySelector('.secret-brick').addEventListener('click', (event) => {
  document.getElementById('secret-message').textContent = 'Znaleziony! Jesteś mistrzem klockowych poszukiwań! ✨';
  scatterBricks(event.currentTarget);
});
