document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Dynamic Sparkles Background (Replacing bubbles) ---
    const sparklesContainer = document.getElementById('sparkles-container');

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');

        // Randomize sparkle properties
        const top = Math.random() * 100; // Random vertical position
        const left = Math.random() * 100; // Random horizontal position
        const duration = Math.random() * 3 + 2; // Between 2s and 5s
        const delay = Math.random() * 5; // Random start delay

        sparkle.style.top = `${top}vh`;
        sparkle.style.left = `${left}vw`;
        sparkle.style.animationDuration = `${duration}s`;
        sparkle.style.animationDelay = `${delay}s`;

        sparklesContainer.appendChild(sparkle);

        // Remove sparkle over time to recycle
        setTimeout(() => {
            sparkle.remove();
        }, (duration + delay) * 1000 * 2); // multiplied by 2 because it alternates
    }

    // Set interval to continuously create sparkles slightly
    setInterval(createSparkle, 1500);

    // Initial batch of sparkles
    for (let i = 0; i < 30; i++) {
        createSparkle();
    }

    // --- Smooth Scrolling for all anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Button Interactivity Simulations ---
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Simple click effect
            const originalText = this.innerText;
            if (!this.classList.contains('btn-icon')) {
                this.innerText = 'Redirecting... ✦';
                setTimeout(() => {
                    this.innerText = originalText;
                }, 1000);
            }
        });
    });
});
