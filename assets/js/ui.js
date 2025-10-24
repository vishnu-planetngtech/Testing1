// Magnetic cursor behavior and UI helpers
export function initMagnetic() {
  const targets = document.querySelectorAll('.btn--magnetic, .card, .tile');
  const strength = 0.18; // softer pull for elegance
  targets.forEach((el) => {
    const bounds = () => el.getBoundingClientRect();
    function onMove(e) {
      const b = bounds();
      const cx = b.left + b.width/2;
      const cy = b.top + b.height/2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    }
    function onLeave() {
      el.style.transition = 'transform 400ms var(--ease-smooth)';
      el.style.transform = 'translate(0,0)';
      setTimeout(() => el.style.transition = '', 420);
    }
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
  });

  // Ripple support positioning
  document.querySelectorAll('.btn--ripple').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--x', `${x}%`);
      btn.style.setProperty('--y', `${y}%`);
    }, { passive: true });
  });

  // Floating effect on profile cards
  document.querySelectorAll('.profile').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientX - r.left) / r.width - 0.5) * 6;
      const ry = ((e.clientY - r.top) / r.height - 0.5) * -6;
      card.style.transform = `translateY(-2px) rotateX(${ry}deg) rotateY(${rx}deg)`;
      card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.25), var(--glow)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 400ms var(--ease-smooth)';
      card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
      card.style.boxShadow = '';
      setTimeout(() => card.style.transition = '', 420);
    });
  });

  // Modal openers
  document.querySelectorAll('.tile[data-modal]').forEach((tile) => {
    tile.addEventListener('click', (e) => {
      e.preventDefault();
      const id = tile.getAttribute('data-modal');
      openModal(id);
    });
    // add subtle tilt on hover
    tile.addEventListener('mousemove', (e) => {
      const r = tile.getBoundingClientRect();
      const rx = ((e.clientX - r.left) / r.width - 0.5) * 4;
      const ry = ((e.clientY - r.top) / r.height - 0.5) * -4;
      tile.style.transform = `translateY(-2px) rotateX(${ry}deg) rotateY(${rx}deg)`;
    });
    tile.addEventListener('mouseleave', () => {
      tile.style.transition = 'transform 400ms var(--ease-smooth)';
      tile.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
      setTimeout(() => tile.style.transition = '', 420);
    });
  });

  // Close modal by backdrop or button
  document.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  // Hide scroll indicator after first scroll interaction
  const indicator = document.querySelector('.scroll-indicator');
  if (indicator) {
    let hidden = false;
    const hide = () => {
      if (hidden) return; hidden = true; indicator.classList.add('is-hidden');
      window.removeEventListener('scroll', hide);
    };
    window.addEventListener('scroll', hide, { passive: true });
  }
}

function openModal(id) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'false');
  const video = document.getElementById('projectVideo');
  if (video) {
    // Replace with actual source when available
    video.src = '';
    video.play().catch(() => {});
  }
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'true');
  const video = document.getElementById('projectVideo');
  if (video) { video.pause(); }
}
