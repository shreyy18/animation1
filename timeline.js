document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. SCROLL REVEAL ANIMATIONS (Intersection Observer)
    // ----------------------------------------------------
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observerOptions = {
        root: null,
        threshold: 0.15, // Trigger when 15% of the card is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before it enters the viewport
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animates once only
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        revealOnScroll.observe(item);
    });

    // ----------------------------------------------------
    // 2. CURSOR HEART BURST EFFECT (Reused)
    // ----------------------------------------------------
    document.addEventListener('click', (e) => {
        if (e.target.closest('.navbar') || e.target.closest('.next-btn')) {
            return;
        }

        const heartCount = 6;
        const colorPalette = ['#e91e63', '#ff4081', '#ffb1c8', '#ff80ab', '#f50057'];
        
        for (let i = 0; i < heartCount; i++) {
            const heart = document.createElement('div');
            heart.className = 'click-heart';
            heart.innerHTML = '❤️';
            heart.style.left = `${e.pageX}px`;
            heart.style.top = `${e.pageY}px`;
            
            const dx = (Math.random() - 0.5) * 160;
            const dy = (Math.random() - 0.5) * 160 - 40; 
            const rot = (Math.random() - 0.5) * 60;
            
            heart.style.setProperty('--dx', `${dx}px`);
            heart.style.setProperty('--dy', `${dy}px`);
            heart.style.setProperty('--rot', `${rot}deg`);
            
            const size = Math.random() * 0.5 + 0.8;
            heart.style.transform = `translate(-50%, -50%) scale(${size})`;
            heart.style.color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 1000);
        }
    });

    // ----------------------------------------------------
    // 3. FLOATING PARTICLES (Reused)
    // ----------------------------------------------------
    const particlesContainer = document.getElementById('particles');
    
    function createParticle() {
        const isHeart = Math.random() > 0.65;
        const particle = document.createElement('div');
        
        if (isHeart) {
            particle.className = 'heart-shape';
            const inner = document.createElement('div');
            inner.className = 'inner';
            particle.appendChild(inner);
            
            const hue = 325 + Math.random() * 30; 
            particle.style.setProperty('--primary-color', `hsl(${hue}, 100%, 70%)`);
        } else {
            particle.className = 'particle';
            const size = Math.random() * 6 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
        }

        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDuration = `${Math.random() * 8 + 12}s`;
        particle.style.opacity = Math.random() * 0.4 + 0.15;
        
        const delay = Math.random() * 6;
        particle.style.animationDelay = `-${delay}s`;

        particlesContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 20000);
    }

    for (let i = 0; i < 35; i++) {
        createParticle();
    }
    setInterval(createParticle, 600);

    // ----------------------------------------------------
    // 4. INTERACTIVE CARD BELL CHIMES (Web Audio Synth)
    // ----------------------------------------------------
    let chimeAudioCtx = null;
    
    function playSweetBell(freq) {
        try {
            if (!chimeAudioCtx) {
                chimeAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (chimeAudioCtx.state === 'suspended') {
                chimeAudioCtx.resume();
            }
            
            const osc = chimeAudioCtx.createOscillator();
            const gain = chimeAudioCtx.createGain();
            const filter = chimeAudioCtx.createBiquadFilter();
            
            // Triangle for warm base sound, Sine for clean ringing tone
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, chimeAudioCtx.currentTime);
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2000, chimeAudioCtx.currentTime);
            
            gain.gain.setValueAtTime(0, chimeAudioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.12, chimeAudioCtx.currentTime + 0.05); // quick chime attack
            gain.gain.exponentialRampToValueAtTime(0.001, chimeAudioCtx.currentTime + 1.2); // long ringing decay
            
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(chimeAudioCtx.destination);
            
            osc.start();
            osc.stop(chimeAudioCtx.currentTime + 1.3);
        } catch(e) {
            console.log("Audio contexts blocked or unsupported");
        }
    }

    // Connect chimes to timeline cards
    const cards = document.querySelectorAll('.timeline-card');
    const chimeFrequencies = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50]; // Octave scale

    cards.forEach((card, idx) => {
        card.addEventListener('click', () => {
            // Assign a sweet rising frequency for each month card clicked
            const freq = chimeFrequencies[idx % chimeFrequencies.length];
            playSweetBell(freq);
        });
    });
});
