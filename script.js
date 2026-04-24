document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Elements ---
    const introScreen = document.getElementById('intro-screen');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    const candle = document.getElementById('magic-candle');
    const flame = document.getElementById('flame');

    // --- 2. Envelope & Intro Logic ---
    envelopeWrapper.addEventListener('click', () => {
        // 1. Open envelope
        envelopeWrapper.classList.add('open');
        
        // 2. Play music (safely)
        if (bgMusic) {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicToggle.classList.add('playing');
        }

        // 3. Transition to main content after animation finishes
        setTimeout(() => {
            introScreen.style.opacity = '0';
            setTimeout(() => {
                introScreen.classList.add('hidden');
                mainContent.classList.remove('hidden');
                
                // Initialize Scroll Reveals after showing content
                initScrollReveals();
                
                // Trigger immediate reveal for elements already in view (like hero)
                setTimeout(() => window.dispatchEvent(new Event('scroll')), 100);
                
                // Start background fireflies
                startFireflies();
            }, 1500); // Wait for fade out
        }, 2000); // Wait for envelope animation
    });

    // --- 3. Music Toggle ---
    musicToggle.addEventListener('click', () => {
        if (!bgMusic) return;
        
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.classList.add('playing');
        } else {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
        }
    });

    // --- Ambient Fireflies ---
    function startFireflies() {
        const container = document.createElement('div');
        container.style.position = 'fixed';
        container.style.top = '0';
        container.style.left = '0';
        container.style.width = '100vw';
        container.style.height = '100vh';
        container.style.pointerEvents = 'none';
        container.style.zIndex = '-1';
        document.body.appendChild(container);

        for (let i = 0; i < 150; i++) {
            const firefly = document.createElement('div');
            firefly.style.position = 'absolute';
            firefly.style.width = Math.random() * 4 + 2 + 'px';
            firefly.style.height = firefly.style.width;
            
            const isWhite = Math.random() > 0.5;
            firefly.style.backgroundColor = isWhite ? '#ffffff' : '#d4a373';
            firefly.style.borderRadius = '50%';
            firefly.style.boxShadow = isWhite 
                ? '0 0 10px 2px rgba(255, 255, 255, 0.4)' 
                : '0 0 10px 2px rgba(212, 163, 115, 0.4)';
            firefly.style.opacity = Math.random() * 0.5 + 0.1;
            
            const startX = Math.random() * 100 + 'vw';
            const startY = Math.random() * 100 + 'vh';
            firefly.style.left = startX;
            firefly.style.top = startY;
            
            container.appendChild(firefly);

            // Animate
            animateFirefly(firefly);
        }
    }

    function animateFirefly(el) {
        const x = (Math.random() - 0.5) * 200;
        const y = (Math.random() - 0.5) * 200;
        const duration = Math.random() * 5000 + 5000;

        el.animate([
            { transform: 'translate(0, 0)' },
            { transform: `translate(${x}px, ${y}px)` }
        ], {
            duration: duration,
            direction: 'alternate',
            iterations: Infinity,
            easing: 'ease-in-out'
        });
    }

    // --- 4. Scroll Reveal (Intersection Observer) ---
    function initScrollReveals() {
        const reveals = document.querySelectorAll('.slide-up, .slide-left, .slide-right, .fade-in');
        
        // Add reveal base class to everything
        reveals.forEach(el => el.classList.add('reveal'));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                } else {
                    entry.target.classList.remove('active');
                }
            });
        }, { threshold: 0.15 });

        reveals.forEach(el => observer.observe(el));
    }

    // --- 5. Cake Fireworks ---
    candle.addEventListener('click', () => {
        if(flame.style.display !== 'none') {
            flame.style.display = 'none';
            fireworksExplosion();
            setTimeout(fireworksExplosion, 400);
            setTimeout(fireworksExplosion, 800);
            setTimeout(fireworksExplosion, 1200);
        }
    });

    function fireworksExplosion() {
        const colors = ['#d4a373', '#faedcd', '#ff6b6b', '#fff', '#e9ecef'];
        const numParticles = 100;
        
        const centerX = window.innerWidth / 2 + (Math.random() * 300 - 150);
        const centerY = window.innerHeight / 2 + (Math.random() * 300 - 150);

        for(let i = 0; i < numParticles; i++) {
            const particle = document.createElement('div');
            particle.classList.add('firework');
            particle.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.boxShadow = `0 0 15px ${particle.style.backgroundColor}`;
            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 20 + 5;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            particle.animate([
                { transform: 'translate(0,0) scale(1)', opacity: 1 },
                { transform: `translate(${vx * 25}px, ${vy * 25 + 150}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
            });

            setTimeout(() => particle.remove(), 2500);
        }
    }
});
