const button = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-mobile-nav]');
if (button && menu) {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    menu.hidden = open;
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    button.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  }));
}
