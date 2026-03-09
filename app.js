document.addEventListener('DOMContentLoaded', () => {
    // Top Navbar Background changing on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Hamburger/Burger Icon)
    const burger = document.getElementById('burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav Visibility
        nav.classList.toggle('active');

        // Animate Burger Lines
        burger.classList.toggle('toggle');
    });

    // Close the mobile menu automatically when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                burger.classList.remove('toggle');
            }
        });
    });

    // Simple SPA Routing Logic
    const pages = document.querySelectorAll('.page-section');
    const navAnchors = document.querySelectorAll('.nav-links a');

    window.showPage = function (pageId) {
        // Hide all pages
        pages.forEach(page => {
            page.style.display = 'none';
            page.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.style.display = 'block';
            // Slight delay to allow display block to render before opacity transition
            setTimeout(() => targetPage.classList.add('active'), 10);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Intercept Nav clicks to show pages
    navAnchors.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetHref = this.getAttribute('href');

            // If it's a contact link, we just want to scroll to the footer
            if (targetHref === '#contact') {
                // allow default anchor scrolling
                return;
            }

            e.preventDefault();

            // Map hrefs to page IDs
            const routeMap = {
                '#home': 'page-home',
                '#products': 'page-products',
                '#register': 'page-register',
                '#dashboard': 'page-dashboard',
                '#admin': 'page-admin'
            };

            const pageId = routeMap[targetHref];
            if (pageId) {
                showPage(pageId);
            }
        });
    });

    // Intersection Observer for Scroll Animations (Fade-up effect)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it has animated in
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });
});
