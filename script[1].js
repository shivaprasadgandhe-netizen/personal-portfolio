// ============================================
// PORTFOLIO NAVIGATION & INTERACTIVITY
// ============================================

class Portfolio {
    constructor() {
        this.currentPage = 'home';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.showPage('home');
    }

    setupEventListeners() {
        // Navigation links
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.navigateTo(page);
            });
        });

        // Hamburger menu
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger) {
            hamburger.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                hamburger.classList.toggle('active');
            });
        }

        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu) {
                    navMenu.classList.remove('active');
                    if (hamburger) hamburger.classList.remove('active');
                }
            });
        });
    }

    navigateTo(page) {
        if (page === this.currentPage) return;
        
        // Hide current page
        this.showPage(page);
        
        // Update navigation
        this.updateActiveNav(page);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        this.currentPage = page;
    }

    showPage(page) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });

        // Show selected page
        const pageElement = document.getElementById(`${page}-page`);
        if (pageElement) {
            pageElement.classList.add('active');
        }
    }

    updateActiveNav(page) {
        document.querySelectorAll('.nav-link').forEach(link => {
            const linkPage = link.getAttribute('data-page');
            if (linkPage === page) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (!this.validateForm(formData)) {
            alert('Please fill in all fields correctly');
            return;
        }

        // Show success message
        this.showFormSuccess();
        
        // Reset form
        e.target.reset();
    }

    validateForm(data) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return data.name && 
               data.email && 
               emailRegex.test(data.email) && 
               data.subject && 
               data.message;
    }

    showFormSuccess() {
        const form = document.getElementById('contactForm');
        const successDiv = document.getElementById('formSuccess');
        
        if (form && successDiv) {
            form.style.display = 'none';
            successDiv.style.display = 'flex';
            
            // Reset after 3 seconds
            setTimeout(() => {
                form.style.display = 'block';
                successDiv.style.display = 'none';
            }, 3000);
        }
    }
}

// ============================================
// PAGE SCROLL ANIMATIONS
// ============================================

class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        this.init();
    }

    init() {
        // Observe elements for scroll animations
        const elementsToObserve = document.querySelectorAll(
            '.project-card, .skill-item, .stat-card, .timeline-item, .info-card'
        );

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);

        elementsToObserve.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 500ms ease, transform 500ms ease';
            observer.observe(el);
        });
    }
}

// ============================================
// SMOOTH SCROLLING & ACCESSIBILITY
// ============================================

class Accessibility {
    constructor() {
        this.init();
    }

    init() {
        // Skip to main content link
        this.addSkipLink();
        
        // Keyboard navigation
        this.setupKeyboardNav();
        
        // Focus management
        this.setupFocusManagement();
    }

    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 0;
            background: var(--accent-violet);
            color: white;
            padding: 8px 16px;
            text-decoration: none;
            z-index: 100;
        `;
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '0';
        });
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    setupKeyboardNav() {
        document.addEventListener('keydown', (e) => {
            // Close mobile menu on Escape
            if (e.key === 'Escape') {
                const navMenu = document.querySelector('.nav-menu');
                const hamburger = document.querySelector('.hamburger');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    }

    setupFocusManagement() {
        // Ensure visible focus indicators
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.style.outlineWidth = '2px';
            }
        });
        
        document.addEventListener('mousedown', () => {
            document.body.style.outlineWidth = '0px';
        });
    }
}

// ============================================
// THEME & PREFERENCES
// ============================================

class ThemeManager {
    constructor() {
        this.init();
    }

    init() {
        // Check system preference
        this.applySystemTheme();
        
        // Listen for theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addListener(() => {
            this.applySystemTheme();
        });
    }

    applySystemTheme() {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    }
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.lazyLoadImages();
        this.optimizeAnimations();
    }

    lazyLoadImages() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    optimizeAnimations() {
        // Reduce animations if user prefers reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--transition-fast', '0ms');
            document.documentElement.style.setProperty('--transition-base', '0ms');
            document.documentElement.style.setProperty('--transition-slow', '0ms');
        }
    }
}

// ============================================
// ANALYTICS & TRACKING (Optional)
// ============================================

class Analytics {
    constructor() {
        this.init();
    }

    init() {
        this.trackPageViews();
        this.trackInteractions();
    }

    trackPageViews() {
        const originalShowPage = Portfolio.prototype.showPage;
        Portfolio.prototype.showPage = function(page) {
            originalShowPage.call(this, page);
            this.logEvent('page_view', { page });
        };
    }

    trackInteractions() {
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-page], a, button');
            if (target) {
                this.logEvent('interaction', {
                    element: target.tagName,
                    page: target.getAttribute('data-page') || target.href
                });
            }
        });
    }

    logEvent(eventName, data) {
        console.log(`Event: ${eventName}`, data);
        // Integration point for analytics services
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll for anchor links
function smoothScroll(e) {
    const href = e.target.getAttribute('href');
    if (href && href.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        if (!timeout) {
            func(...args);
            timeout = setTimeout(() => timeout = null, wait);
        }
    };
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    const portfolio = new Portfolio();
    const scrollAnimations = new ScrollAnimations();
    const accessibility = new Accessibility();
    const themeManager = new ThemeManager();
    const performanceOptimizer = new PerformanceOptimizer();
    const analytics = new Analytics();

    // Global access for debugging
    window.portfolio = portfolio;

    // Log successful initialization
    console.log('✓ Portfolio initialized successfully');
    console.log('✓ Available modules:', {
        portfolio,
        scrollAnimations,
        accessibility,
        themeManager,
        performanceOptimizer,
        analytics
    });
});

// ============================================
// UNLOAD CLEANUP
// ============================================

window.addEventListener('beforeunload', () => {
    // Save user preferences if needed
    sessionStorage.setItem('lastPage', window.portfolio?.currentPage || 'home');
});

// Restore last page on reload
window.addEventListener('load', () => {
    const lastPage = sessionStorage.getItem('lastPage');
    if (lastPage && lastPage !== 'home') {
        window.portfolio?.navigateTo(lastPage);
    }
});
