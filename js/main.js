/* ══════════════════════════════════════
   DIVIDEND-EX.DE — Main JS
   ══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Mobile Nav Toggle ── */
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !open);
      navLinks.classList.toggle('open');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
      });
    });
  }


  /* ── Scroll Reveal ── */
  const revealElements = document.querySelectorAll(
    '.feature-card, .strategy-container, .faq-item, .cta-box, .ticker-card'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = entry.target.parentElement.querySelectorAll('.reveal');
        const index = Array.from(siblings).indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => observer.observe(el));


  /* ── Nav background on scroll ── */
  const nav = document.querySelector('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 100) {
      nav.style.borderBottomColor = 'rgba(148, 163, 184, 0.12)';
    } else {
      nav.style.borderBottomColor = 'rgba(148, 163, 184, 0.08)';
    }
    lastScroll = scrollY;
  }, { passive: true });


  /* ── Newsletter form (placeholder) ── */
  const form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      if (email) {
        // TODO: Connect to your email service (Mailchimp, ConvertKit, etc.)
        form.innerHTML = `
          <div style="
            font-family: var(--font-mono);
            color: var(--accent-green);
            font-size: 0.9rem;
            padding: 0.85rem;
          ">
            ✓ Eingetragen! Du bekommst den nächsten Report am Montag.
          </div>
        `;
      }
    });
  }

});
