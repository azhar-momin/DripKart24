/* ============================================
   DRIPKART - Scroll Animations Module
   ============================================ */

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (!entry.target.classList.contains('stagger-children')) {
                    // observer.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children').forEach(el => {
        observer.observe(el);
    });
}

// Counter animation for stats
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.floor(current).toLocaleString('en-IN');
        }, 16);
    });
}

// Smooth page load
function pageLoadAnimation() {
    document.body.classList.add('page-transition');
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => loader.classList.add('loaded'), 600);
    }
}

// Init on DOM load
document.addEventListener('DOMContentLoaded', () => {
    pageLoadAnimation();
    setTimeout(initScrollAnimations, 100);
});
