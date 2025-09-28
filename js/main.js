// Function to handle game navigation with animation
function playGame(gameName) {
    // Add a small animation effect before navigating
    const button = event.target.tagName === 'SPAN' || event.target.tagName === 'I' 
        ? event.target.parentElement 
        : event.target;
    
    button.innerHTML = '<span>Launching...</span>';
    button.style.opacity = '0.7';
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        switch(gameName) {
            case 'tic-tac-toe':
                // Navigate to the actual Tic Tac Toe game
                window.location.href = 'games/tic-tac-toe/index.html';
                break;
            case 'rock-paper-scissors':
                // Navigate to the Rock Paper Scissors game
                window.location.href = 'games/rock-paper-scissors/index.html';
                break;
            case 'reaction-game':
                // Navigate to the Reaction Game
                window.location.href = 'games/reaction-game/index.html';
                break;
            default:
                alert('Game not found!');
        }
    }, 500);
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 10 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const animationDuration = Math.random() * 10 + 5;
        const animationDelay = Math.random() * 5;
        const opacity = Math.random() * 0.5 + 0.1;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.opacity = opacity;
        particle.style.animationDuration = `${animationDuration}s`;
        particle.style.animationDelay = `${animationDelay}s`;
        
        // Random shape
        const shapes = ['circle', 'square', 'triangle'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        if (shape === 'circle') {
            particle.style.borderRadius = '50%';
        } else if (shape === 'square') {
            // Square is default
        } else if (shape === 'triangle') {
            particle.style.width = '0';
            particle.style.height = '0';
            particle.style.borderLeft = `${size/2}px solid transparent`;
            particle.style.borderRight = `${size/2}px solid transparent`;
            particle.style.borderBottom = `${size}px solid currentColor`;
            particle.style.backgroundColor = 'transparent';
        }
        
        // Random color
        const colors = ['#8A2BE2', '#FF6B6B', '#4D9DE0', '#FFA07A', '#20BF6B'];
        particle.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

// Add CSS for particles dynamically
function addParticleStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .particle {
            position: absolute;
            pointer-events: none;
            animation: floatParticle linear infinite;
        }
        
        @keyframes floatParticle {
            0% {
                transform: translateY(100vh) rotate(0deg);
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// Add parallax effect to background shapes
function addParallaxEffect() {
    document.addEventListener('mousemove', (e) => {
        const shapes = document.querySelectorAll('.floating-shape');
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.5;
            shape.style.transform = `translate(${xAxis * speed}px, ${yAxis * speed}px)`;
        });
    });
}

// Add hover effects to game cards
function addCardHoverEffects() {
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.game-icon');
            if (icon) {
                icon.style.animation = 'none';
                setTimeout(() => {
                    icon.style.animation = 'bounce 0.5s';
                }, 10);
            }
        });
    });
}

// Add scroll animations
function addScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
}

// Add confetti effect on button hover
function addConfettiEffect() {
    const buttons = document.querySelectorAll('.play-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            createConfetti(this);
        });
    });
}

// Create confetti effect
function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random properties
            const size = Math.random() * 8 + 4;
            const color = `hsl(${Math.random() * 360}, 100%, 60%)`;
            const angle = Math.random() * 360;
            const distance = Math.random() * 50 + 50;
            
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.position = 'fixed';
            confetti.style.left = `${centerX}px`;
            confetti.style.top = `${centerY}px`;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            const animation = confetti.animate([
                { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(${angle * 3}deg)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
            });
            
            animation.onfinish = () => {
                confetti.remove();
            };
        }, i * 20);
    }
}

// Add CSS for confetti dynamically
function addConfettiStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .confetti {
            position: absolute;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);
}

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Baby Games homepage loaded successfully!');
    
    // Create particles
    addParticleStyles();
    createParticles();
    
    // Add parallax effect
    addParallaxEffect();
    
    // Add card hover effects
    addCardHoverEffects();
    
    // Add scroll animations
    addScrollAnimations();
    
    // Add confetti effect
    addConfettiStyles();
    addConfettiEffect();
    
    // Add click handlers for cards
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Only trigger if the card itself is clicked, not the button
            if (!e.target.closest('.play-button')) {
                const gameId = this.id;
                playGame(gameId);
            }
        });
    });
});