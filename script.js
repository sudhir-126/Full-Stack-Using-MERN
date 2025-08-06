// Modern dark mode toggle with localStorage persistence

// Grab toggle button and icon reference
const toggleBtn = document.getElementById('dark-mode-toggle');
const icon = toggleBtn.querySelector('i');

// Enable dark mode (add dark-mode class, change icon, set localStorage)
const enableDarkMode = () => {
  document.body.classList.add('dark-mode');
  icon.classList.remove('fa-moon');
  icon.classList.add('fa-sun');
  localStorage.setItem('sudhir-dark-mode', 'enabled'); // persist preference
};

// Disable dark mode (remove class, change icon, set localStorage)
const disableDarkMode = () => {
  document.body.classList.remove('dark-mode');
  icon.classList.remove('fa-sun');
  icon.classList.add('fa-moon');
  localStorage.setItem('sudhir-dark-mode', 'disabled'); // persist preference
};

// Toggle dark/light on button click
toggleBtn.addEventListener('click', () =>
  document.body.classList.contains('dark-mode')
    ? disableDarkMode()
    : enableDarkMode()
);

// If user previously selected dark mode, auto enable it
if (localStorage.getItem('sudhir-dark-mode') === 'enabled') enableDarkMode();
