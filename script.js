// Scroll progress
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  document.getElementById('progress').style.width = pct + '%';
});

// HERO + NAV: Synced Sneha Mishra ↔ MERN Stack blur animation
const sneha = document.getElementById('nameSneha');
const mern = document.getElementById('nameMern');
const navFull = document.getElementById('navFull');
const navMern = document.getElementById('navMern');

function runCycle() {
  // Phase 1: blur out both "Sneha Mishra" texts
  sneha.classList.add('blurring');
  navFull.classList.add('blurring');

  setTimeout(() => {
    // Phase 2: show both "MERN Stack" texts
    mern.classList.add('showing');
    navMern.classList.add('showing');

    setTimeout(() => {
      // Phase 3: blur out MERN Stack
      mern.classList.remove('showing');
      navMern.classList.remove('showing');

      setTimeout(() => {
        // Phase 4: bring back Sneha Mishra
        sneha.classList.remove('blurring');
        navFull.classList.remove('blurring');

        // Wait then repeat
        setTimeout(runCycle, 3200);
      }, 600);
    }, 2200);
  }, 650);
}

setTimeout(runCycle, 2000);

// Intersection observer
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay || 0;
      setTimeout(() => e.target.classList.add('visible'), +delay);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.skill-chip').forEach((el, i) => {
  el.dataset.delay = i * 55;
  observer.observe(el);
});
document.querySelectorAll('.proj-card').forEach((el, i) => {
  el.dataset.delay = i * 100;
  observer.observe(el);
});



// HERO BACKGROUND: Animated floating code / developer words
(function() {
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const words = [
    'const', 'let', 'var', 'function', 'return', '=>', 'async', 'await',
    'import', 'export', 'class', 'new', 'if', 'else', 'for', 'while',
    'React', 'Node.js', 'MongoDB', 'Express', 'useState', 'useEffect',
    'fetch()', 'API', 'JSON', 'GET', 'POST', 'PUT', 'DELETE',
    '<div>', '</div>', '<h1>', '<p>', 'npm', 'git', 'push', 'commit',
    '{ }', '( )', '[ ]', '=>', '===', '!==', '&&', '||',
    'database', 'schema', 'model', 'route', 'middleware', 'callback',
    'Promise', '.then()', '.catch()', 'resolve', 'reject',
    'developer', 'frontend', 'backend', 'fullstack', 'deploy',
    '// TODO', '/* */', 'console.log', 'debugger', 'typeof',
  ];

  const particles = [];
  const BROWN = 'rgba(196,154,108,';
  const WHITE = 'rgba(245,240,235,';

  for (let i = 0; i < 55; i++) {
    particles.push({
      word: words[Math.floor(Math.random() * words.length)],
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 9 + 7,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.18 + 0.04,
      color: Math.random() > 0.6 ? BROWN : WHITE,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.01 + 0.005,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.pulse += p.pulseSpeed;
      const alpha = p.opacity + Math.sin(p.pulse) * 0.06;

      ctx.font = `${p.size}px 'DM Mono', monospace`;
      ctx.fillStyle = p.color + Math.max(0.01, alpha) + ')';
      ctx.fillText(p.word, p.x, p.y);

      p.x += p.speedX;
      p.y += p.speedY;

      const w = canvas.width, h = canvas.height;
      if (p.x < -120) p.x = w + 60;
      if (p.x > w + 120) p.x = -60;
      if (p.y < -30) p.y = h + 30;
      if (p.y > h + 30) p.y = -30;
    });

    requestAnimationFrame(draw);
  }
  draw();
})();
