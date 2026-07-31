document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');

    function hideLoader() {
        if (loader && loader.style.display !== 'none') {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }
    }

    hideLoader();

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('bi-moon-fill');
                icon.classList.toggle('bi-sun-fill');
            }
        });
    }

    const searchInput = document.getElementById('searchProject');
    const projectBoxes = document.querySelectorAll('.project-box');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            projectBoxes.forEach(box => {
                const name = box.getAttribute('data-name') ? box.getAttribute('data-name').toLowerCase() : '';
                if (name.includes(query)) {
                    box.style.display = 'flex';
                } else {
                    box.style.display = 'none';
                }
            });
        });
    }
});