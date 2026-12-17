// Small interactions for the portfolio. No libraries or server needed.

// Mobile navigation opens and closes with the menu button.
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

// Close the mobile menu after a navigation link is chosen.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  });
});

// Remember the visitor's preferred color theme on this device.
const themeButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('athith-portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light-theme');

function updateThemeButton() {
  const isLight = document.body.classList.contains('light-theme');
  themeButton.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  themeButton.querySelector('.theme-icon').textContent = isLight ? '☾' : '☼';
}
updateThemeButton();

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  localStorage.setItem('athith-portfolio-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
  updateThemeButton();
});

// Type a few short topics to make the hero feel lively.
const typedWord = document.querySelector('#typed-word');
const topics = ['the web', 'Python', 'problem-solving', 'good design'];
let topicIndex = 0;
let letterIndex = topics[0].length;
let deleting = true;

function typeNextLetter() {
  const currentTopic = topics[topicIndex];
  typedWord.textContent = currentTopic.slice(0, letterIndex);

  if (deleting) {
    letterIndex -= 1;
    if (letterIndex < 0) {
      deleting = false;
      topicIndex = (topicIndex + 1) % topics.length;
      letterIndex = 0;
    }
  } else {
    letterIndex += 1;
    if (letterIndex > topics[topicIndex].length) {
      deleting = true;
      window.setTimeout(typeNextLetter, 1200);
      return;
    }
  }
  window.setTimeout(typeNextLetter, deleting ? 65 : 105);
}
window.setTimeout(typeNextLetter, 1500);

// Reveal sections as they enter the screen. The fallback shows all content.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Highlight the navigation item for the section currently on screen.
const pageSections = document.querySelectorAll('main section[id]');
const pageLinks = document.querySelectorAll('.nav-links a');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        pageLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isCurrent);
          if (isCurrent) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  pageSections.forEach((section) => sectionObserver.observe(section));
}

// Show a back-to-top button after scrolling down the page.
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 550);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Certificate and proof buttons show editable placeholder details in a dialog.
const previewDialog = document.querySelector('.preview-dialog');
const dialogText = document.querySelector('#dialog-text');
document.querySelectorAll('[data-preview]').forEach((button) => {
  button.addEventListener('click', () => {
    dialogText.textContent = button.dataset.preview;
    previewDialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => previewDialog.close());
document.querySelector('.dialog-ok').addEventListener('click', () => previewDialog.close());
previewDialog.addEventListener('click', (event) => {
  if (event.target === previewDialog) previewDialog.close();
});

// Validate the contact fields, then prepare an email in the visitor's email app.
const contactForm = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = '';

  if (!contactForm.reportValidity()) {
    formMessage.textContent = 'Please complete each field with a valid email address.';
    return;
  }

  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(formData.get('subject'));
  const body = encodeURIComponent(`From: ${formData.get('name')} (${formData.get('email')})\n\n${formData.get('message')}`);
  formMessage.textContent = 'Your email app will open with this message ready. Nothing was sent by this page.';
  window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
});

// Keep the footer year up to date.
document.querySelector('#year').textContent = new Date().getFullYear();
