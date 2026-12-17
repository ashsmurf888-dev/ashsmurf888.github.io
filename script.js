(() => {
  const root = document.documentElement;
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');
  const year = document.getElementById('tahun');

  // Menu navigasi untuk layar kecil.
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Buka menu');
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Tema gelap/terang disimpan agar tetap sama saat halaman dibuka kembali.
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    const isLight = theme === 'light';
    if (themeToggle) {
      themeToggle.textContent = isLight ? '☾' : '☼';
      themeToggle.setAttribute('aria-label', isLight ? 'Aktifkan mode gelap' : 'Aktifkan mode terang');
      themeToggle.title = isLight ? 'Aktifkan mode gelap' : 'Aktifkan mode terang';
    }
  };

  let savedTheme = 'dark';
  try {
    const storedTheme = localStorage.getItem('ashrul-portfolio-theme');
    if (storedTheme === 'light' || storedTheme === 'dark') savedTheme = storedTheme;
  } catch (error) {
    // Website tetap berjalan meskipun penyimpanan browser tidak tersedia.
  }
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(nextTheme);
      try {
        localStorage.setItem('ashrul-portfolio-theme', nextTheme);
      } catch (error) {
        // Perubahan tema tetap berlaku sampai halaman ditutup.
      }
    });
  }

  // Tahun footer otomatis.
  if (year) year.textContent = new Date().getFullYear();

  // Animasi masuk ringan; konten tetap terlihat bila fitur ini tidak didukung.
  const revealTargets = document.querySelectorAll('.section-heading, .about-content, .skill-card, .project-card, .contact-panel');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach((element) => element.classList.add('reveal'));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => observer.observe(element));
  }
})();
