const revealItems = document.querySelectorAll('section, .section-title');

revealItems.forEach((item) => item.classList.add('scroll-reveal'));

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealOnScroll.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealOnScroll.observe(item));

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('vertex-theme');

if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
}

const updateThemeLabel = () => {
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    themeToggle.setAttribute('title', isLight ? 'Switch to dark mode' : 'Switch to light mode');
};

updateThemeLabel();

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('vertex-theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
    updateThemeLabel();
});
