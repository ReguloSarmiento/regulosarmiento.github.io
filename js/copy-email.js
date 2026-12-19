export const EMAIL = 'regulo.sarmiento@gmail.com';

export function openEmailLink(link) {
  link.href = `mailto:${EMAIL}`;
}

const links = document.querySelectorAll('[data-email-link]');
links.forEach(link => openEmailLink(link));

document.querySelectorAll('[data-gmail-link]').forEach(link => {
  link.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent('Website enquiry')}`;
});

const copyButton = document.querySelector('[data-copy-email]');
const toast = document.querySelector('[data-toast]');
copyButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    const input = document.createElement('textarea');
    input.value = EMAIL;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  if (toast) { toast.textContent = `Copied ${EMAIL}`; toast.classList.add('visible'); setTimeout(() => toast.classList.remove('visible'), 2800); }
});
