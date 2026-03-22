// Events Page Enhancements
document.addEventListener('DOMContentLoaded', () => {
    addStaggeredAnimations();
    addLiveIndicators();
    addTeamHoverEffects();
    simulateLiveUpdates();
});

// Add staggered animation delays to event cards
function addStaggeredAnimations() {
    const eventCards = document.querySelectorAll('.event-card.reveal');
    eventCards.forEach((card, index) => {
        card.style.setProperty('--stagger-delay', index);
    });
}

// Add live indicators to upcoming matches
function addLiveIndicators() {
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach((card, index) => {
        // Check if badge already exists
        let badge = card.querySelector('.live-badge');
        
        if (!badge) {
            // Create badge if it doesn't exist
            badge = document.createElement('div');
            badge.className = 'live-badge';
            card.appendChild(badge);
        }
        
        // Mark first 2 cards as "LIVE" for demo purposes
        if (index < 2) {
            badge.textContent = 'LIVE';
            badge.classList.add('live');
        } else {
            badge.textContent = 'UPCOMING';
            badge.classList.remove('live');
        }
    });
}

// Enhanced team hover effects
function addTeamHoverEffects() {
    const teams = document.querySelectorAll('.team');
    teams.forEach(team => {
        team.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        team.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Simulate live updates (countdown, status changes)
function simulateLiveUpdates() {
    const eventTimes = document.querySelectorAll('.event-time p');
    
    eventTimes.forEach(timeElement => {
        const originalTime = timeElement.textContent;
        
        // Add a subtle pulsing effect to time
        setInterval(() => {
            timeElement.style.opacity = '0.8';
            setTimeout(() => {
                timeElement.style.opacity = '1';
            }, 200);
        }, 3000);
    });
    
    // Update VS text with subtle animation
    const vsElements = document.querySelectorAll('.vs');
    vsElements.forEach(vs => {
        if (!vs.classList.contains('pulse')) {
            vs.classList.add('pulse');
        }
    });
}

// Add click interaction to event cards
document.addEventListener('DOMContentLoaded', () => {
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function() {
            // Add a ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 82, 82, 0.3)';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(20);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
