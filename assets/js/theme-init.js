
(function (d) {
    d.classList.add('js');

    // Restore saved theme and language
    try {
        var theme = localStorage.getItem('sidzi-theme');

        if (theme) {
            d.setAttribute('data-theme', theme);
        }

        if (localStorage.getItem('sidzi-lang') === 'fa') {
            d.lang = 'fa';
            d.dir = 'rtl';

            var font = document.createElement('link');
            font.rel = 'stylesheet';
            font.href = 'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;600;800&display=swap';

            document.head.appendChild(font);
        }
    } catch (e) {}

    // Enable landing intro on first visit per session
    try {
        var prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (!sessionStorage.getItem('seen') && !prefersReducedMotion) {
            d.classList.add('intro-lock');
        }
    } catch (e) {}
})(document.documentElement);
