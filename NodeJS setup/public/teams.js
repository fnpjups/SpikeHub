// Teams Page Enhancements
document.addEventListener('DOMContentLoaded', () => {
    enhanceTeamCards();
    // enhanceVideoSections(); // Removed video animations
    addScrollAnimations();
    addRegionTitleAnimations();
    addScrollToTopButton();
});

// Enhance team cards with hover effects
function enhanceTeamCards() {
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, index) => {
        // Staggered animation
        card.style.animationDelay = `${index * 0.05}s`;
        card.classList.add('team-card-animated');
        
        // Enhanced hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
            this.style.boxShadow = '0 10px 25px rgba(255, 82, 82, 0.3)';
            
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.2) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
            
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1) rotate(0deg)';
            }
        });
        
    });
}

// Video sections - no animations, just static
// function enhanceVideoSections() {
//     // Removed video animations as requested
// }

// Add scroll-triggered animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const sections = document.querySelectorAll('.teams-section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Animate region titles
function addRegionTitleAnimations() {
    const regionTitles = document.querySelectorAll('.region-title');
    regionTitles.forEach((title, index) => {
        title.style.animationDelay = `${index * 0.2}s`;
        title.classList.add('region-title-animated');
        
        const img = title.querySelector('img');
        if (img) {
            img.addEventListener('mouseenter', function() {
                this.style.transform = 'rotate(360deg) scale(1.2)';
            });
            
            img.addEventListener('mouseleave', function() {
                this.style.transform = 'rotate(0deg) scale(1)';
            });
        }
    });
}

// Add scroll to top button
function addScrollToTopButton() {
    // Create the button
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scrollToTop';
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    // Scroll to top on click
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
