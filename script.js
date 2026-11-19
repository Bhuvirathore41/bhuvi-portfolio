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

    if (typeof update3DBackgroundTheme === 'function') {
      update3DBackgroundTheme(theme);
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
// 7. High-Performance 3D Interactive WebGL Background System
// ----------------------------------------------------------------------------
let threeScene, threeCamera, threeRenderer;
let particleSystem, particleGeometry, particlePositions, particlePhases;
let polyhedron1, polyhedron2, orbitRing;
let mouseX = 0, mouseY = 0, targetMouseX = 0, targetMouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

function init3DBackground() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

  // Check for Three.js
  if (typeof THREE === 'undefined') {
    init2DFallbackBackground(canvas);
    return;
  }

  try {
    // 1. Scene & Camera Setup
    threeScene = new THREE.Scene();
    threeCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    threeCamera.position.z = 32;

    // 2. WebGL Renderer
    threeRenderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    threeRenderer.setSize(window.innerWidth, window.innerHeight);
    threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 3. Create Custom Glowing Circle Texture
    const dotTexture = createDotTexture();

    // 4. Create 3D Particle Cloud (1,400 particles)
    const particleCount = 1400;
    particleGeometry = new THREE.BufferGeometry();
    particlePositions = new Float32Array(particleCount * 3);
    particlePhases = new Float32Array(particleCount);
    const particleColors = new Float32Array(particleCount * 3);

    // Color palette: Indigo, Cyan, Violet
    const palette = [
      new THREE.Color(0x6366f1), // Indigo
      new THREE.Color(0x06b6d4), // Cyan
      new THREE.Color(0xa855f7), // Violet
      new THREE.Color(0x38bdf8)  // Sky blue
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      particlePositions[i3] = (Math.random() - 0.5) * 85;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 65;
      particlePositions[i3 + 2] = (Math.random() - 0.5) * 65;

      particlePhases[i] = Math.random() * Math.PI * 2;

      const color = palette[Math.floor(Math.random() * palette.length)];
      particleColors[i3] = color.r;
      particleColors[i3 + 1] = color.g;
      particleColors[i3 + 2] = color.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const isLight = document.body.getAttribute('data-theme') === 'light';

    const particleMaterial = new THREE.PointsMaterial({
      size: 1.8,
      map: dotTexture,
      transparent: true,
      vertexColors: true,
      opacity: isLight ? 0.6 : 0.85,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false
    });

    particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    threeScene.add(particleSystem);

    // 5. Create 3D Wireframe Polyhedra
    // Polyhedron 1: Large Icosahedron
    const geo1 = new THREE.IcosahedronGeometry(8.5, 1);
    const mat1 = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.18 : 0.25
    });
    polyhedron1 = new THREE.Mesh(geo1, mat1);
    polyhedron1.position.set(16, 5, -8);
    threeScene.add(polyhedron1);

    // Polyhedron 2: Inner Octahedron
    const geo2 = new THREE.OctahedronGeometry(5.5, 0);
    const mat2 = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.16 : 0.22
    });
    polyhedron2 = new THREE.Mesh(geo2, mat2);
    polyhedron2.position.set(-18, -6, -10);
    threeScene.add(polyhedron2);

    // Orbit Ring: Torus
    const ringGeo = new THREE.TorusGeometry(12, 0.06, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: isLight ? 0.14 : 0.2
    });
    orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.position.set(0, 0, -12);
    orbitRing.rotation.x = Math.PI / 4;
    threeScene.add(orbitRing);

    // 6. Event Listeners
    window.addEventListener('resize', onWindowResize, false);
    window.addEventListener('mousemove', onMouseMove, false);

    // 7. Start Animation Loop
    let clock = new THREE.Clock();

    function animate3D() {
      requestAnimationFrame(animate3D);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow (lerp)
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Subtle scroll parallax
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const scrollFactor = scrollY * 0.003;

      threeCamera.position.x = mouseX * 5;
      threeCamera.position.y = mouseY * 4;
      threeCamera.position.z = 32 + Math.sin(scrollFactor * 0.5) * 2;
      threeCamera.lookAt(threeScene.position);

      // Rotate particle cloud gently
      if (particleSystem) {
        particleSystem.rotation.y = elapsedTime * 0.03 + scrollFactor * 0.5;
        particleSystem.rotation.x = elapsedTime * 0.015;

        // Wave oscillation on particles
        const positions = particleGeometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const phase = particlePhases[i];
          positions[i3 + 1] += Math.sin(elapsedTime * 0.8 + phase) * 0.012;
        }
        particleGeometry.attributes.position.needsUpdate = true;
      }

      // Rotate polyhedra in 3D
      if (polyhedron1) {
        polyhedron1.rotation.x += 0.002;
        polyhedron1.rotation.y += 0.003;
        polyhedron1.position.y = 5 + Math.sin(elapsedTime * 0.6) * 1.5;
      }

      if (polyhedron2) {
        polyhedron2.rotation.x -= 0.0025;
        polyhedron2.rotation.z += 0.002;
        polyhedron2.position.y = -6 + Math.cos(elapsedTime * 0.7) * 1.2;
      }

      if (orbitRing) {
        orbitRing.rotation.z += 0.0015;
        orbitRing.rotation.x += 0.001;
      }

      threeRenderer.render(threeScene, threeCamera);
    }

    animate3D();

  } catch (error) {
    console.warn("WebGL initialization failed, switching to 2D canvas fallback:", error);
    init2DFallbackBackground(canvas);
  }
}

function createDotTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.85)');
  gradient.addColorStop(0.55, 'rgba(129, 140, 248, 0.45)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  return new THREE.CanvasTexture(canvas);
}

function onWindowResize() {
  windowHalfX = window.innerWidth / 2;
  windowHalfY = window.innerHeight / 2;

  if (threeCamera && threeRenderer) {
    threeCamera.aspect = window.innerWidth / window.innerHeight;
    threeCamera.updateProjectionMatrix();
    threeRenderer.setSize(window.innerWidth, window.innerHeight);
  }
}

function onMouseMove(event) {
  targetMouseX = (event.clientX - windowHalfX) / windowHalfX;
  targetMouseY = -(event.clientY - windowHalfY) / windowHalfY;
}

function update3DBackgroundTheme(theme) {
  const isLight = theme === 'light';

  if (particleSystem && particleSystem.material) {
    particleSystem.material.opacity = isLight ? 0.6 : 0.85;
    particleSystem.material.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    particleSystem.material.needsUpdate = true;
  }

  if (polyhedron1 && polyhedron1.material) {
    polyhedron1.material.opacity = isLight ? 0.18 : 0.28;
    polyhedron1.material.color.setHex(isLight ? 0x4338ca : 0x6366f1);
  }

  if (polyhedron2 && polyhedron2.material) {
    polyhedron2.material.opacity = isLight ? 0.16 : 0.25;
    polyhedron2.material.color.setHex(isLight ? 0x0284c7 : 0x06b6d4);
  }

  if (orbitRing && orbitRing.material) {
    orbitRing.material.opacity = isLight ? 0.14 : 0.22;
    orbitRing.material.color.setHex(isLight ? 0x7c3aed : 0xa855f7);
  }
}

// ----------------------------------------------------------------------------
// 8. 2D Interactive Constellation Fallback (Offline / Low-Power Mode)
// ----------------------------------------------------------------------------
function init2DFallbackBackground(canvas) {
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const particles = [];
  const count = Math.floor((width * height) / 14000);

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1
    });
  }

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw2D() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.body.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(79, 70, 229, 0.45)' : 'rgba(99, 102, 241, 0.65)';
    const lineColor = isLight ? 'rgba(99, 102, 241, 0.08)' : 'rgba(99, 102, 241, 0.12)';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw2D);
  }

  draw2D();
}

// Automatically trigger 3D setup once document is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init3DBackground);
} else {
  init3DBackground();
}
