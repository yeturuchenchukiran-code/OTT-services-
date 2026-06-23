// ================================
// HERO SLIDER FUNCTIONALITY
// ================================

const heroSlider = document.getElementById('heroSlider');
const heroSlides = document.querySelectorAll('.hero-slide');
const heroPrevBtn = document.getElementById('heroPrev');
const heroNextBtn = document.getElementById('heroNext');
const heroIndicators = document.getElementById('heroIndicators');

let currentHeroSlide = 0;
let heroAutoPlayInterval;

// Create indicators
function createHeroIndicators() {
    heroSlides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `hero-indicator ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => goToHeroSlide(index));
        heroIndicators.appendChild(dot);
    });
}

// Show hero slide
function showHeroSlide(index) {
    heroSlides.forEach(slide => slide.classList.remove('active'));
    document.querySelectorAll('.hero-indicator').forEach(dot => dot.classList.remove('active'));
    
    heroSlides[index].classList.add('active');
    document.querySelectorAll('.hero-indicator')[index].classList.add('active');
    currentHeroSlide = index;
}

// Go to specific slide
function goToHeroSlide(index) {
    showHeroSlide(index);
    resetHeroAutoPlay();
}

// Next slide
function nextHeroSlide() {
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    showHeroSlide(currentHeroSlide);
    resetHeroAutoPlay();
}

// Previous slide
function prevHeroSlide() {
    currentHeroSlide = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length;
    showHeroSlide(currentHeroSlide);
    resetHeroAutoPlay();
}

// Auto play slider
function startHeroAutoPlay() {
    heroAutoPlayInterval = setInterval(() => {
        nextHeroSlide();
    }, 5000); // Change slide every 5 seconds
}

// Reset auto play
function resetHeroAutoPlay() {
    clearInterval(heroAutoPlayInterval);
    startHeroAutoPlay();
}

// Event listeners for hero slider
heroPrevBtn?.addEventListener('click', prevHeroSlide);
heroNextBtn?.addEventListener('click', nextHeroSlide);

// Initialize hero slider
createHeroIndicators();
showHeroSlide(0);
startHeroAutoPlay();

// Pause autoplay on hover
heroSlider?.addEventListener('mouseenter', () => clearInterval(heroAutoPlayInterval));
heroSlider?.addEventListener('mouseleave', startHeroAutoPlay);

// ================================
// BOLLYWOOD GRID SLIDER
// ================================

const bollywoodGrid = document.getElementById('bollywoodGrid');
const bollywoodPrevBtn = document.getElementById('bollywoodPrev');
const bollywoodNextBtn = document.getElementById('bollywoodNext');
const bollywoodCards = document.querySelectorAll('.bollywood-card');

let bollywoodScroll = 0;
const scrollAmount = 350; // pixels to scroll per click

function scrollBollywood(direction) {
    const container = bollywoodGrid;
    
    if (direction === 'next') {
        bollywoodScroll += scrollAmount;
        if (bollywoodScroll > container.scrollWidth - container.clientWidth) {
            bollywoodScroll = 0; // Loop back to start
        }
    } else {
        bollywoodScroll -= scrollAmount;
        if (bollywoodScroll < 0) {
            bollywoodScroll = container.scrollWidth - container.clientWidth;
        }
    }
    
    container.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
    container.style.transform = `translateX(-${bollywoodScroll}px)`;
}

bollywoodPrevBtn?.addEventListener('click', () => scrollBollywood('prev'));
bollywoodNextBtn?.addEventListener('click', () => scrollBollywood('next'));

// Touch/Swipe support for bollywood slider
let touchStartX = 0;
let touchEndX = 0;

bollywoodGrid?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

bollywoodGrid?.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchStartX - touchEndX > 50) {
        scrollBollywood('next');
    } else if (touchEndX - touchStartX > 50) {
        scrollBollywood('prev');
    }
}

// ================================
// IMAGE LOADING OPTIMIZATION
// ================================

document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading class for animation
        img.classList.add('img-loading');
        
        // Remove loading class when image loads
        img.addEventListener('load', () => {
            img.classList.remove('img-loading');
            img.classList.add('img-loaded');
        });
        
        // Handle image errors with fallback
        img.addEventListener('error', () => {
            img.classList.add('img-error');
            
            // If image has no onerror attribute, set a generic fallback
            if (!img.hasAttribute('onerror')) {
                if (img.src.includes('tmdb')) {
                    // Fallback for TMDB images
                    img.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&q=80';
                } else if (img.src.includes('logo')) {
                    // Fallback for logo
                    img.style.backgroundColor = '#e50914';
                }
            }
        });
    });
});

// Preload critical images
function preloadImage(src) {
    const img = new Image();
    img.src = src;
    return new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
    });
}

// Preload important images
preloadImage('logo.webp').catch(() => {
    console.log('Logo preload failed, using fallback');
});

// Loader Functionality
function showLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.classList.remove('hidden');
    }
}

function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.classList.add('hidden');
    }
}

// Hide loader after 2 seconds on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        hideLoader();
    }, 2000);
});

// Also auto-hide loader after 2 seconds from initial load
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        hideLoader();
    }, 2000);
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = entry.target.getAttribute('data-animation') || 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-animate
document.querySelectorAll('[data-animate]').forEach(element => {
    observer.observe(element);
});

// Mobile Navigation Overlay Toggle
const hamburgerMenu = document.getElementById('hamburger-menu');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const closeMenuBtn = document.getElementById('close-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

// Monitor image loading status
let imagesLoaded = 0;
let totalImages = document.querySelectorAll('img').length;

window.addEventListener('load', () => {
    imagesLoaded = totalImages;
    console.log(`All ${totalImages} images loaded successfully`);
});

// Open mobile menu
if (hamburgerMenu) {
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
    });
}

// Close mobile menu
if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', () => {
        hamburgerMenu.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
    });
}

// Close menu when clicking on a link
mobileNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        // Only prevent default if it's an anchor link
        if (href === '#' || href.startsWith('#')) {
            e.preventDefault();
        }
        hamburgerMenu.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        mobileNavLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Close menu when clicking outside
mobileNavOverlay.addEventListener('click', (e) => {
    if (e.target === mobileNavOverlay) {
        hamburgerMenu.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
    }
});

// Navbar Functionality
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        // Only prevent default if it's an anchor link
        if (href === '#' || href.startsWith('#')) {
            e.preventDefault();
        }
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const section = link.getAttribute('data-section');
        if (section) {
            console.log(`Navigating to ${section} section`);
        }
    });
});

// Search Functionality
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.getElementById('navSearch');

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
            console.log(`Searching for: ${query}`);
            showNotification(`Searching for "${query}"...`);
            searchInput.value = '';
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            if (query) {
                console.log(`Searching for: ${query}`);
                showNotification(`Searching for "${query}"...`);
                searchInput.value = '';
            }
        }
    });
}

// Navbar scroll effect with enhanced animations
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Parallax effect for hero
    const hero = document.querySelector('.hero-container');
    if (hero && scrollY < window.innerHeight) {
        hero.style.backgroundPosition = `center ${scrollY * 0.5}px`;
    }
});

// Content Card Hover Effects with Enhanced Animations
const contentCards = document.querySelectorAll('.content-card');
contentCards.forEach(card => {
    const img = card.querySelector('img');
    const p = card.querySelector('p');
    
    card.addEventListener('mouseenter', () => {
        card.style.cursor = 'pointer';
        // Add shimmer effect
        if (img) {
            img.style.animation = 'none';
            setTimeout(() => {
                img.style.animation = '';
            }, 10);
        }
    });
    
    card.addEventListener('mouseleave', () => {
        // Reset any animations
    });
    
    card.addEventListener('click', () => {
        // Create ripple effect on click
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(229, 9, 20, 0.6);
            border-radius: 50%;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        card.style.position = 'relative';
        card.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
        
        // Show notification
        const title = p ? p.textContent : 'Item';
        showNotification('Playing: ' + title);
    });
});

// Add ripple animation to CSS
if (!document.querySelector('style[data-ripple]')) {
    const style = document.createElement('style');
    style.setAttribute('data-ripple', 'true');
    style.textContent = `
        @keyframes ripple {
            to {
                width: 200px;
                height: 200px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #e50914 0%, #ff6b6b 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(229, 9, 20, 0.4);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add slide out animation
if (!document.querySelector('style[data-slideout]')) {
    const style = document.createElement('style');
    style.setAttribute('data-slideout', 'true');
    style.textContent = `
        @keyframes slideOutRight {
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);
}

// FAQ Functionality
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('span');
        
        if (answer.classList.contains('open')) {
            answer.classList.remove('open');
            icon.textContent = '+';
        } else {
            // Close all others
            document.querySelectorAll('.faq-answer').forEach(ans => ans.classList.remove('open'));
            document.querySelectorAll('.faq-question span').forEach(i => i.textContent = '+');
            
            // Open clicked
            answer.classList.add('open');
            icon.textContent = 'x';
        }
    });
});

// ================================
// FOOTER LOGO REDIRECT TO HOMEPAGE
// ================================
const footerLogo = document.querySelector('.footer-logo');
if (footerLogo) {
    footerLogo.style.cursor = 'pointer';
    footerLogo.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}
