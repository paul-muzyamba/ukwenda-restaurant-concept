/* ============================================
   main.js
   Three responsibilities only:
   1. Sticky navbar on scroll
   2. Mobile hamburger menu toggle
   3. Menu category filtering
   4. Reservation form submission
============================================ */


/* -------------------------------------------
   1. STICKY NAVBAR
   Adds 'scrolled' class when page scrolls down
------------------------------------------- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* -------------------------------------------
   2. MOBILE HAMBURGER MENU
------------------------------------------- */
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('nav-links');

hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});


/* -------------------------------------------
   3. MENU CATEGORY FILTER
------------------------------------------- */
const tabButtons = document.querySelectorAll('.tab-btn');
const menuCards  = document.querySelectorAll('.menu-card');

tabButtons.forEach(function (btn) {

  btn.addEventListener('click', function () {

    // Step 1: Remove active from all tabs, add to clicked one
    tabButtons.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');

    // Step 2: Get the category from the button's data attribute
    const selectedCategory = btn.getAttribute('data-category');

    // Step 3: Show or hide cards based on category
    menuCards.forEach(function (card) {
      const cardCategory = card.getAttribute('data-category');

      if (selectedCategory === 'all' || selectedCategory === cardCategory) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });

  });
});


/* -------------------------------------------
   4. RESERVATION FORM SUBMISSION
------------------------------------------- */
const form        = document.getElementById('reservation-form');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', function (e) {
  e.preventDefault();   // Stop page from refreshing

  // Show the success message
  formSuccess.style.display = 'block';

  // Reset the form fields
  form.reset();

  // Hide the success message after 5 seconds
  setTimeout(function () {
    formSuccess.style.display = 'none';
  }, 5000);
});