/* ============================================
   PETSHOP — Vibrant Landing Interactions
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Scroll Reveal ---------- */
  const revealEls = document.querySelectorAll('.sr, .sr-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach((el) => io.observe(el));

  /* ---------- Toast helper ---------- */
  const toast = document.querySelector('.toast');
  let toastTimer;
  function showToast(msg, emoji = '🐾') {
    if (!toast) return;
    toast.querySelector('.emoji').textContent = emoji;
    toast.querySelector('.msg').textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  /* ---------- Add to cart ---------- */
  let cartCount = 0;
  const cartBadge = document.querySelector('.cart-badge');
  document.querySelectorAll('.add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      cartCount++;
      if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.animate(
          [{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }],
          { duration: 300, easing: 'ease-out' }
        );
      }
      const card = btn.closest('.product-card');
      const name = card ? card.querySelector('.product-name').textContent : 'Item';
      showToast(`${name} adicionado!`, '🛒');
    });
  });

  /* ---------- Smooth anchor scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Category / pet circles feedback ---------- */
  document.querySelectorAll('.cat-item, .pet-circle').forEach((item) => {
    item.addEventListener('click', () => {
      const label = item.querySelector('.cat-label, .pet-name');
      if (label) showToast(`Categoria: ${label.textContent}`, '🔎');
    });
  });

  /* ---------- Contact form ---------- */
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Mensagem enviada! Em breve respondemos. 🐶', '✅');
      form.reset();
    });
  }
});
