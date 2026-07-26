document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     MOBILE NAVIGATION TOGGLE
     ========================================================================== */
  const burgerMenu = document.getElementById('burgerMenu');
  const navLinks = document.getElementById('navLinks');

  if (burgerMenu && navLinks) {
    burgerMenu.addEventListener('click', () => {
      burgerMenu.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when link clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  /* ==========================================================================
     SCROLL EFFECT FOR NAVBAR
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    // Only apply transparency-to-solid transition if it's not a service page
    const isInterior = navbar.classList.contains('interior-page');
    
    if (!isInterior) {
      const handleScroll = () => {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      };
      
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // Initial check
    } else {
      navbar.classList.add('scrolled');
    }
  }

  /* ==========================================================================
     SCROLL ANIMATIONS (INTERSECTION OBSERVER)
     ========================================================================== */
  const animTargets = document.querySelectorAll('.animate-on-scroll');
  
  if ('IntersectionObserver' in window) {
    const animObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animTargets.forEach(target => animObserver.observe(target));
  } else {
    // Fallback if IntersectionObserver is not supported
    animTargets.forEach(target => target.classList.add('animated'));
  }

  /* ==========================================================================
     STATISTICS COUNTER ANIMATION
     ========================================================================== */
  const counterItems = document.querySelectorAll('.counter-number');
  
  if (counterItems.length > 0 && 'IntersectionObserver' in window) {
    const animateCounters = (element) => {
      const target = +element.getAttribute('data-target');
      const duration = 2000; // 2 seconds
      const startTime = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function (easeOutQuad)
        const easeProgress = progress * (2 - progress);
        
        const currentValue = Math.floor(easeProgress * target);
        element.textContent = currentValue;
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = target;
        }
      };
      
      requestAnimationFrame(updateCounter);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counterItems.forEach(item => counterObserver.observe(item));
  } else {
    // Fallback
    counterItems.forEach(item => {
      item.textContent = item.getAttribute('data-target');
    });
  }

  /* ==========================================================================
     LIGHTBOX FOR MASONRY GALLERY
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  
  if (lightbox && galleryItems.length > 0) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-title');
        
        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          if (lightboxCaption && title) {
            lightboxCaption.textContent = title.textContent;
          }
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden'; // Stop body scrolling
        }
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = ''; // Restore body scrolling
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  /* ==========================================================================
     CONTACT FORM VALIDATIONS
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('.form-input[required]');
    
    const validateEmail = (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validatePhone = (phone) => {
      return /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/.test(phone);
    };

    const checkInput = (input) => {
      let isValid = true;
      const val = input.value.trim();

      if (!val) {
        isValid = false;
      } else if (input.type === 'email' && !validateEmail(val)) {
        isValid = false;
      } else if (input.type === 'tel' && !validatePhone(val)) {
        isValid = false;
      }

      if (!isValid) {
        input.classList.add('is-invalid');
      } else {
        input.classList.remove('is-invalid');
      }

      return isValid;
    };

    inputs.forEach(input => {
      input.addEventListener('blur', () => checkInput(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          checkInput(input);
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let formIsValid = true;
      inputs.forEach(input => {
        if (!checkInput(input)) {
          formIsValid = false;
        }
      });

      if (formIsValid) {
        const nom = document.getElementById('formNom') ? document.getElementById('formNom').value.trim() : '';
        const phone = document.getElementById('formPhone') ? document.getElementById('formPhone').value.trim() : '';
        const email = document.getElementById('formEmail') ? document.getElementById('formEmail').value.trim() : '';
        const company = document.getElementById('formCompany') && document.getElementById('formCompany').value.trim() ? document.getElementById('formCompany').value.trim() : 'Non spécifié';
        const msg = document.getElementById('formMsg') ? document.getElementById('formMsg').value.trim() : '';

        // Format message for WhatsApp
        const waText = `*NOUVELLE DEMANDE DE DEVIS - SMTR*%0A%0A` +
          `👤 *Nom:* ${encodeURIComponent(nom)}%0A` +
          `📞 *Téléphone:* ${encodeURIComponent(phone)}%0A` +
          `✉️ *Email:* ${encodeURIComponent(email)}%0A` +
          `🏢 *Entreprise:* ${encodeURIComponent(company)}%0A` +
          `📝 *Détails du projet:* %0A${encodeURIComponent(msg)}`;

        const whatsappUrl = `https://wa.me/212660802183?text=${waText}`;

        // Show success alert
        const successAlert = document.getElementById('formSuccessAlert');
        if (successAlert) {
          successAlert.style.display = 'flex';
          setTimeout(() => {
            successAlert.style.display = 'none';
          }, 5000);
        }

        // Open WhatsApp in new window/app
        window.open(whatsappUrl, '_blank');
        contactForm.reset();
      }
    });
  }
});
