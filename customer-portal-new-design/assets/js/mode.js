const toggleBtn = document.querySelector('.mode-toogle-btn');
const body = document.body;

// Check saved mode from localStorage
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
}

toggleBtn.addEventListener('click', function () {
    body.classList.toggle('dark');

    // Save preference
    if (body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});
