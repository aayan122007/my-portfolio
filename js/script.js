// ==================== 
// Water Drop Touch Animation - Enhanced
// ====================

function createWaterDrop(x, y) {
    const drop = document.createElement('div');
    drop.classList.add('water-drop');
    
    // Randomly make some drops bigger (splash effect)
    const isBig = Math.random() > 0.75;
    if (isBig) {
        drop.classList.add('big');
    }
    
    drop.style.left = x + 'px';
    drop.style.top = y + 'px';
    drop.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(drop);
    
    // Create splash particles
    if (isBig) {
        createSplashParticles(x, y);
    }
    
    // Remove the drop element after animation completes
    const duration = isBig ? 1400 : 1000;
    setTimeout(() => {
        drop.remove();
    }, duration);
}

function createSplashParticles(x, y) {
    const particleCount = 4 + Math.floor(Math.random() * 3);
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const velocity = 4 + Math.random() * 4;
        const distance = 80 + Math.random() * 60;
        
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        const size = 5 + Math.random() * 8;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 900);
    }
}

// Handle mouse clicks with throttling
let lastWaterDropTime = 0;
document.addEventListener('click', (e) => {
    const now = Date.now();
    if (now - lastWaterDropTime > 50) {
        createWaterDrop(e.clientX, e.clientY);
        lastWaterDropTime = now;
    }
});

// Handle touch events
document.addEventListener('touchstart', (e) => {
    const now = Date.now();
    if (now - lastWaterDropTime > 50) {
        for (let touch of e.touches) {
            createWaterDrop(touch.clientX, touch.clientY);
        }
        lastWaterDropTime = now;
    }
}, { passive: true });

// ==================== 
// Navigation Smooth Scroll
// ====================

const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.querySelector('.nav-menu');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== 
// Intersection Observer for Animations
// ====================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and content elements
document.querySelectorAll('.project-item, .stat-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== 
// Form Submission
// ====================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// ==================== 
// Page Load Animation
// ====================

window.addEventListener('load', () => {
    // Animate hero elements on page load
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');

    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 100);
    }

    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroSubtitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 200);
    }
});

console.log('✨ Welcome to the Japanese-themed Portfolio');

// ==================== 
// Cursor Tracking Animation
// ====================

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Calculate the center of the viewport
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Calculate distance from center
    const distX = (mouseX - centerX) / centerX;
    const distY = (mouseY - centerY) / centerY;
    
    // Apply subtle rotation and tilt to the page
    const rotationX = distY * 2;
    const rotationY = -distX * 2;
    
    // Apply transform to body with 3D perspective
    document.body.style.transform = `perspective(1000px) rotateX(${rotationX}deg) rotateY(${rotationY}deg) scale(0.995)`;
});

// Reset animation when mouse leaves the window
document.addEventListener('mouseleave', () => {
    document.body.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    document.body.style.transition = 'transform 0.6s ease-out';
});

document.addEventListener('mouseenter', () => {
    document.body.style.transition = 'none';
});

// ==================== 
// Navigation Smooth Scroll
// ====================

const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.querySelector('.nav-menu');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== 
// Intersection Observer for Animations
// ====================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and content elements
document.querySelectorAll('.project-item, .stat-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== 
// Form Submission
// ====================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// ==================== 
// Page Load Animation
// ====================

window.addEventListener('load', () => {
    // Animate hero elements on page load
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');

    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 100);
    }

    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroSubtitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 200);
    }
});

console.log('✨ Welcome to the Japanese-themed Portfolio');
