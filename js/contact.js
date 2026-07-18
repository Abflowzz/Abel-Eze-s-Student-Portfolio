/* contact.js — client-side validation for the contact form
   Demonstrates: event handling, DOM manipulation, form validation,
   dynamic content updates. No backend is wired up, so a valid
   submission simulates a send and resets the form. */

(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return; // not on this page

  var banner = document.getElementById('form-banner');

  var fields = {
    name: {
      input: document.getElementById('name'),
      validate: function (value) { return value.trim().length > 0; },
      message: 'Enter your full name.'
    },
    email: {
      input: document.getElementById('email'),
      validate: function (value) {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value.trim());
      },
      message: 'Enter a valid email address, e.g. name@example.com.'
    },
    phone: {
      input: document.getElementById('phone'),
      validate: function (value) {
        var digitsOnly = /^[0-9]{7,15}$/;
        return digitsOnly.test(value.trim());
      },
      message: 'Use digits only, 7 to 15 numbers, no spaces or symbols.'
    },
    message: {
      input: document.getElementById('message'),
      validate: function (value) { return value.trim().length > 0; },
      message: 'Add a short message.'
    }
  };

  function showError(key) {
    var field = fields[key];
    var wrapper = field.input.closest('.field');
    wrapper.classList.add('has-error');
    var errorEl = wrapper.querySelector('.error-msg');
    if (errorEl) errorEl.textContent = field.message;
  }

  function clearError(key) {
    var field = fields[key];
    var wrapper = field.input.closest('.field');
    wrapper.classList.remove('has-error');
  }

  function validateField(key) {
    var field = fields[key];
    var valid = field.validate(field.input.value);
    if (valid) {
      clearError(key);
    } else {
      showError(key);
    }
    return valid;
  }

  // Clear a field's error as soon as the visitor starts fixing it
  Object.keys(fields).forEach(function (key) {
    fields[key].input.addEventListener('input', function () {
      clearError(key);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    banner.classList.remove('is-visible');

    var results = Object.keys(fields).map(validateField);
    var allValid = results.every(Boolean);

    if (!allValid) {
      var firstInvalidKey = Object.keys(fields).filter(function (key) {
        return !fields[key].validate(fields[key].input.value);
      })[0];
      if (firstInvalidKey) fields[firstInvalidKey].input.focus();
      return;
    }

    // Simulated send — no backend is connected in this project
    banner.textContent = '// Message ready to send — form validated, ' + fields.name.input.value.trim() + '.';
    banner.classList.add('is-visible');
    form.reset();
  });
})();
