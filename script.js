/**
 * Bhuvi Rathore - Portfolio Interactivity & Modern UI Logic
 */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 1. Dynamic Typing Effect in Hero Section
  // --------------------------------------------------------------------------
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'LLM Post-Training Intern @ Ethara AI',
    'Aspiring Software Engineer',
    'AI & Large Language Model Enthusiast',
    'Full-Stack Web Developer',
    'B.Tech Candidate (MPCT)',
    'Problem Solver & Programmer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 90;
  const deletingSpeed = 50;
  const pauseEnd = 1600;

  function typeEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let currentSpeed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      currentSpeed = pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      currentSpeed = 400;
    }

    setTimeout(typeEffect, currentSpeed);
  }

  typeEffect();

  // --------------------------------------------------------------------------
  // 2. Theme Toggle (Dark / Light Mode)
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeModeLabel = document.getElementById('theme-mode-label');
  const body = document.body;

  // Retrieve saved theme or default to 'dark' for the flagship dark gradient showcase
  let savedTheme = localStorage.getItem('portfolio-theme-v2');
  if (!savedTheme) {
    savedTheme = 'dark';
    localStorage.setItem('portfolio-theme-v2', 'dark');
  }
  applyTheme(savedTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || body.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme, true);
      localStorage.setItem('portfolio-theme-v2', newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
    });
  }

  function applyTheme(theme, animate = false) {
    // Suppress transitions during theme change to eliminate screen blinking/flicker
    if (animate) {
      document.documentElement.classList.add('theme-changing');
    }

    document.documentElement.setAttribute('data-theme', theme);
    body.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
    }
    if (themeModeLabel) {
      themeModeLabel.textContent = theme === 'light' ? 'Light Mode' : 'Dark Mode';
    }

    if (animate) {
      setTimeout(() => {
        document.documentElement.classList.remove('theme-changing');
      }, 60);
    }
  }

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Menu Toggle & Overlay
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = document.getElementById('menu-icon');
  const navOverlay = document.getElementById('nav-overlay');

  function closeMobileNav() {
    if (navMenu) navMenu.classList.remove('open');
    if (navOverlay) navOverlay.classList.remove('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    if (menuIcon) menuIcon.className = 'fa-solid fa-bars';
  }

  function openMobileNav() {
    if (navMenu) navMenu.classList.add('open');
    if (navOverlay) navOverlay.classList.add('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
    if (menuIcon) menuIcon.className = 'fa-solid fa-xmark';
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close mobile menu on clicking any navigation link or drawer CTA
    document.querySelectorAll('.nav-link, .mobile-drawer-cta').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    // Close on clicking backdrop overlay
    if (navOverlay) {
      navOverlay.addEventListener('click', closeMobileNav);
    }

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileNav();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Active Navigation State on Scroll (Accurate Scrollspy)
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNavigation() {
    const scrollY = window.pageYOffset + 120;
    const isAtBottom = (window.innerHeight + window.pageYOffset) >= (document.documentElement.scrollHeight - 60);

    if (isAtBottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#contact') {
          link.classList.add('active');
        }
      });
      return;
    }

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavigation, { passive: true });
  highlightNavigation();

  // --------------------------------------------------------------------------
  // 5. Shared Contact / Send Me a Message Form Handler & Modal Controls
  // --------------------------------------------------------------------------
  function attachMessageFormHandler({ form, submitBtn, nameEl, emailEl, subjectEl, messageEl, onAfterSend }) {
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameEl ? nameEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      const subject = subjectEl ? subjectEl.value.trim() : '';
      const message = messageEl ? messageEl.value.trim() : '';

      if (!name || !email || !subject || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      if (submitBtn) {
        submitBtn.innerHTML = `<span><i class="fa-solid fa-circle-notch fa-spin"></i> Preparing...</span>`;
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject} - from ${name}`);
        const mailtoBody = encodeURIComponent(
          `Hi Bhuvi,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nSent from your portfolio website.`
        );
        const mailtoUrl = `mailto:rathorebhuvi52@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

        window.location.href = mailtoUrl;

        showToast('Email client opened! Thank you for reaching out.');
        form.reset();

        if (submitBtn) {
          submitBtn.innerHTML = `<span><i class="fa-solid fa-check"></i> Message Ready!</span>`;
          setTimeout(() => {
            submitBtn.innerHTML = `<span><i class="fa-solid fa-paper-plane"></i> Send Message</span>`;
            submitBtn.disabled = false;
            if (typeof onAfterSend === 'function') onAfterSend();
          }, 1200);
        } else if (typeof onAfterSend === 'function') {
          onAfterSend();
        }
      }, 700);
    });
  }

  attachMessageFormHandler({
    form: document.getElementById('contact-form'),
    submitBtn: document.getElementById('submit-btn'),
    nameEl: document.getElementById('name'),
    emailEl: document.getElementById('email'),
    subjectEl: document.getElementById('subject'),
    messageEl: document.getElementById('message')
  });

  const letsTalkModal = document.getElementById('lets-talk-modal');
  const btnCloseTalkModal = document.getElementById('btn-close-talk-modal');
  const talkNameInput = document.getElementById('talk-name');

  function openLetsTalkModal() {
    closeMobileNav();
    if (!letsTalkModal) return;
    letsTalkModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (talkNameInput) {
      setTimeout(() => talkNameInput.focus(), 80);
    }
  }

  function closeLetsTalkModal() {
    if (!letsTalkModal) return;
    letsTalkModal.style.display = 'none';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-lets-talk').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openLetsTalkModal();
    });
  });

  if (btnCloseTalkModal) {
    btnCloseTalkModal.addEventListener('click', closeLetsTalkModal);
  }

  if (letsTalkModal) {
    letsTalkModal.addEventListener('click', (e) => {
      if (e.target === letsTalkModal) {
        closeLetsTalkModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && letsTalkModal && letsTalkModal.style.display === 'flex') {
      closeLetsTalkModal();
    }
  });

  // Resume Preview & Print Modal Controls
  const resumeModal = document.getElementById('resume-modal');
  const btnCloseResumeModal = document.getElementById('btn-close-resume-modal');
  const btnPrintResume = document.getElementById('btn-print-resume');

  function openResumeModal() {
    closeMobileNav();
    if (!resumeModal) return;
    resumeModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.style.display = 'none';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-resume').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });
  });

  if (btnCloseResumeModal) {
    btnCloseResumeModal.addEventListener('click', closeResumeModal);
  }

  if (btnPrintResume) {
    btnPrintResume.addEventListener('click', () => {
      window.print();
    });
  }

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        closeResumeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModal && resumeModal.style.display === 'flex') {
      closeResumeModal();
    }
  });

  attachMessageFormHandler({
    form: document.getElementById('lets-talk-form'),
    submitBtn: document.getElementById('talk-submit-btn'),
    nameEl: talkNameInput,
    emailEl: document.getElementById('talk-email'),
    subjectEl: document.getElementById('talk-subject'),
    messageEl: document.getElementById('talk-message'),
    onAfterSend: closeLetsTalkModal
  });

  // --------------------------------------------------------------------------
  // 6. Flagship Project Showcase Filtering Logic
  // --------------------------------------------------------------------------
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');

  if (showcaseTabs.length > 0 && projectCards.length > 0) {
    showcaseTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');

        // Update active tab state
        showcaseTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Filter project cards with smooth entrance animation
        projectCards.forEach(card => {
          const cardCategory = card.getAttribute('data-showcase');

          if (filter === 'all' || cardCategory === filter) {
            card.classList.remove('is-hidden');
            // Retrigger smooth entry keyframe
            card.classList.remove('is-animating');
            void card.offsetWidth; // Force CSS reflow
            card.classList.add('is-animating');
          } else {
            card.classList.add('is-hidden');
            card.classList.remove('is-animating');
          }
        });
      });
    });
  }

});

// ----------------------------------------------------------------------------
// 6. Global Copy to Clipboard & Toast Helper
// ----------------------------------------------------------------------------
let toastTimeout;

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.remove('hidden');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2800);
}

function copyText(text, successMessage = 'Copied to clipboard!') {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(successMessage))
      .catch(() => fallbackCopy(text, successMessage));
  } else {
    fallbackCopy(text, successMessage);
  }
}

function fallbackCopy(text, successMessage) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand('copy');
    showToast(successMessage);
  } catch (err) {
    showToast('Failed to copy. Please copy manually.');
  }

  document.body.removeChild(textArea);
}

// ----------------------------------------------------------------------------
// 9. Certificate Lightbox / Modal Handlers
// ----------------------------------------------------------------------------
window.openCertModal = function(type) {
  const modal = document.getElementById('cert-modal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
};

window.closeCertModal = function() {
  const modal = document.getElementById('cert-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const btnCloseCert = document.getElementById('btn-close-cert-modal');
  if (btnCloseCert) {
    btnCloseCert.addEventListener('click', window.closeCertModal);
  }

  const certModal = document.getElementById('cert-modal');
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        window.closeCertModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeCertModal();
    }
  });
});
