// Theme toggle with localStorage persistence
(function () {
    try {
        var saved = localStorage.getItem('theme');
        if (saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        }
    } catch (e) {}
})();

document.getElementById('theme-toggle').addEventListener('click', function () {
    var isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
});

// Accent color selector with persistence
(function () {
    try {
        var savedAccent = localStorage.getItem('accent');
        if (savedAccent) {
            document.documentElement.setAttribute('data-accent', savedAccent);
        } else {
            document.documentElement.setAttribute('data-accent', 'blue');
        }
    } catch (e) {
        document.documentElement.setAttribute('data-accent', 'blue');
    }
    var swatches = document.querySelectorAll('.swatch[data-accent]');
    swatches.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var accent = btn.getAttribute('data-accent');
            document.documentElement.setAttribute('data-accent', accent);
            try { localStorage.setItem('accent', accent); } catch (e) {}
        });
    });
})();

// Mobile navigation toggle
(function () {
    var toggle = document.querySelector('.nav-toggle');
    var menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', function () {
        var expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        menu.classList.toggle('open');
    });
})();

// Smooth scroll for internal links
(function () {
    var links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var targetId = link.getAttribute('href').slice(1);
            var target = document.getElementById(targetId);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, '', '#' + targetId);
        });
    });
})();

// Scroll reveal animations
(function () {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || revealEls.length === 0) {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
        return;
    }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
                setTimeout(function () { el.classList.add('is-visible'); }, Math.max(0, delay));
                io.unobserve(el);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
})();


