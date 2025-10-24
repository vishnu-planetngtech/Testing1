// Cinematic hero: minimal particle field using canvas
const canvas = document.getElementById('heroCanvas');
const ctx = canvas?.getContext('2d');
let particles = [];
let w = 0, h = 0, rafId;
let pointer = { x: 0, y: 0, active: false };

function resize() {
  if (!canvas) return;
  w = canvas.width = canvas.clientWidth = canvas.offsetWidth;
  h = canvas.height = canvas.clientHeight = canvas.offsetHeight;
  makeParticles();
}

function makeParticles() {
  const count = Math.floor((w * h) / 22000); // density-based
  particles = new Array(count).fill(0).map(() => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.15,
    vy: (Math.random() - 0.5) * 0.15,
    r: Math.random() * 1.3 + 0.2,
    a: Math.random() * 0.6 + 0.15,
  }));
}

function step() {
  if (!ctx) return;
  ctx.clearRect(0,0,w,h);
  // subtle vignette
  const grad = ctx.createRadialGradient(w*0.5,h*0.4,0,w*0.5,h*0.5,Math.max(w,h)*0.8);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);

  // particles
  for (const p of particles) {
    // subtle attraction to pointer for ambient magnetism
    if (pointer.active) {
      const dx = pointer.x - p.x;
      const dy = pointer.y - p.y;
      const dist = Math.hypot(dx, dy) + 0.0001;
      const force = Math.min(0.05, 20 / (dist * dist));
      p.vx += dx * force * 0.02;
      p.vy += dy * force * 0.02;
    }
    p.x += p.vx; p.y += p.vy;
    if (p.x < -10) p.x = w+10; if (p.x > w+10) p.x = -10;
    if (p.y < -10) p.y = h+10; if (p.y > h+10) p.y = -10;
    ctx.beginPath();
    ctx.fillStyle = `rgba(124,140,255,${p.a})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fill();
  }
  rafId = requestAnimationFrame(step);
}

window.addEventListener('resize', resize);
resize();
step();

// pointer interactions
if (canvas) {
  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });
}
