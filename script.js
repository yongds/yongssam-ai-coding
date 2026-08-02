const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

const accordion = document.querySelector('[data-accordion]');
const accordionTrigger = document.getElementById('instructorToggle');
const accordionPanel = document.getElementById('instructorPanel');

function setAccordion(open) {
  if (!accordion || !accordionTrigger || !accordionPanel) return;
  accordion.classList.toggle('open', open);
  accordionTrigger.setAttribute('aria-expanded', String(open));
  accordionPanel.hidden = !open;
}

setAccordion(false);

if (accordionTrigger) {
  accordionTrigger.addEventListener('click', () => {
    const isOpen = accordionTrigger.getAttribute('aria-expanded') === 'true';
    setAccordion(!isOpen);
  });
}
