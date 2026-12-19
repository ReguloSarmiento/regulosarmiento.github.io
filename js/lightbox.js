const buttons = document.querySelectorAll('[data-lightbox]');
if (buttons.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.hidden = true;
  lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image preview">×</button><img alt="" src="">';
  document.body.appendChild(lightbox);
  const image = lightbox.querySelector('img');
  const close = lightbox.querySelector('button');
  const hide = () => { lightbox.hidden = true; close.scrollIntoView({ block: 'nearest' }); };
  buttons.forEach(button => button.addEventListener('click', () => { const source = button.querySelector('img') || button; image.src = source.currentSrc || source.src; image.alt = source.alt || 'Project screenshot'; lightbox.hidden = false; close.focus(); }));
  close.addEventListener('click', hide);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) hide(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !lightbox.hidden) hide(); });
}
