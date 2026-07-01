/* ==========================================================================
   TAMIL VANAN — PREMIUM PORTFOLIO SCRIPT
   Vanilla JS, ES6. No frameworks, no dependencies.
   ========================================================================== */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------------
     1. LOADING SCREEN
  --------------------------------------------------------------------- */
  const loader = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderPercent = document.getElementById('loaderPercent');

  function runLoader() {
    let progress = 0;
    const target = 100;
    const step = () => {
      progress += Math.random() * 18 + 8;
      if (progress >= target) progress = target;
      loaderFill.style.width = progress + '%';
      loaderPercent.textContent = Math.floor(progress) + '%';
      if (progress < target) {
        setTimeout(step, 90 + Math.random() * 100);
      } else {
        setTimeout(() => {
          loader.classList.add('hide');
          document.body.style.overflow = '';
          initRevealObserver(); // start reveal animations once loader is gone
        }, 300);
      }
    };
    step();
  }

  document.body.style.overflow = 'hidden';
  window.addEventListener('load', () => {
    setTimeout(runLoader, 200);
  });
  // Fallback in case load event is delayed
  setTimeout(() => {
    if (!loader.classList.contains('hide')) runLoader();
  }, 2500);

  /* ---------------------------------------------------------------------
     2. SCROLL PROGRESS BAR
  --------------------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }

  /* ---------------------------------------------------------------------
     3. CURSOR GLOW (desktop only)
  --------------------------------------------------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  let glowX = 0, glowY = 0, curX = 0, curY = 0;
  const isTouch = window.matchMedia('(hover: none)').matches;

  if (!isTouch) {
    window.addEventListener('mousemove', (e) => {
      glowX = e.clientX;
      glowY = e.clientY;
    });
    function animateGlow() {
      curX += (glowX - curX) * 0.12;
      curY += (glowY - curY) * 0.12;
      cursorGlow.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateGlow);
    }
    animateGlow();
  } else {
    cursorGlow.style.display = 'none';
  }

  /* ---------------------------------------------------------------------
     4. PARTICLE CANVAS BACKGROUND
  --------------------------------------------------------------------- */
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let canvasW, canvasH;

  function resizeCanvas() {
    canvasW = canvas.width = window.innerWidth;
    canvasH = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = window.innerWidth < 700 ? 28 : 60;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvasW,
      y: Math.random() * canvasH,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.15,
      hue: Math.random() > 0.5 ? '108,99,255' : '0,229,255'
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvasW, canvasH);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvasW) p.vx *= -1;
      if (p.y < 0 || p.y > canvasH) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      ctx.fill();
    });

    // connecting lines for nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108, 99, 255, ${0.08 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!reduceMotion) requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  if (!reduceMotion) drawParticles();
  else drawParticles(); // draw once, static

  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });

  /* ---------------------------------------------------------------------
     5. NAVBAR — scroll style + active link tracking
  --------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }

  function updateActiveLink() {
    let current = 'home';
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
    mobileLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }

  /* ---------------------------------------------------------------------
     6. MOBILE MENU TOGGLE
  --------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------------------------------------------------------------------
     7. COMBINED SCROLL LISTENER (perf: single rAF loop)
  --------------------------------------------------------------------- */
  let scrollTicking = false;
  function onScroll() {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        updateScrollProgress();
        handleNavbarScroll();
        updateActiveLink();
        toggleBackToTop();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------------------
     8. TYPING ANIMATION (Hero role)
  --------------------------------------------------------------------- */
  const typedEl = document.getElementById('typedRole');
  const roles = ['Full Stack Developer', '.NET Developer', 'Frontend Developer', 'Problem Solver'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      typedEl.textContent = currentRole.substring(0, charIndex);
    } else {
      charIndex++;
      typedEl.textContent = currentRole.substring(0, charIndex);
    }

    let delay = isDeleting ? 40 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(typeLoop, delay);
  }

  if (reduceMotion) {
    typedEl.textContent = roles[0];
  } else {
    setTimeout(typeLoop, 900);
  }

  /* ---------------------------------------------------------------------
     9. SCROLL REVEAL (IntersectionObserver)
  --------------------------------------------------------------------- */
  function initRevealObserver() {
    const revealEls = document.querySelectorAll('.reveal-up');

    revealEls.forEach((el) => {
      const delay = el.dataset.delay;
      if (delay) el.style.setProperty('--reveal-delay', delay / 1000 + 's');
    });

    if (reduceMotion) {
      revealEls.forEach((el) => el.classList.add('visible'));
      animateCounters();
      animateSkillBars();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            if (entry.target.id === 'skills' || entry.target.closest('#skills')) {
              animateSkillBars();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));

    // Counters trigger separately on hero visibility (hero is visible on load)
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            statsObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    // Skill bars also observed independently in case skill-card enters without wrapper trigger
    const skillSection = document.getElementById('skills');
    if (skillSection) {
      const skillObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateSkillBars();
              skillObserver.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      skillObserver.observe(skillSection);
    }
  }

  /* ---------------------------------------------------------------------
     10. ANIMATED COUNTERS
  --------------------------------------------------------------------- */
  let countersRun = false;
  function animateCounters() {
    if (countersRun) return;
    countersRun = true;

    document.querySelectorAll('.stat-num').forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const duration = 1400;
      const stepTime = Math.max(Math.floor(duration / Math.max(target, 1)), 40);

      const timer = setInterval(() => {
        current++;
        el.textContent = current;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        }
      }, stepTime);
    });
  }

  /* ---------------------------------------------------------------------
     11. SKILL BAR ANIMATION
  --------------------------------------------------------------------- */
  let skillsRun = false;
  function animateSkillBars() {
    if (skillsRun) return;
    skillsRun = true;
    document.querySelectorAll('.skill-fill').forEach((bar) => {
      const width = bar.dataset.width;
      setTimeout(() => {
        bar.style.width = width + '%';
      }, 100);
    });
  }

  /* ---------------------------------------------------------------------
     12. PROJECT FILTERING
  --------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const cats = card.dataset.category.split(' ');
        const show = filter === 'all' || cats.includes(filter);

        if (show) {
          card.classList.remove('hidden-card');
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            card.style.animation = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          });
        } else {
          card.classList.add('hidden-card');
        }
      });
    });
  });

  /* ---------------------------------------------------------------------
     13. BACK TO TOP
  --------------------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    backToTop.classList.toggle('show', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------------------------------------------------------------------
     14. SMOOTH ANCHOR SCROLL (accounts for fixed navbar)
  --------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return; // ignore bare '#'
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------------------------------------------------------------------
     15. BUTTON RIPPLE EFFECT
  --------------------------------------------------------------------- */
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
      ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------------------------------------------------------------
     16. RESUME DOWNLOAD (generates a text resume client-side)
  --------------------------------------------------------------------- */
  function generateResumeText() {
    return `TAMIL VANAN
Full Stack Developer

Phone: +91 6374716594
Email: tamilvanann07@gmail.com
Location: Chennai, India
LinkedIn: linkedin.com/in/tamilvanan7
GitHub: github.com/tamilvanan-web

PROFESSIONAL SUMMARY
Computer Science graduate with hands-on experience in C#, ASP.NET Core,
ASP.NET Core MVC, ASP.NET Core Web API, Entity Framework Core, HTML5,
CSS3, JavaScript, React.js, and SQL Server. Passionate about building
scalable full-stack web applications and integrating frontend and
backend technologies.

TECHNICAL SKILLS
Languages : C#, JavaScript (ES6+)
Frontend  : React.js, Vite, HTML5, CSS3, Bootstrap 5
Backend   : ASP.NET Core MVC, ASP.NET Core Web API, Entity Framework Core, LINQ
Database  : MySQL, SQL Server (SSMS)
Tools     : Git, GitHub, Postman, Swagger/OpenAPI

EDUCATION
Bachelor of Computer Applications (BCA), 2022 - 2025
Karan Arts and Science College, Tiruvannamalai — CGPA: 7.0 / 10.0

PROJECTS
User Authentication & Dashboard System (Personal Project)
React.js, C#, ASP.NET Web API, SQL Server (SSMS)
- Developed a full-stack web app with React.js frontend and ASP.NET Core Web APIs
- Implemented user authentication and validation with error handling
- Redirected authenticated users to role-based dashboards
- Built RESTful APIs for login, registration, and user data
GitHub: github.com/tamilvanan-web/Authentification

Find My Food (Academic Project)
HTML, CSS, PHP, MySQL, Google Maps API
- Built a food discovery web app with location-based restaurant search
- Integrated Google Maps API for real-time location tracking
- Implemented category-based filtering (Veg, Non-Veg, Desserts, Beverages)
- Developed secure user and admin login with database connectivity
GitHub: github.com/tamilvanan-web

TRAINING
Full Stack .NET Developer Training — Besant Technologies, Chennai (Aug 2025 - Feb 2026)
- Trained in C#, ASP.NET Core MVC, Web API, React.js, HTML, CSS, JavaScript, SQL Server
- Built and deployed multiple ASP.NET Core MVC applications and RESTful APIs
- Implemented CRUD operations using EF Core Code-First approach
- Practiced Git and GitHub workflows including branching and pull requests

CERTIFICATIONS
Full Stack .NET Development with MySQL — Besant Technologies (2026)

ACHIEVEMENTS
- Developed end-to-end full-stack web applications using ASP.NET Core, React.js, SQL Server
- Completed industry-oriented Full Stack .NET Developer training
- Built responsive and user-friendly web applications following modern practices
- Continuously enhanced technical skills through hands-on projects and self-learning
`;
  }

  function downloadResume() {
    const text = generateResumeText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Tamil_Vanan_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Resume downloaded successfully!');
  }

  const resumeBtn1 = document.getElementById('downloadResume');
  const resumeBtn2 = document.getElementById('downloadResume2');
  [resumeBtn1, resumeBtn2].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      downloadResume();
    });
  });

  /* ---------------------------------------------------------------------
     17. CONTACT FORM VALIDATION + FAKE SUBMIT
  --------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  function setError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    input.closest('.form-group').classList.add('error');
    errorEl.textContent = message;
  }

  function clearError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    input.closest('.form-group').classList.remove('error');
    errorEl.textContent = '';
  }

  function validateForm() {
    let valid = true;
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const subject = document.getElementById('cf-subject').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setError('cf-name', 'err-name', 'Please enter your name.');
      valid = false;
    } else {
      clearError('cf-name', 'err-name');
    }

    if (!email) {
      setError('cf-email', 'err-email', 'Please enter your email.');
      valid = false;
    } else if (!emailPattern.test(email)) {
      setError('cf-email', 'err-email', 'Please enter a valid email.');
      valid = false;
    } else {
      clearError('cf-email', 'err-email');
    }

    if (!subject) {
      setError('cf-subject', 'err-subject', 'Please add a subject.');
      valid = false;
    } else {
      clearError('cf-subject', 'err-subject');
    }

    if (!message) {
      setError('cf-message', 'err-message', 'Please write a short message.');
      valid = false;
    } else if (message.length < 10) {
      setError('cf-message', 'err-message', 'Message should be at least 10 characters.');
      valid = false;
    } else {
      clearError('cf-message', 'err-message');
    }

    return valid;
  }

  if (contactForm) {
    // Clear errors as the person types
    ['cf-name', 'cf-email', 'cf-subject', 'cf-message'].forEach((id) => {
      const errId = 'err-' + id.replace('cf-', '');
      document.getElementById(id).addEventListener('input', () => clearError(id, errId));
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formSuccess.classList.remove('show');

      if (!validateForm()) return;

      const btnText = submitBtn.querySelector('.btn-text');
      const originalHTML = btnText.innerHTML;
      submitBtn.disabled = true;
      btnText.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      // Simulate network request
      setTimeout(() => {
        submitBtn.disabled = false;
        btnText.innerHTML = originalHTML;
        formSuccess.classList.add('show');
        contactForm.reset();
        showToast("Message sent! I'll get back to you soon.");

        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1100);
    });
  }

  /* ---------------------------------------------------------------------
     18. TOAST NOTIFICATIONS
  --------------------------------------------------------------------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* ---------------------------------------------------------------------
     19. FOOTER YEAR
  --------------------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------------
     20. KEYBOARD ACCESSIBILITY — close mobile menu on Escape
  --------------------------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      mobileMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

})();
