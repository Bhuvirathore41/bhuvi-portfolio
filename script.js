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
  const body = document.body;

  // Retrieve saved theme or default to 'dark'
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = body.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
    });
  }

  function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      } else {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      }
    }

    if (typeof applyCustomBgOverlay === 'function') {
      applyCustomBgOverlay();
    }
  }

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Menu Toggle
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      if (menuIcon) {
        menuIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });

    // Close mobile menu on clicking any navigation link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        if (menuIcon) {
          menuIcon.className = 'fa-solid fa-bars';
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. Active Navigation State on Scroll
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNavigation() {
    const scrollY = window.pageYOffset + 140;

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

  window.addEventListener('scroll', highlightNavigation);

  // --------------------------------------------------------------------------
  // 5. Contact Form Handler (Direct Mailto / Interactive Feedback)
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      // Visual feedback on button
      if (submitBtn) {
        submitBtn.innerHTML = `<span><i class="fa-solid fa-circle-notch fa-spin"></i> Preparing...</span>`;
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        // Construct mailto link to Bhuvi's email
        const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject} - from ${name}`);
        const mailtoBody = encodeURIComponent(
          `Hi Bhuvi,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nSent from your portfolio website.`
        );
        const mailtoUrl = `mailto:rathorebhuvi52@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

        // Open user's email client
        window.location.href = mailtoUrl;

        showToast('Email client opened! Thank you for reaching out.');
        contactForm.reset();

        if (submitBtn) {
          submitBtn.innerHTML = `<span><i class="fa-solid fa-check"></i> Message Ready!</span>`;
          setTimeout(() => {
            submitBtn.innerHTML = `<span><i class="fa-solid fa-paper-plane"></i> Send Message</span>`;
            submitBtn.disabled = false;
          }, 3000);
        }
      }, 700);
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
// 7. Dynamic Custom Background Image Detector & Theme Adapter
// ----------------------------------------------------------------------------
let activeBackgroundImageUrl = null;

function detectCustomBackgroundImage() {
  const bgElement = document.getElementById('custom-bg-image');
  if (!bgElement) return;

  const candidateNames = [
    'background.jpg',
    'background.jpeg',
    'background.png',
    'background.webp',
    'bg.jpg',
    'bg.png',
    'bg.jpeg'
  ];

  for (const name of candidateNames) {
    const testImg = new Image();
    testImg.src = name;
    testImg.onload = function() {
      if (!activeBackgroundImageUrl) {
        activeBackgroundImageUrl = name;
        applyCustomBgOverlay();
      }
    };
  }
}

function applyCustomBgOverlay() {
  const bgElement = document.getElementById('custom-bg-image');
  if (!bgElement || !activeBackgroundImageUrl) return;

  const isLight = document.body.getAttribute('data-theme') === 'light';
  const overlay = isLight
    ? 'linear-gradient(to bottom, rgba(248, 250, 252, 0.88), rgba(248, 250, 252, 0.94))'
    : 'linear-gradient(to bottom, rgba(11, 15, 25, 0.88), rgba(11, 15, 25, 0.94))';

  bgElement.style.backgroundImage = `${overlay}, url('${activeBackgroundImageUrl}')`;
}

// Run on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', detectCustomBackgroundImage);
} else {
  detectCustomBackgroundImage();
}
