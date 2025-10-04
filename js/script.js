const btn = document.getElementById('modoBtn');

btn.addEventListener('click', () => {
  const isDark = document.body.getAttribute('data-bs-theme') === 'dark';
  document.body.setAttribute('data-bs-theme', isDark ? 'light' : 'dark');
  document.body.style.backgroundColor = isDark ? '#f8f9fa' : '#121212';
  document.body.style.color = isDark ? '#000' : '#fff';
  btn.innerText = isDark ? 'Modo oscuro' : 'Modo claro';
});
