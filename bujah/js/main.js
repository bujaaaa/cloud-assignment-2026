document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('nav ul');
  if (toggle && menu) toggle.addEventListener('click', () => menu.classList.toggle('open'));

  // Active nav link
  const links = document.querySelectorAll('nav a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => { if (link.getAttribute('href') === path) link.classList.add('active'); });

  // Contact / reservation form (demo only — no backend)
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msgBox = document.querySelector('#form-status');
      msgBox.textContent = 'Message sent. The BUJAH team will get back to you shortly.';
      msgBox.style.color = '#FF3B4E';
      form.reset();
    });
  }
});
