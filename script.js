// Utility: random helpers
const rand = (min, max) => Math.random() * (max - min) + min;
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

// Build candles
(function makeCandles(){
  const holder = document.querySelector('.candles');
  const count = 5;
  const spacing = 26;
  const startX = -((count - 1) * spacing) / 2;
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'candle';
    c.style.left = `calc(50% + ${startX + i * spacing}px)`;
    c.style.background = pick(['#60a5fa','#34d399','#f472b6','#fde047','#a78bfa']);
    holder.appendChild(c);
  }
})();

// Flames everywhere
const flameField = document.getElementById('flame-field');
function spawnFlame() {
  const f = document.createElement('div');
  f.className = 'flame';
  const size = rand(10, 26);
  f.style.width = `${size}px`;
  f.style.height = `${size * 1.4}px`;
  const x = rand(-50, window.innerWidth + 50);
  const y = rand(window.innerHeight * 0.4, window.innerHeight);
  f.style.left = `${x}px`;
  f.style.top = `${y}px`;
  f.style.setProperty('--rise', `${rand(5, 10)}s`);
  f.style.setProperty('--dx', `${rand(-80, 80)}px`);
  flameField.appendChild(f);
  // Clean up after a while
  setTimeout(() => f.remove(), 12000);
}
let flameTimer = null;
function startFlames(intensity = 36) {
  if (flameTimer) clearInterval(flameTimer);
  // burst
  for (let i = 0; i < intensity; i++) spawnFlame();
  flameTimer = setInterval(() => {
    for (let i = 0; i < Math.max(8, intensity/4); i++) spawnFlame();
  }, 700);
}
startFlames(60);

// Confetti & sparkles
function popConfetti() {
  const colors = ['#ef4444','#f59e0b','#10b981','#3b82f6','#a855f7','#f472b6'];
  for (let i = 0; i < 120; i++) {
    const p = document.createElement('div');
    Object.assign(p.style, {
      position: 'fixed',
      left: rand(0, 100) + 'vw',
      top: '-5vh',
      width: rand(6, 10) + 'px',
      height: rand(6, 14) + 'px',
      background: pick(colors),
      transform: `rotate(${rand(0,360)}deg)`,
      borderRadius: rand(0, 50) > 25 ? '2px' : '999px',
      zIndex: 2,
      pointerEvents: 'none',
      animation: `confettiFall ${rand(2.2, 4.5)}s linear forwards`
    });
    p.className = 'confetti';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }
}
const style = document.createElement('style');
style.textContent = `@keyframes confettiFall { to { transform: translateY(110vh) rotate(720deg); opacity: 0.9; } }`;
document.head.appendChild(style);

// Button interactions
document.getElementById('partyBtn').addEventListener('click', () => {
  popConfetti();
  startFlames(90);
  // fun wiggle
  const btn = document.getElementById('partyBtn');
  btn.animate([{ transform: 'translateY(-1px) scale(1.02)' }, { transform: 'translateY(0) scale(1)' }], { duration: 300, easing: 'ease-out' });
  // little toast
  const toast = document.createElement('div');
  toast.textContent = 'Party mode activated! 🎂🔥';
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '24px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'rgba(17,24,39,0.9)',
    color: 'white',
    padding: '10px 14px',
    borderRadius: '12px',
    fontSize: '14px',
    zIndex: 3
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1800);
});
