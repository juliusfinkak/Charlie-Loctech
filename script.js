document.addEventListener('DOMContentLoaded', () => {
  // Back to Top button
  const backToTop = document.getElementById('backToTop');
  const toggleBackToTop = () => {
    if (window.scrollY > 320) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  };
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Contact form
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim() || 'there';

    // very simple front-end validation
    if (!data.get('name') || !data.get('email') || !data.get('message')) {
      status.textContent = 'Please fill out all fields.';
      status.style.color = 'hsl(0 70% 45%)';
      return;
    }

    status.textContent = `Thanks, ${name}! Your message has been sent.`;
    status.style.color = 'hsl(var(--primary))';
    form.reset();
  });

  // Smooth scroll for in-page nav (optional; CSS covers most cases)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id && id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});
