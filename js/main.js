/* YKS static site — header, mobile menu, scroll reveal, contact form (Formspree) */
(() => {
  // JS is running → enable progressive reveal (no-JS keeps content visible)
  document.documentElement.classList.add('js');

  // 1) Header scroll state
  const header = document.querySelector('.site-header');
  const onScrollHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  // 2) Mobile menu toggle
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = open
        ? '<svg class="ic" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>'
        : '<svg class="ic" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    });
    // close on link click
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        mobileMenu.classList.remove('open');
        mobileMenu.querySelector('a.active');
      }
    });
  }

  // 3) Active nav highlight on scroll
  const navLinks = document.querySelectorAll('.nav a[href^="#"], .mobile-menu a[href^="#"]');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const onScrollActive = () => {
    let current = 'about';
    sections.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top <= 120 && r.bottom > 120) current = s.id;
    });
    navLinks.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
      if (l.getAttribute('href') === '#' + current) l.setAttribute('aria-current', 'page');
      else l.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', onScrollActive, { passive: true });
  onScrollActive();

  // 4) Scroll reveal (IntersectionObserver)
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el, i) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('visible'); return; }
    if (i > 0) el.style.transitionDelay = Math.min(i * 0.05, 0.35) + 's';
    io.observe(el);
  });
  // Safety net: never leave content hidden. If IO hasn't revealed by ~1s, show all.
  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add('visible'));
  }, 1200);

  // 5) Contact form via Formspree
  const form = document.querySelector('.contact-form form');
  const FORMSPREE_ID = document.body.dataset.formspree;
  if (form && FORMSPREE_ID) {
    const errBox = form.querySelector('.form-error');
    const statusBox = document.getElementById('form-success');
    const errText = form.querySelector('.form-error-text');
    const btn = form.querySelector('button[type=submit]');
    const originalBtn = btn.innerHTML;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errBox.classList.add('show');
      errBox.style.display = 'none';

      const data = Object.fromEntries(new FormData(form).entries());
      if (!data.name || !data.email || !data.message) {
        errText.textContent = '请填写姓名、邮箱与咨询内容。';
        errBox.style.display = 'flex';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errText.textContent = '邮箱格式不正确。';
        errBox.style.display = 'flex';
        return;
      }

      btn.disabled = true;
      btn.innerHTML = '正在发送…';

      try {
        const res = await fetch('https://formspree.io/f/' + FORMSPREE_ID, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error('提交失败');
        form.style.display = 'none';
        statusBox.classList.add('show');
      } catch (err) {
        errText.textContent = '提交失败，请稍后重试。';
        errBox.style.display = 'flex';
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalBtn;
      }
    });

    // "send another" reset
    const again = document.getElementById('send-another');
    if (again) {
      again.addEventListener('click', () => {
        form.reset();
        form.style.display = '';
        statusBox.classList.remove('show');
      });
    }
  }
})();
