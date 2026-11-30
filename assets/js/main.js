/* Aayan Technovation Pvt. Ltd. | shared site script */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (sel) => document.querySelector(sel);

  // Navbar shadow and back-to-top button
  const nav = $('#mainNav');
  const toTop = $('#toTop');
  const onScroll = () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Highlight the current page in the menu (backup for the hard-coded active class)
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('#navLinks .nav-link').forEach((link) => {
    if (link.getAttribute('href').toLowerCase() === page) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Hero slider: stay still for people who prefer reduced motion
  const hero = $('#heroCarousel');
  if (hero && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    bootstrap.Carousel.getOrCreateInstance(hero).pause();
  }

  // Gallery lightbox
  const modal = $('#galleryModal');
  if (modal) {
    modal.addEventListener('show.bs.modal', (e) => {
      const btn = e.relatedTarget;
      const img = btn.querySelector('img');
      $('#galleryImg').src = img.src;
      $('#galleryImg').alt = img.alt;
      $('#galleryCaption').textContent = btn.dataset.caption || img.alt;
    });
  }

  // Contact page: pre-select a course or service from ?topic=...
  const topic = $('#cTopic');
  if (topic) {
    const wanted = new URLSearchParams(location.search).get('topic');
    if (wanted && [...topic.options].some((o) => o.value === wanted)) topic.value = wanted;
  }

  // Contact form validation
  const form = $('#contactForm');
  if (form) {
    const alertBox = $('#formAlert');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alertBox.classList.add('d-none');
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        form.querySelector(':invalid').focus();
        return;
      }
      // Connect this to your backend or a form service (e.g. Formspree, EmailJS, or a PHP mail script).
      const first = $('#cName').value.trim().split(' ')[0];
      alertBox.textContent = `Thank you, ${first}. Your message has been sent and we’ll be in touch within one working day.`;
      alertBox.classList.remove('d-none');
      form.reset();
      form.classList.remove('was-validated');
    });
  }

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
});
