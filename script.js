/**
 * Aura Luxe Interiors - Interactive Scripts
 * Handles UX mechanics: hamburger navigation, scroll reactions, active link states, and interactive form feedback.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Interactivity
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 2. Dynamic Scroll Header Reaction
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Highlight Current Active Menu Item dynamically
  const currentPath = window.location.pathname;
  const pageName = currentPath.split("/").pop();
  
  const navLinks = document.querySelectorAll('.nav-link');
  let activeSet = false;

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (pageName === href || (pageName === '' && href === 'index.html')) {
      link.classList.add('active');
      activeSet = true;
    } else {
      link.classList.remove('active');
    }
  });

  // Fallback to active index if none match (local filesystem paths can be tricky)
  if (!activeSet && navLinks.length > 0) {
    if (pageName.includes('about')) {
      navLinks[1].classList.add('active');
    } else if (pageName.includes('contact')) {
      navLinks[2].classList.add('active');
    } else {
      navLinks[0].classList.add('active');
    }
  }

  // 4. Bespoke Consultation Form Feedback
  const contactForm = document.getElementById('consultation-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      // Visual Feedback Cycle
      submitBtn.innerHTML = 'TRANSIT IN PROGRESS...';
      submitBtn.style.opacity = '0.7';
      submitBtn.disabled = true;

      setTimeout(() => {
        // Successful Mock Form Submission Feedback
        const formBox = document.querySelector('.contact-form-box');
        formBox.style.transition = 'all 0.5s ease';
        formBox.style.opacity = '0';
        
        setTimeout(() => {
          formBox.innerHTML = `
            <div style="text-align: center; padding: 4rem 1rem;">
              <div style="font-size: 3rem; color: var(--accent-gold); margin-bottom: 2rem; font-family: var(--font-serif); font-style: italic;">Thank You</div>
              <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">INQUIRY SECURED</h3>
              <p style="color: var(--text-secondary); font-weight: 300; font-size: 0.95rem; max-width: 400px; margin: 0 auto 2.5rem auto; line-height: 1.6;">
                Our lead designers are reviewing your space goals. A bespoke curation consultation proposal will be delivered within 24 business hours.
              </p>
              <a href="index.html" class="btn btn-primary" style="display: inline-flex;">RETURN HOME</a>
            </div>
          `;
          formBox.style.opacity = '1';
        }, 500);

      }, 1800);
    });
  }
});
