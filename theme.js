// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const savedTheme = localStorage.getItem('theme');
  
  // Age save kora theme load koro
  if (savedTheme === 'dark') {
    body.classList.add('dark');
  }

  // Button click korle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
  });
});