/* Horus - Main JavaScript */

// Tab switcher for login page
document.querySelectorAll('.login-tabs .tab').forEach(function(tab) {
  tab.addEventListener('click', function(e) {
    e.preventDefault();
    const t = new URL(tab.href).searchParams.get('t') || 'patient';
    const form = document.querySelector('.login-form');
    if (form) {
      let input = form.querySelector('input[name="login_type"]');
      if (!input) {
        input = document.createElement('input');
        input.type = 'hidden';
        input.name = 'login_type';
        form.appendChild(input);
      }
      input.value = t;
    }
    window.location.href = tab.href;
  });
});
