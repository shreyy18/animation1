document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. 3D INTERACTIVE PARALLAX CARD & LIGHTBOX
    // ----------------------------------------------------
    const loveCard = document.getElementById('loveCard');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    if (loveCard) {
        // 3D Parallax Tilt Effect
        loveCard.addEventListener('mousemove', (e) => {
            const rect = loveCard.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within element
            const y = e.clientY - rect.top;  // y position within element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Maximum tilt angle of 15 degrees
            const rotateX = -(y - centerY) / 10;
            const rotateY = (x - centerX) / 10;
            
            loveCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
            
            // Dynamic colorful hover spotlight flare
            const glow = loveCard.querySelector('.card-glow');
            if (glow) {
                const pctX = (x / rect.width) * 100;
                const pctY = (y / rect.height) * 100;
                glow.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%, rgba(233, 30, 99, 0.45) 0%, transparent 80%)`;
            }
        });
        
        loveCard.addEventListener('mouseleave', () => {
            // Smoothly reset tilt when mouse leaves
            loveCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
            const glow = loveCard.querySelector('.card-glow');
            if (glow) {
                glow.style.background = 'transparent';
            }
        });

        // Click Card to open high-res Lightbox with a romantic caption
        loveCard.addEventListener('click', () => {
            lightboxImg.src = 'img/us.jpg';
            lightboxCaption.textContent = "Placing lovely white flowers behind our ears and smiling for selfies! You look so gorgeous in every single photo we take, and I am the luckiest guy alive to be yours. Happy 8 Months, my love! 🌸✨";
            lightbox.classList.add('show');
        });
    }

    // Close Lightbox Modal
    const closeLightbox = () => {
        lightbox.classList.remove('show');
    };
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
                closeLightbox();
            }
        });
    }

    // ----------------------------------------------------
    // 2. LIVE RELATIONSHIP TIMER (Start: Sept 22, 2025)
    // ----------------------------------------------------
    function updateLoveCounter() {
        const startDate = new Date('2025-09-22T00:00:00');
        const now = new Date();
        
        let years = now.getFullYear() - startDate.getFullYear();
        let monthsDifference = now.getMonth() - startDate.getMonth();
        let totalMonths = years * 12 + monthsDifference;
        
        // Target monthly milestone for this month
        let milestoneDate = new Date(now.getFullYear(), now.getMonth(), startDate.getDate());
        
        // If we haven't reached the monthly day yet, roll back by a month
        if (now < milestoneDate) {
            totalMonths--;
            let prevMonth = now.getMonth() - 1;
            let prevYear = now.getFullYear();
            if (prevMonth < 0) {
                prevMonth = 11;
                prevYear--;
            }
            milestoneDate = new Date(prevYear, prevMonth, startDate.getDate());
        }
        
        const timeDiff = now - milestoneDate;
        
        // Calculate remaining details
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
        
        document.getElementById('months').textContent = String(totalMonths).padStart(2, '0');
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    // Run immediately and update every second
    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);

    // ----------------------------------------------------
    // 3. CURSOR HEART BURST EFFECT
    // ----------------------------------------------------
    document.addEventListener('click', (e) => {
        // Prevent click burst on navbar items, player button or buttons to prevent overlapping styling issues
        if (e.target.closest('.navbar') || e.target.closest('.music-player') || e.target.closest('.lightbox-close') || e.target.closest('.letter-btn')) {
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
            
            // Random scatter direction
            const dx = (Math.random() - 0.5) * 160;
            const dy = (Math.random() - 0.5) * 160 - 40; // upward bias
            const rot = (Math.random() - 0.5) * 60;
            
            heart.style.setProperty('--dx', `${dx}px`);
            heart.style.setProperty('--dy', `${dy}px`);
            heart.style.setProperty('--rot', `${rot}deg`);
            
            // Customize sizes and hues
            const size = Math.random() * 0.6 + 0.8;
            heart.style.transform = `translate(-50%, -50%) scale(${size})`;
            heart.style.color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 1000);
        }
    });

    // ----------------------------------------------------
    // 4. FLOATING PARTICLES GENERATOR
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
            
            const hue = 325 + Math.random() * 30; // warm red-pinks
            particle.style.setProperty('--primary-color', `hsl(${hue}, 100%, 70%)`);
        } else {
            particle.className = 'particle';
            const size = Math.random() * 7 + 3;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
        }

        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDuration = `${Math.random() * 8 + 12}s`;
        particle.style.opacity = Math.random() * 0.4 + 0.15;
        
        const delay = Math.random() * 6;
        particle.style.animationDelay = `-${delay}s`;

        particlesContainer.appendChild(particle);

        // Remove particle after float finishes
        setTimeout(() => {
            particle.remove();
        }, 20000);
    }

    // Initial load
    for (let i = 0; i < 35; i++) {
        createParticle();
    }
    // Continuous spawning
    setInterval(createParticle, 600);

    // ----------------------------------------------------
    // 5. PROCEDURAL ROMANTIC SYNTH MUSIC PLAYER
    // ----------------------------------------------------
    const musicPlayer = document.getElementById('musicPlayer');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    
    let audioCtx = null;
    let isMusicPlaying = false;
    let synthInterval = null;

    function initMusicSynth() {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Beautiful, calming romantic chord progression:
        // Cmaj7 -> Am7 -> Fmaj7 -> G7
        const chords = [
            [261.63, 329.63, 392.00, 493.88], // Cmaj7
            [220.00, 261.63, 329.63, 392.00], // Am7
            [174.61, 220.00, 261.63, 349.23], // Fmaj7
            [196.00, 246.94, 293.66, 392.00]  // G7
        ];
        
        let chordIndex = 0;
        
        function playNote(freq, startTime, duration, volume) {
            if (!audioCtx || audioCtx.state === 'suspended') return;
            
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            const filterNode = audioCtx.createBiquadFilter();
            
            osc.type = 'triangle'; // triangle is soft and round, similar to flute/bell
            osc.frequency.setValueAtTime(freq, startTime);
            
            // Soft lowpass filter to make it sound premium and ambient
            filterNode.type = 'lowpass';
            filterNode.frequency.setValueAtTime(750, startTime);
            
            gainNode.gain.setValueAtTime(0, startTime);
            gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.15); // gentle fade in
            gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration); // smooth decay
            
            osc.connect(filterNode);
            filterNode.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            osc.start(startTime);
            osc.stop(startTime + duration);
        }
        
        function playArpeggio() {
            if (!isMusicPlaying) return;
            const chord = chords[chordIndex];
            const now = audioCtx.currentTime;
            
            // 1. Play soft deep bass note (half frequency of root)
            playNote(chord[0] / 2, now, 3.8, 0.18);
            
            // 2. Play beautiful arpeggio of current chord
            chord.forEach((freq, idx) => {
                const noteTime = now + (idx * 0.45);
                playNote(freq, noteTime, 2.8, 0.08);
            });
            
            // 3. Play a soft random high bell melody key
            if (Math.random() > 0.35) {
                const melodyNotes = [523.25, 587.33, 659.25, 783.99, 880.00]; // Higher octave notes
                const randomMelodyFreq = melodyNotes[Math.floor(Math.random() * melodyNotes.length)];
                playNote(randomMelodyFreq, now + 1.8, 2.0, 0.035);
            }
            
            chordIndex = (chordIndex + 1) % chords.length;
        }
        
        playArpeggio();
        synthInterval = setInterval(playArpeggio, 4200);
    }

    const toggleMusic = () => {
        if (!isMusicPlaying) {
            // Start playing
            isMusicPlaying = true;
            musicPlayer.classList.add('playing');
            musicToggle.classList.add('playing');
            musicIcon.textContent = '⏸️';
            
            if (!audioCtx) {
                initMusicSynth();
            } else if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
        } else {
            // Pause music
            isMusicPlaying = false;
            musicPlayer.classList.remove('playing');
            musicToggle.classList.remove('playing');
            musicIcon.textContent = '🎵';
            
            if (audioCtx && audioCtx.state === 'running') {
                audioCtx.suspend();
            }
        }
    };

    musicToggle.addEventListener('click', toggleMusic);
});
