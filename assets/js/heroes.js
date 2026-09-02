2q/**
 * JavaScript animations and particle effects for redesigned Premium Hero sections.
 * Yoga Studio & Wellness Center
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Particle creation for PAGE 3 — CLASSES (Cinematic Full-Width Hero)
    const cinematicHero = document.querySelector('.classes-hero-cinematic');
    if (cinematicHero) {
        createCinematicParticles(cinematicHero);
    }

    // 2. Leaf drift animation for PAGE 5 — CONTACT / BOOKING Hero
    const contactHeroRight = document.querySelector('.contact-hero-conversion__right');
    if (contactHeroRight) {
        createLeafParticles(contactHeroRight);
    }
});

/**
 * Creates drifting background particles for the Cinematic Hero
 */
function createCinematicParticles(container) {
    const particleCount = 15;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'classes-hero-cinematic__particle';
        
        // Random dimensions and placements
        const size = Math.random() * 8 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 80 + 10}%`;
        
        // Staggered durations & delays
        const duration = Math.random() * 12 + 8;
        const delay = Math.random() * 5;
        particle.style.animation = `floatParticles ${duration}s linear ${delay}s infinite`;
        
        container.appendChild(particle);
    }
}

/**
 * Creates falling leaf-like particles for the Contact Split Hero
 */
function createLeafParticles(container) {
    const leafCount = 8;
    // Simple leaf shape (SVG path)
    const leafSVG = `
        <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
            <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.58,20.19C7.12,20.3 7.68,20.36 8.25,20.36C14.88,20.36 21,14.88 21,8H17M16,2A14.9,14.9 0 0,0 8.25,4.36C5.9,6.17 3.82,10 3.82,10H7.82C7.82,10 12.18,5.9 16,2Z"/>
        </svg>
    `;

    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'contact-leaf-particle';
        leaf.innerHTML = leafSVG;
        
        // Setup style
        const size = Math.random() * 20 + 12;
        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;
        leaf.style.left = `${Math.random() * 80 + 10}%`;
        leaf.style.top = `${Math.random() * -20}%`;
        
        // Timing
        const duration = Math.random() * 8 + 6;
        const delay = Math.random() * 6;
        leaf.style.animation = `leafDrift ${duration}s linear ${delay}s infinite`;
        
        container.appendChild(leaf);
    }
}
