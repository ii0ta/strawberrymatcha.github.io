// Show the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();
// Add a small shadow to the header after scrolling
const top = document.querySelector('.top');
window.addEventListener('scroll', () => top.classList.toggle('scrolled', window.scrollY > 10));
