// Home Page Enhancements
document.addEventListener('DOMContentLoaded', () => {
    enhanceWelcomeSection();
    enhanceTeamCards();
    enhanceButtons();
    // addParallaxEffect(); // Removed to prevent overlap issues
});

// Enhance welcome section with typing effect
function enhanceWelcomeSection() {
    const welcomeText = document.querySelector('#welcome h1');
    if (welcomeText) {
        welcomeText.style.animation = 'slideInDown 1s ease-out';
    }
    
    const welcomeP = document.querySelector('#welcome p');
    if (welcomeP) {
        welcomeP.style.animation = 'fadeInUp 1s ease-out 0.3s both';
    }
}

// Enhance team cards with staggered animations
function enhanceTeamCards() {
    const teamCards = document.querySelectorAll('.teamcard');
    teamCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('teamcard-animated');
        
        // Add hover sound effect (visual feedback)
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Enhance buttons with ripple effect
function enhanceButtons() {
    const buttons = document.querySelectorAll('.btn-link');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Add subtle parallax effect to background (removed to prevent overlap)
// function addParallaxEffect() {
//     const header = document.querySelector('.head');
//     if (header) {
//         window.addEventListener('scroll', () => {
//             const scrolled = window.pageYOffset;
//             if (header) {
//                 header.style.transform = `translateY(${scrolled * 0.5}px)`;
//             }
//         });
//     }
// }
