// Toggle mobile navigation
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', function () {
    const isActive = navLinks.classList.toggle('active');
    // Update aria-expanded for accessibility
    hamburger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
  });
});
