function applyDarkBlue() {
  const style = document.createElement('style');
  style.id = 'ext-dark-bg';
  style.textContent = `
    html, body {
      background-color: #00008B !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyDarkBlue);
} else {
  applyDarkBlue();
}