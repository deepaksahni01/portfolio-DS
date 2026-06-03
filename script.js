/* script.js - Digital Marketing & Web Growth Portfolio Interactions */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. MOBILE NAVBAR & SCROLL BEHAVIOR
  // ==========================================
  const header = document.querySelector('header');
  const burgerMenu = document.querySelector('.burger-menu');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Navbar glass opacity on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burgerMenu.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Active section indicator on scroll
  const sections = document.querySelectorAll('section');
  
  const activeLinkOnScroll = () => {
    let scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
        const currentId = section.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  
  window.addEventListener('scroll', activeLinkOnScroll);

  // ==========================================
  // 2. INTERACTIVE PARTICLES BACKGROUND
  // ==========================================
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const colors = ['rgba(139, 92, 246, 0.4)', 'rgba(0, 240, 255, 0.4)', 'rgba(217, 70, 239, 0.3)'];
    
    // Mouse interactivity coordinates
    let mouse = {
      x: null,
      y: null,
      radius: 120
    };

    window.addEventListener('mousemove', (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Particle constructor
    class Particle {
      constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }
      
      // Draw single particle
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      
      // Update position and check collision with mouse/boundaries
      update() {
        // Boundary collision check
        if (this.x > canvas.width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.directionY = -this.directionY;
        }

        // Mouse collision/interaction (push away gently)
        if (mouse.x && mouse.y) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius + this.size) {
            if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
              this.x += 2;
            }
            if (mouse.x > this.x && this.x > this.size * 10) {
              this.x -= 2;
            }
            if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
              this.y += 2;
            }
            if (mouse.y > this.y && this.y > this.size * 10) {
              this.y -= 2;
            }
          }
        }

        // Move particle
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    // Populate particles
    function initParticles() {
      particlesArray = [];
      let numberOfParticles = Math.floor((canvas.width * canvas.height) / 13000);
      
      // Limit particles on mobile to maintain high frames
      if (window.innerWidth < 768) {
        numberOfParticles = Math.min(numberOfParticles, 40);
      } else {
        numberOfParticles = Math.min(numberOfParticles, 100);
      }

      for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1.5;
        let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.4) - 0.2;
        let directionY = (Math.random() * 0.4) - 0.2;
        let color = colors[Math.floor(Math.random() * colors.length)];
        
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
      }
    }

    // Connect particles with fading dynamic lines
    function connectParticles() {
      let opacityValue = 1;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          let dx = particlesArray[a].x - particlesArray[b].x;
          let dy = particlesArray[a].y - particlesArray[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 140) {
            opacityValue = 1 - (distance / 140);
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacityValue * 0.15})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    // Main animation loop
    function animateParticles() {
      requestAnimationFrame(animateParticles);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connectParticles();
    }

    // Handle canvas resizing
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }

    window.addEventListener('resize', resizeCanvas);
    
    // Initial setup
    resizeCanvas();
    animateParticles();
  }

  // ==========================================
  // 3. 3D CARD HOVER TILT EFFECT
  // ==========================================
  const tiltCards = document.querySelectorAll('.glass-card, .brand-badge');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse x within card
      const y = e.clientY - rect.top;  // Mouse y within card
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation degree (max 8 degrees tilt)
      const rotateX = ((centerY - y) / centerY) * 8;
      const rotateY = ((x - centerX) / centerX) * 8;
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      // Return smoothly to original state
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  // ==========================================
  // 4. SCROLL REVEAL & SKILLS METER ANIMATIONS
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
        
        // Trigger specific skills animation if it's the skills column
        if (entry.target.id === 'skills' || entry.target.contains(document.querySelector('.skills-column'))) {
          animateSkills();
        }
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });

  // Skill trigger handler
  let skillsAnimated = false;
  
  function animateSkills() {
    if (skillsAnimated) return;
    
    // 1. Circular Progress (Digital Marketing)
    const circularProgressElements = document.querySelectorAll('.circle-progress');
    circularProgressElements.forEach(circle => {
      const percent = circle.getAttribute('data-percent');
      const radius = circle.r.baseVal.value;
      const circumference = 2 * Math.PI * radius; // Approx 339.29
      
      // Calculate dashoffset
      const offset = circumference - (percent / 100) * circumference;
      circle.style.strokeDashoffset = offset;
    });

    // 2. Linear Progress (Technical / Web)
    const linearProgressElements = document.querySelectorAll('.skill-bar-fill');
    linearProgressElements.forEach(bar => {
      const percent = bar.getAttribute('data-percent');
      bar.style.width = `${percent}%`;
    });
    
    skillsAnimated = true;
  }

  // Backup scroll reveal check in case observer is not immediately active
  setTimeout(() => {
    // Force checking if elements are visible on page load
    reveals.forEach(reveal => {
      const rect = reveal.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        reveal.classList.add('active');
        if (reveal.id === 'skills' || reveal.contains(document.querySelector('.skills-column'))) {
          animateSkills();
        }
      }
    });
  }, 100);

  // ==========================================
  // 5. CONTACT FORM VALIDATION & NOTIFICATION
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const notification = document.getElementById('form-notification');

  if (contactForm && notification) {
    
    const showNotification = (message, type) => {
      const icon = notification.querySelector('.notification-icon');
      const text = notification.querySelector('.notification-text');
      
      // Clean previous classes
      notification.classList.remove('success', 'error', 'show');
      
      // Setup content
      text.textContent = message;
      
      if (type === 'success') {
        notification.classList.add('success');
        icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
      } else {
        notification.classList.add('error');
        icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
      }
      
      // Trigger animations
      setTimeout(() => {
        notification.classList.add('show');
      }, 50);

      // Hide after 4 seconds
      setTimeout(() => {
        notification.classList.remove('show');
      }, 4000);
    };

    const validateInput = (input) => {
      const group = input.closest('.form-group');
      const value = input.value.trim();
      let isValid = true;
      
      if (input.required && value === '') {
        isValid = false;
      }
      
      if (isValid && input.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
      }
      
      if (!isValid) {
        group.classList.add('has-error');
      } else {
        group.classList.remove('has-error');
      }
      
      return isValid;
    };

    // Live validation on blur
    const formInputs = contactForm.querySelectorAll('.form-control');
    formInputs.forEach(input => {
      input.addEventListener('blur', () => validateInput(input));
      input.addEventListener('input', () => {
        // Clear error as soon as user types
        const group = input.closest('.form-group');
        if (group.classList.contains('has-error')) {
          group.classList.remove('has-error');
        }
      });
    });

    // Form submit handler
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      
      // Run validation on all fields
      formInputs.forEach(input => {
        if (!validateInput(input)) {
          isFormValid = false;
        }
      });
      
      if (!isFormValid) {
        showNotification('Please correct the highlighted fields before sending.', 'error');
        return;
      }
      
      // Visual feedback: submitting state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending message...</span>';
      submitBtn.style.opacity = '0.7';
      
      // Simulate API submit (since it's a static site portfolio, we log it and show successful interaction)
      setTimeout(() => {
        showNotification('Thank you! Your message has been sent successfully.', 'success');
        
        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        submitBtn.style.opacity = '1';
        
        // Clear focus classes
        document.querySelectorAll('.form-group').forEach(group => {
          group.classList.remove('has-error');
        });
      }, 1500);
    });
  }
});
