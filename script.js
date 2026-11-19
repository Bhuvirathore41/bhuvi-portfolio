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
// 7. High-Performance 3D Interactive Digital Wave Horizon (Cyber Matrix Terrain)
// ----------------------------------------------------------------------------
let threeScene, threeCamera, threeRenderer;
let waveMesh, waveGeometry, wavePoints, wavePointsGeometry;
let initialPositions, initialCount;
let starfield, starGeometry;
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
    threeCamera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
    threeCamera.position.set(0, 10, 32);

    // 2. WebGL Renderer
    threeRenderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    threeRenderer.setSize(window.innerWidth, window.innerHeight);
    threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const isLight = document.body.getAttribute('data-theme') === 'light';

    // 3. Create 3D Digital Wave Terrain (Wireframe Surface + Crest Points)
    const planeWidth = 150;
    const planeHeight = 90;
    const segX = 58;
    const segY = 38;

    waveGeometry = new THREE.PlaneGeometry(planeWidth, planeHeight, segX, segY);
    waveGeometry.rotateX(-Math.PI / 2.3);
    waveGeometry.translate(0, -9, -10);

    const posAttr = waveGeometry.attributes.position;
    initialCount = posAttr.count;
    initialPositions = new Float32Array(initialCount * 3);

    for (let i = 0; i < initialCount; i++) {
      initialPositions[i * 3] = posAttr.getX(i);
      initialPositions[i * 3 + 1] = posAttr.getY(i);
      initialPositions[i * 3 + 2] = posAttr.getZ(i);
    }

    // Material 1: Wireframe Grid Mesh
    const waveMaterial = new THREE.MeshBasicMaterial({
      color: isLight ? 0x4338ca : 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.22 : 0.32
    });
    waveMesh = new THREE.Mesh(waveGeometry, waveMaterial);
    threeScene.add(waveMesh);

    // Material 2: Glowing Crest Particle Points
    const dotTexture = createDotTexture();
    const pointsMaterial = new THREE.PointsMaterial({
      size: 1.6,
      map: dotTexture,
      transparent: true,
      color: isLight ? 0x0284c7 : 0x06b6d4,
      opacity: isLight ? 0.55 : 0.85,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false
    });
    wavePoints = new THREE.Points(waveGeometry, pointsMaterial);
    threeScene.add(wavePoints);

    // 4. Distant Ambient Celestial Starfield
    const starCount = 650;
    starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const starPalette = [
      new THREE.Color(0x818cf8),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0xc084fc),
      new THREE.Color(0xffffff)
    ];

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 160;
      starPositions[i3 + 1] = Math.random() * 65 - 5; // concentrated in upper horizon
      starPositions[i3 + 2] = (Math.random() - 0.5) * 90 - 25;

      const c = starPalette[Math.floor(Math.random() * starPalette.length)];
      starColors[i3] = c.r;
      starColors[i3 + 1] = c.g;
      starColors[i3 + 2] = c.b;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 1.4,
      map: dotTexture,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.45 : 0.75,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false
    });
    starfield = new THREE.Points(starGeometry, starMaterial);
    threeScene.add(starfield);

    // 5. Event Listeners
    window.addEventListener('resize', onWindowResize, false);
    window.addEventListener('mousemove', onMouseMove, false);

    // 6. Animation Loop (Continuous Fluid Wave Motion + Ripple Physics)
    let clock = new THREE.Clock();

    function animate3D() {
      requestAnimationFrame(animate3D);

      const time = clock.getElapsedTime();

      // Smooth mouse follow (lerp interpolation)
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Scroll factor
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const scrollProgress = scrollY * 0.0025;

      // Dynamic Camera Glide
      threeCamera.position.x = mouseX * 6;
      threeCamera.position.y = 10 + mouseY * 3.5;
      threeCamera.position.z = 32 + Math.sin(scrollProgress * 0.4) * 2;
      threeCamera.lookAt(0, -2, -12);

      // Compute Wave Topography
      const pos = waveGeometry.attributes.position;
      const mousePlaneX = mouseX * 45;
      const mousePlaneZ = -10 - mouseY * 30;

      for (let i = 0; i < initialCount; i++) {
        const i3 = i * 3;
        const x = initialPositions[i3];
        const baseZ = initialPositions[i3 + 2];

        // Harmonic dual sine-cosine waves
        let elevation = Math.sin(x * 0.09 + time * 1.4 + scrollProgress) *
                        Math.cos(baseZ * 0.09 + time * 1.1) * 3.6;
        elevation += Math.sin((x + baseZ) * 0.06 + time * 1.6) * 1.6;

        // Interactive mouse kinetic ripple
        const dx = x - mousePlaneX;
        const dz = baseZ - mousePlaneZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist < 32) {
          elevation += Math.cos(dist * 0.35 - time * 3.5) * (32 - dist) * 0.13;
        }

        pos.setY(i, initialPositions[i3 + 1] + elevation);
      }
      pos.needsUpdate = true;

      // Gentle Starfield drift
      if (starfield) {
        starfield.rotation.y = time * 0.015;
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
  gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.9)');
  gradient.addColorStop(0.55, 'rgba(56, 189, 248, 0.45)');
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

  if (waveMesh && waveMesh.material) {
    waveMesh.material.color.setHex(isLight ? 0x4338ca : 0x6366f1);
    waveMesh.material.opacity = isLight ? 0.22 : 0.32;
    waveMesh.material.needsUpdate = true;
  }

  if (wavePoints && wavePoints.material) {
    wavePoints.material.color.setHex(isLight ? 0x0284c7 : 0x06b6d4);
    wavePoints.material.opacity = isLight ? 0.55 : 0.85;
    wavePoints.material.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    wavePoints.material.needsUpdate = true;
  }

  if (starfield && starfield.material) {
    starfield.material.opacity = isLight ? 0.45 : 0.75;
    starfield.material.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    starfield.material.needsUpdate = true;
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
