document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  // Input Field References
  const fields = {
    fullName: {
      input: document.getElementById('fullName'),
      error: document.getElementById('nameError'),
      validate: (val) => val.trim().length >= 3 ? '' : 'Name must be at least 3 characters.'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Please enter a valid email address.'
    },
    service: {
      input: document.getElementById('service'),
      error: document.getElementById('serviceError'),
      validate: (val) => val !== '' ? '' : 'Please select a service option.'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (val) => val.trim().length >= 10 ? '' : 'Message must be at least 10 characters long.'
    }
  };

  // Real-time validation on input/blur
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    
    field.input.addEventListener('blur', () => {
      validateField(field);
    });

    field.input.addEventListener('input', () => {
      if (field.input.parentElement.classList.contains('invalid')) {
        validateField(field);
      }
    });
  });

  function validateField(field) {
    const errorMessage = field.validate(field.input.value);
    if (errorMessage) {
      field.error.textContent = errorMessage;
      field.input.parentElement.classList.add('invalid');
      return false;
    } else {
      field.error.textContent = '';
      field.input.parentElement.classList.remove('invalid');
      return true;
    }
  }

  // Submit Handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    // Validate all fields on submit
    Object.keys(fields).forEach(key => {
      const isValid = validateField(fields[key]);
      if (!isValid) isFormValid = false;
    });

    if (isFormValid) {
      // Show success indicator & reset form
      successMsg.style.display = 'block';
      form.reset();
      
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 5000);
    }
  });
});