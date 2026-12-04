document.getElementById('year').textContent = new Date().getFullYear();

// Animate skill bars when scrolled into view
const skillsSection = document.getElementById('skills');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  observer.observe(skillsSection);
} else {
  skillsSection.classList.add('show');
}

// Portfolio lightbox modal
const dialog = document.getElementById('lightbox');
const dlgImg = document.getElementById('dlgImg');
const dlgTitle = document.getElementById('dlgTitle');
const dlgClose = document.getElementById('dlgClose');
let lastTrigger = null;

document.querySelectorAll('.shot').forEach(btn => {
  btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    lastTrigger = btn;
    dlgImg.src = img.src;
    dlgImg.alt = img.alt;
    dlgTitle.textContent = btn.dataset.title || '';
    dialog.showModal();
  });
});

dlgClose.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  if (lastTrigger) lastTrigger.focus();
});

// Contact form feedback
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('formStatus').textContent = 'Thank you! Your message has been received.';
  e.target.reset();
});

const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(isDark) {
  root.classList.toggle('dark', isDark);
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
  }
  if (themeIcon) {
    themeIcon.textContent = isDark ? '☀️' : '🌙';
  }
  if (themeLabel) {
    themeLabel.textContent = isDark ? 'Light' : 'Dark';
  }
}

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextDark = !root.classList.contains('dark');
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    applyTheme(nextDark);
  });
}

