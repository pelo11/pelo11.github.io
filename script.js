// ===== 1. MOBILE MENU =====
// On small screens the nav links are hidden. Clicking ☰ toggles the "open" class.
const toggle = document.querySelector('.nav__toggle');
const links = document.querySelector('.nav__links');

toggle.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu after tapping a link
links.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => links.classList.remove('open'))
);

// ===== 2. FOOTER YEAR =====
// Fills in the current year automatically, so you never have to update it.
document.getElementById('year').textContent = new Date().getFullYear();

// ===== 3. CONTACT FORM → EMAIL =====
// No server needed: builds a "mailto:" link with the visitor's message
// and opens their email app with everything filled in.
const form = document.getElementById('contact-form');
const MY_EMAIL = 'pelopilane11@gmail.com';

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  const data = new FormData(form);
  const subject = `Website quote: ${data.get('business')}`;
  const body = `Hi Boipelo,\n\n${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('business')})`;

  window.location.href =
    `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// ===== 4. SCROLL REVEAL =====
// Cards fade in as they scroll into view. IntersectionObserver tells us
// when an element becomes visible on screen.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
