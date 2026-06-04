/* =============================================
   PREMIUM CINEMATIC PORTFOLIO WEBSITE
   JavaScript - Interactive Features & Animations
   ============================================= */

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollAnimations();
    initializeParallax();
    initializeContactForm();
    initializeIntersectionObserver();
});

/* =============================================
   NAVIGATION MENU
   ============================================= */

function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    window.addEventListener('click', function(event) {
        if (navMenu && navMenu.style.display === 'flex' && 
            !event.target.closest('.nav-container')) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (navMenu.style.display === 'flex') {
        closeMobileMenu();
    } else {
        navMenu.style.display = 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '60px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.flexDirection = 'column';
        navMenu.style.background = 'rgba(10, 10, 10, 0.98)';
        navMenu.style.gap = '0';
        navMenu.style.zIndex = '999';
        navMenu.style.borderBottom = '1px solid var(--glassmorphism-border)';
        
        navMenu.querySelectorAll('li').forEach(item => {
            item.style.padding = '1rem 2rem';
            item.style.borderBottom = '1px solid var(--glassmorphism-border)';
        });

        hamburger.classList.add('active');
    }
}

function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    navMenu.style.display = '';
    hamburger.classList.remove('active');
}

/* =============================================
   SMOOTH SCROLL BEHAVIOR
   ============================================= */

function initializeScrollAnimations() {
    const scrollElements = document.querySelectorAll('[class*="section"]');
    
    window.addEventListener('scroll', debounce(handleScroll, 10));
}

function handleScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    }
}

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

/* =============================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   ============================================= */

function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
        '.about-text, .stat-card, .skill-card, .project-card, .timeline-item'
    );

    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.animation = 'none';
        element.dataset.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
        observer.observe(element);
    });
}

/* =============================================
   PARALLAX EFFECT
   ============================================= */

function initializeParallax() {
    const heroSection = document.querySelector('.hero');
    
    window.addEventListener('mousemove', function(e) {
        if (!heroSection) return;
        
        const floatingElements = heroSection.querySelectorAll('.floating-element');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 5;
            const x = mouseX * speed;
            const y = mouseY * speed;
            
            element.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

/* =============================================
   CONTACT FORM
   ============================================= */

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input, textarea');
    
    // Validate form
    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff4d4d';
            showNotification('Please fill in all fields', 'error');
        }
    });

    if (isValid) {
        // Email validation
        const emailInput = form.querySelector('input[type="email"]');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(emailInput.value)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        submitBtn.style.background = 'var(--accent-light)';
        submitBtn.disabled = true;

        // Reset form
        setTimeout(() => {
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            
            inputs.forEach(input => {
                input.style.borderColor = '';
            });
        }, 2000);

        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 1.5rem 2rem;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#ff4d4d' : '#2196F3'};
        color: white;
        border-radius: 0;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/* =============================================
   SCROLL REVEAL ANIMATIONS
   ============================================= */

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach((reveal, index) => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
            reveal.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
        }
    });
}

window.addEventListener('scroll', debounce(revealOnScroll, 50));

/* =============================================
   BUTTON RIPPLE EFFECT
   ============================================= */

document.querySelectorAll('.cta-btn').forEach(button => {
    button.addEventListener('click', createRipple);
});

function createRipple(e) {
    const button = e.currentTarget;
    
    if (button.querySelector('.ripple')) {
        button.querySelector('.ripple').remove();
    }

    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        top: ${y}px;
        left: ${x}px;
        pointer-events: none;
        animation: ripple 0.6s ease-out;
    `;

    ripple.classList.add('ripple');
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
}

/* =============================================
   HOVER EFFECTS FOR CARDS
   ============================================= */

function initializeCardHoverEffects() {
    const cards = document.querySelectorAll('.stat-card, .skill-card, .project-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Initialize card hover effects after page load
setTimeout(initializeCardHoverEffects, 500);

/* =============================================
   SKILL CARD VIDEO PREVIEW
   ============================================= */

function initializeSkillVideoPreview() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        // Make entire card clickable
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const videoUrl = this.getAttribute('data-video');
            if (videoUrl) {
                showSkillVideoModal(this, videoUrl);
            }
        });
    });
}

function showSkillVideoModal(card, videoUrl) {
    const skillTitle = card.querySelector('h3').textContent;
    const projectCount = card.querySelector('.project-count').textContent;
    
    // Create modal backdrop
    const modal = document.createElement('div');
    modal.className = 'video-modal-backdrop';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
        backdrop-filter: blur(5px);
    `;
    
    // Create video container
    const videoContainer = document.createElement('div');
    videoContainer.className = 'video-modal-container';
    videoContainer.style.cssText = `
        position: relative;
        width: 90%;
        max-width: 1000px;
        border: 2px solid #d4af37;
        border-radius: 0;
        overflow: hidden;
        background: #0a0a0a;
        box-shadow: 0 0 60px rgba(212, 175, 55, 0.5), 
                    inset 0 0 100px rgba(0, 0, 0, 0.5);
        animation: slideUp 0.3s ease;
    `;
    
    // Create video element
    const videoPlayer = document.createElement('video');
    videoPlayer.style.cssText = `
        width: 100%;
        height: auto;
        display: block;
        background: #000;
    `;
    videoPlayer.setAttribute('controls', 'true');
    videoPlayer.setAttribute('autoplay', 'true');
    videoPlayer.setAttribute('preload', 'metadata');
    
    const source = document.createElement('source');
    source.src = videoUrl;
    source.type = 'video/mp4';
    videoPlayer.appendChild(source);
    
    // Fallback for non-HTML5 video
    const fallback = document.createElement('p');
    fallback.textContent = 'Your browser does not support HTML5 video playback.';
    fallback.style.cssText = `
        color: #d1d1d1;
        padding: 2rem;
        text-align: center;
    `;
    videoPlayer.appendChild(fallback);
    
    videoContainer.appendChild(videoPlayer);
    
    // Create info section
    const infoSection = document.createElement('div');
    infoSection.style.cssText = `
        padding: 1.5rem;
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(255, 183, 0, 0.05));
        border-top: 1px solid rgba(212, 175, 55, 0.2);
    `;
    
    const titleElement = document.createElement('h2');
    titleElement.textContent = skillTitle;
    titleElement.style.cssText = `
        color: #d4af37;
        font-size: 1.5rem;
        font-weight: 700;
        margin: 0 0 0.5rem 0;
    `;
    
    const countElement = document.createElement('p');
    countElement.textContent = projectCount;
    countElement.style.cssText = `
        color: #d1d1d1;
        font-size: 0.95rem;
        margin: 0;
        font-weight: 500;
    `;
    
    infoSection.appendChild(titleElement);
    infoSection.appendChild(countElement);
    videoContainer.appendChild(infoSection);
    
    // Create close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.setAttribute('aria-label', 'Close video');
    closeBtn.style.cssText = `
        position: absolute;
        top: 15px;
        right: 15px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #d4af37;
        color: #0a0a0a;
        border: 2px solid #0a0a0a;
        font-size: 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        font-weight: bold;
    `;
    
    closeBtn.addEventListener('mouseover', function() {
        this.style.background = '#ffb700';
        this.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.8)';
        this.style.transform = 'scale(1.1)';
    });
    
    closeBtn.addEventListener('mouseout', function() {
        this.style.background = '#d4af37';
        this.style.boxShadow = '';
        this.style.transform = 'scale(1)';
    });
    
    videoContainer.appendChild(closeBtn);
    modal.appendChild(videoContainer);
    
    // Close modal functionality
    function closeModal() {
        videoPlayer.pause();
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    
    // Close on backdrop click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key
    const escapeHandler = function(event) {
        if (event.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
    
    document.body.appendChild(modal);
}

// Initialize skill video preview
setTimeout(initializeSkillVideoPreview, 500);

/* =============================================
   DYNAMIC NAVIGATION HIGHLIGHTING
   ============================================= */

function initializeActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', debounce(function() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').slice(1);
            
            if (href === currentSection) {
                link.style.color = 'var(--primary-color)';
            } else {
                link.style.color = 'var(--text-secondary)';
            }
        });
    }, 100));
}

initializeActiveNavLink();

/* =============================================
   SCROLL PROGRESS INDICATOR
   ============================================= */

function initializeScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 60px;
        left: 0;
        height: 2px;
        background: linear-gradient(90deg, #d4af37, #ffb700);
        width: 0%;
        z-index: 999;
        box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

initializeScrollProgress();

/* =============================================
   TYPEWRITER EFFECT (Optional)
   ============================================= */

function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

/* =============================================
   LAZY LOADING ANIMATION
   ============================================= */

function initializeLazyLoadingAnimations() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    });

    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transform = 'translateY(20px)';
        img.style.transition = 'all 0.6s ease';
        imageObserver.observe(img);
    });
}

initializeLazyLoadingAnimations();

/* =============================================
   KEYBOARD SHORTCUT - ESC to close mobile menu
   ============================================= */

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeMobileMenu();
    }
});

/* =============================================
   CUSTOM ANIMATIONS IN KEYFRAMES
   ============================================= */

const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes shimmer {
        0% {
            background-position: -1000px 0;
        }
        100% {
            background-position: 1000px 0;
        }
    }

    @keyframes glow-pulse {
        0%, 100% {
            box-shadow: 0 0 5px rgba(212, 175, 55, 0.5);
        }
        50% {
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.8);
        }
    }

    /* Hamburger animation */
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(8px, 8px);
    }

    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }

    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -7px);
    }
`;

document.head.appendChild(style);

/* =============================================
   PERFORMANCE OPTIMIZATION
   ============================================= */

// Reduce animation performance impact on lower-end devices
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    
    const style = document.createElement('style');
    style.textContent = `
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}

/* =============================================
   ADDITIONAL UTILITY FUNCTIONS
   ============================================= */

// Get current scroll percentage
function getScrollPercentage() {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    return (window.scrollY / windowHeight) * 100;
}

// Check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// Smooth scroll to element
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Export functions for global use
window.smoothScrollTo = smoothScrollTo;
window.getScrollPercentage = getScrollPercentage;
window.isElementInViewport = isElementInViewport;
