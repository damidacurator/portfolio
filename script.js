/* ===========================
   PORTFOLIO — script.js
   =========================== */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  // animate hamburger
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// Close menu on nav link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = ''; s.style.opacity = '';
    });
  });
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(
  '.section-header, .about-images, .about-content, .skill-category, ' +
  '.project-card, .timeline-item, .leadership-card, .contact-item, ' +
  '.contact-socials-placeholder, .contact-form-wrap, .highlight-item, ' +
  '.design-card, .photo-card'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  // Stagger children within groups
  const parent = el.parentElement;
  const siblings = Array.from(parent.children).filter(c => c.classList.contains(el.classList[0]));
  const idx = siblings.indexOf(el);
  if (idx >= 0 && idx <= 4) {
    el.classList.add(`reveal-delay-${idx}`);
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => observer.observe(el));

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allNavLinks.forEach(link => {
        link.style.color = '';
        link.style.fontWeight = '';
      });
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) {
        activeLink.style.color = 'var(--clr-gold)';
      }
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── CONTACT FORM → EMAIL via Formspree ──
// ✅ SETUP: Replace 'YOUR_FORM_ID' below with your Formspree form ID
// Steps: 1. Go to https://formspree.io  2. Sign up FREE with idowusamuel065@gmail.com
//         3. Create a new form  4. Copy the ID (e.g. xpwzqabc)  5. Paste it below
const FORMSPREE_ID = 'xqervgzr'; // ✅ Connected to idowusamuel065@gmail.com

async function handleFormSubmit(e) {
  e.preventDefault();
  const btn      = document.getElementById('submitBtn');
  const btnText  = document.getElementById('btnText');
  const btnIcon  = document.getElementById('btnIcon');
  const success  = document.getElementById('formSuccess');
  const errMsg   = document.getElementById('formError');
  const form     = document.getElementById('contactForm');

  // Guard: if ID not yet set, show helpful message
  if (FORMSPREE_ID === 'YOUR_FORM_ID') {
    if (errMsg) errMsg.style.display = 'block';
    alert('📧 Form not yet connected!\n\n1. Go to formspree.io\n2. Sign up with idowusamuel065@gmail.com\n3. Create a form & copy the ID\n4. Paste it into script.js where it says YOUR_FORM_ID');
    return;
  }

  btn.disabled = true;
  btnText.textContent = 'Sending…';

  const data = new FormData(form);

  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      // ✅ Success — email sent to idowusamuel065@gmail.com
      btnText.textContent = 'Sent!';
      success.style.display = 'block';
      if (errMsg) errMsg.style.display = 'none';
      form.reset();
      setTimeout(() => {
        success.style.display = 'none';
        btnText.textContent = 'Send Message';
        btn.disabled = false;
      }, 5000);
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    btnText.textContent = 'Send Message';
    btn.disabled = false;
    if (errMsg) errMsg.style.display = 'block';
    setTimeout(() => { if (errMsg) errMsg.style.display = 'none'; }, 5000);
  }
}

// ── SMOOTH HIDE SCROLL INDICATOR ──
const scrollIndicator = document.getElementById('scrollIndicator');
window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    scrollIndicator.style.opacity = '0';
    scrollIndicator.style.pointerEvents = 'none';
  } else {
    scrollIndicator.style.opacity = '1';
  }
}, { passive: true });

// ── CURSOR GLOW (subtle) ──
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  pointer-events: none;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(212,168,83,0.04) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  z-index: 0;
  transition: left 0.3s ease, top 0.3s ease;
  will-change: left, top;
`;
document.body.appendChild(glow);
document.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
}, { passive: true });

// ── PLACEHOLDER TOOLTIP ──
document.querySelectorAll('.social-placeholder').forEach(icon => {
  icon.addEventListener('click', (e) => {
    e.preventDefault();
    alert('📝 Update this link with your social media handle in index.html');
  });
});
document.querySelectorAll('.social-todo').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    alert('📝 Update this link with your social media handle in index.html');
  });
});
