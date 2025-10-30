// ============================================
// NAVIGATION SCROLL EFFECT
// ============================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION LINKS
// ============================================
document.querySelectorAll('.nav-link').forEach(link => {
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

// ============================================
// HERO BUTTON SCROLL TO CONCEPTS
// ============================================
const heroButton = document.querySelector('.hero-button');
heroButton.addEventListener('click', () => {
    document.getElementById('concepts').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// ============================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

// Observer pour les concepts
const conceptObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            conceptObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.concept-item').forEach(item => {
    conceptObserver.observe(item);
});

// Observer pour les cartes de création
const creationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            creationObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.creation-card').forEach(card => {
    creationObserver.observe(card);
});

// ============================================
// TYPING ANIMATION FOR PHILOSOPHY SECTION
// ============================================
const philosophyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const text = element.textContent;
            element.textContent = '';
            element.classList.add('typing');
            
            let charIndex = 0;
            const typingSpeed = 50; // ms par caractère
            
            const typeChar = () => {
                if (charIndex < text.length) {
                    element.textContent += text.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, typingSpeed);
                } else {
                    // Supprimer le curseur clignotant après la fin
                    setTimeout(() => {
                        element.classList.remove('typing');
                    }, 1000);
                }
            };
            
            // Démarrer l'animation après un petit délai
            setTimeout(typeChar, 300);
            
            philosophyObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const philosophyText = document.getElementById('philosophyText');
if (philosophyText) {
    philosophyObserver.observe(philosophyText);
}

// ============================================
// FORM SUBMISSION HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Animation de succès
    const button = contactForm.querySelector('.form-button');
    const originalText = button.textContent;
    
    button.textContent = 'Message Sent ✓';
    button.style.background = 'var(--accent-cyan)';
    button.style.color = 'var(--bg-black)';
    
    // Réinitialiser le formulaire après 2 secondes
    setTimeout(() => {
        contactForm.reset();
        button.textContent = originalText;
        button.style.background = 'transparent';
        button.style.color = 'var(--accent-cyan)';
    }, 2000);
});

// ============================================
// MOUSE MOVEMENT PARALLAX EFFECT (SUBTLE)
// ============================================
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth - 0.5;
    mouseY = e.clientY / window.innerHeight - 0.5;
});

// Appliquer l'effet parallaxe subtil au hero
const heroContent = document.querySelector('.hero-content');
function updateParallax() {
    if (heroContent && window.scrollY < window.innerHeight) {
        const moveX = mouseX * 20;
        const moveY = mouseY * 20;
        heroContent.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }
    requestAnimationFrame(updateParallax);
}
updateParallax();

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// CONSOLE SIGNATURE
// ============================================
console.log('%c✨ LUNÉON Design Portfolio ✨', 'font-size: 20px; font-weight: bold; color: #00FFFF; text-shadow: 0 0 10px #00FFFF;');
console.log('%cCrafted in silence. Designed with passion.', 'font-size: 14px; color: #C0C0C0; font-style: italic;');
console.log('%c© 2025 Lunéon Design', 'font-size: 12px; color: #C0C0C0;');
