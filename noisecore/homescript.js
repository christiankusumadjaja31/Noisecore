const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav-menu').querySelector('ul');

toggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  toggleButton.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
});

