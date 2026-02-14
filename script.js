// Floating Hearts Background System
const heartContainer = document.getElementById('heart-container');
const symbols = ['❤️', '💖', '💗', '💓', '✨'];

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = Math.random() * 20 + 20 + 'px';
  heart.style.animationDuration = Math.random() * 3 + 3 + 's';
  heart.style.opacity = Math.random() * 0.5 + 0.3;

  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);

// Proposal Logic
const welcomeScreen = document.getElementById('welcome-screen');
const proposalCard = document.getElementById('proposal-card');
const celebrationCard = document.getElementById('celebration-card');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const startBtn = document.getElementById('start-btn');

// Start button logic
startBtn.addEventListener('click', () => {
  welcomeScreen.classList.add('hidden');
  // Give it a tiny delay to allow the fade-out to feel natural if added later
  // but for now, we just switch classes
  setTimeout(() => {
    welcomeScreen.style.display = 'none';
    proposalCard.classList.remove('hidden');
    proposalCard.style.display = 'block';
  }, 500);
});

// Dodging logic for No button
let noBtnClickCount = 0;

function moveNoButton() {
  // Calculate a random position
  const padding = 20;
  const maxX = window.innerWidth - noBtn.offsetWidth - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  // Ensure it doesn't jump completely off screen
  const x = Math.max(padding, Math.min(maxX, Math.random() * maxX));
  const y = Math.max(padding, Math.min(maxY, Math.random() * maxY));

  noBtn.style.position = 'fixed';
  noBtn.style.transition = 'all 0.3s ease';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  // Shrink "No" button
  const noScale = parseFloat(noBtn.style.transform.replace('scale(', '').replace(')', '')) || 1;
  if (noScale > 0.4) {
    noBtn.style.transform = `scale(${noScale - 0.1})`;
  }

  // Grow "Yes" button
  const yesScale = parseFloat(yesBtn.style.transform.replace('scale(', '').replace(')', '')) || 1;
  if (yesScale < 1.8) { // Limit growth on smaller screens
    yesBtn.style.transform = `scale(${yesScale + 0.1})`;
  }
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault(); // Prevent accidental scroll/click
  moveNoButton();
});

noBtn.addEventListener('click', () => {
  // In case they somehow manage to click it
  alert("Nice try! But you can't say no to love! ❤️");
});

// Yes button logic
yesBtn.addEventListener('click', () => {
  proposalCard.classList.add('hidden');
  celebrationCard.classList.remove('hidden');
  celebrationCard.style.display = 'block';

  // Confetti effect
  const duration = 5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);

  // Bigger hearts explosion
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff4d6d', '#ff758f', '#ffb3c1']
  });
});
