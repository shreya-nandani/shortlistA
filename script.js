document.addEventListener('DOMContentLoaded', () => {
  // --- HERO CANVAS "BUILDING" OVERLAY EFFECT ---
  const canvas = document.getElementById('hero-build-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let nodes = [];
    const maxNodes = 35;
    const connectionDist = 130;

    const resizeCanvas = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Node particle class representing architectural points building up
    class Node {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1.5;
        this.progress = Math.random(); // build line sequence
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.progress += 0.005;
        if (this.progress > 1) this.progress = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(167, 139, 250, 0.7)'; // violet-400
        ctx.fill();
      }
    }

    for (let i = 0; i < maxNodes; i++) {
      nodes.push(new Node());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw active building structure connection lines
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update();
        nodes[i].draw();

        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.35;
            
            // Draw progress build beam along the connecting edge
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            
            // Beam drawing effect simulation
            const targetX = nodes[i].x + (nodes[j].x - nodes[i].x) * nodes[i].progress;
            const targetY = nodes[i].y + (nodes[j].y - nodes[i].y) * nodes[i].progress;
            
            ctx.lineTo(targetX, targetY);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`; // violet-500
            ctx.lineWidth = 1;
            ctx.stroke();

            // Glow point on active draw edge
            ctx.beginPath();
            ctx.arc(targetX, targetY, 1.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(192, 132, 252, ${alpha * 1.5})`;
            ctx.fill();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();
  }


  // --- MOBILE MENU FUNCTIONALITY ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = () => {
    const isOpen = mobileMenu.classList.contains('hidden');
    if (isOpen) {
      mobileMenu.classList.remove('hidden');
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileMenu.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (!mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });


  // --- FORM VALIDATION & SUBMISSION ---
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const messageInput = document.getElementById('message');
  const submitButton = form.querySelector('button[type="submit"]');
  const successBanner = document.getElementById('form-success');

  const showError = (errorId, inputElement, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
    inputElement.classList.remove('border-slate-800', 'border-emerald-500');
    inputElement.classList.add('border-rose-500');
    inputElement.classList.add('shake');

    setTimeout(() => {
      inputElement.classList.remove('shake');
    }, 400);
    inputElement.setAttribute('aria-invalid', 'true');
  };

  const clearError = (errorId, inputElement) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
    inputElement.classList.remove('border-rose-500');
    inputElement.classList.add('border-slate-800');
    inputElement.removeAttribute('aria-invalid');
  };

  [nameInput, emailInput, phoneInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      clearError(`${input.id}-error`, input);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (successBanner) successBanner.classList.add('hidden');

    let isValid = true;
    let firstInvalidInput = null;

    if (nameInput.value.trim() === '') {
      showError('name-error', nameInput, '❌ Please enter your name');
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = nameInput;
    } else {
      clearError('name-error', nameInput);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '') {
      showError('email-error', emailInput, '❌ Please enter your email');
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = emailInput;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      showError('email-error', emailInput, '❌ Please enter a valid email address');
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = emailInput;
    } else {
      clearError('email-error', emailInput);
    }

    if (phoneInput.value.trim() !== '') {
      const phoneRegex = /^(\+91[- ]?)?[6-9]\d{9}$/;
      if (!phoneRegex.test(phoneInput.value.trim())) {
        showError('phone-error', phoneInput, '❌ Please enter a valid phone number');
        isValid = false;
        if (!firstInvalidInput) firstInvalidInput = phoneInput;
      } else {
        clearError('phone-error', phoneInput);
      }
    } else {
      clearError('phone-error', phoneInput);
    }

    if (messageInput.value.trim() === '') {
      showError('message-error', messageInput, '❌ Please enter your message');
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = messageInput;
    } else if (messageInput.value.trim().length < 10) {
      showError('message-error', messageInput, '❌ Message must be at least 10 characters long');
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = messageInput;
    } else {
      clearError('message-error', messageInput);
    }

    if (!isValid) {
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    const originalBtnText = submitButton.innerHTML;
    
    submitButton.disabled = true;
    submitButton.classList.add('opacity-80', 'cursor-not-allowed');
    submitButton.innerHTML = `
      <span class="inline-flex items-center justify-center gap-2">
        <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Sending...</span>
      </span>
    `;

    await new Promise((resolve) => setTimeout(resolve, 1000));

    submitButton.disabled = false;
    submitButton.classList.remove('opacity-80', 'cursor-not-allowed');
    submitButton.innerHTML = originalBtnText;

    if (successBanner) {
      successBanner.classList.remove('hidden');
      successBanner.scrollIntoView({ behavior: 'smooth' });
    }
    form.reset();

    [nameInput, emailInput, phoneInput, messageInput].forEach((input) => {
      input.classList.remove('border-rose-500', 'border-emerald-500');
      input.classList.add('border-slate-800');
    });
  });
});