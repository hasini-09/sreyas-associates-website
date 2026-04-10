// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle (stub for future expansion)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            // Note: Since .desktop-only is set to display: none with !important in media query,
            // we'll toggle a special class if we implement a mobile drawer modal.
            navLinks.classList.toggle('desktop-only');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if(navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
            } else {
                navLinks.style.display = ''; // Reset
            }
        });
    }

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust scroll position for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Dismiss mobile menu if open
                if (window.innerWidth <= 768 && navLinks && navLinks.style.display === 'flex') {
                    navLinks.classList.toggle('desktop-only');
                    navLinks.style.display = ''; 
                }
            }
        });
    });

    // 3. Simple Scroll Reveal Animation for Cards
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply initial state and observe elements
    const elementsToAnimate = [
        ...document.querySelectorAll('.service-card'),
        ...document.querySelectorAll('.testimonial-card'),
        ...document.querySelectorAll('.feature-item'),
        document.querySelector('.hero-content'),
        document.querySelector('.experience-badge')
    ];

    elementsToAnimate.forEach((el, index) => {
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
        observer.observe(el);
    });
});
