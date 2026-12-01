/* ===== Sliding Project Category Tabs ===== */
const tabButtons = document.querySelectorAll('.tab-btn');
const tabSlider = document.getElementById('tabSlider');
const projectCards = document.querySelectorAll('.project-card');

function moveSlider(activeBtn) {
  if (!tabSlider || !activeBtn) return;
  tabSlider.style.width = `${activeBtn.offsetWidth}px`;
  tabSlider.style.transform = `translateX(${activeBtn.offsetLeft - 6}px)`;
}

window.addEventListener('load', () => moveSlider(document.querySelector('.tab-btn.active')));
window.addEventListener('resize', () => moveSlider(document.querySelector('.tab-btn.active')));

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    moveSlider(btn);

    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hide', !matches);
      if (matches) {
        card.classList.remove('pop-show');
        void card.offsetWidth;
        card.classList.add('pop-show');
      }
    });
  });
});

/* ===== Particle Network Canvas ===== */
const canvas = document.getElementById('particle-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let W, H;
  const particles = [];

  function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.maxLife = Math.random() * 200 + 100;
      this.age = 0;
      const hues = [260, 220, 160, 0];
      this.hue = hues[Math.floor(Math.random() * hues.length)];
      this.sat = 70 + Math.random() * 30;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.age++;
      if (this.age > this.maxLife || this.x < 0 || this.x > W || this.y < 0 || this.y > H) {
        this.reset();
      }
    }
    draw() {
      const progress = this.age / this.maxLife;
      const alpha = Math.sin(progress * Math.PI) * 0.6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, ${this.sat}%, 70%, ${alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const alpha = (1 - dist / 100) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,107,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

/* ===== Pop-up Reveal on Scroll ===== */
const popItems = document.querySelectorAll('.expertise-card, .project-card, .timeline-item');
popItems.forEach((el) => el.classList.add('pop-ready'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('pop-show');
        }, index * 75);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

popItems.forEach((el) => observer.observe(el));