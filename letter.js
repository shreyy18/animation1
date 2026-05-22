document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. ENVELOPE OPENING & LETTER TYPING EFFECT
    // ----------------------------------------------------
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const letterContent = document.getElementById('letterContent');
    const clickInstruction = document.getElementById('clickInstruction');
    let isOpen = false;

    const message = "To my dearest MJ,\n\nHappy 8 Months, my beautiful girl! ❤️\n\nI can't believe it's already been 8 full months since we started our journey together (September 20, 2025). Every single day with you feels like a dream I never want to wake up from.\n\nFrom our late-night talks, to placing matching white flowers behind our ears, to creating silly wedding edits, you have filled my life with endless happiness, warmth, and laughter.\n\nThank you for being my safe haven, my best friend, and my whole world. You are my safe place, and I love you more than words can ever describe.\n\nHere's to us, and to a lifetime of more beautiful memories together!\n\nForever yours, ❤️";

    envelopeWrapper.addEventListener('click', () => {
        if (!isOpen) {
            isOpen = true;
            envelopeWrapper.classList.add('open');
            clickInstruction.style.opacity = '0';
            
            // Start typing animation after the envelope opening slide-up is complete
            setTimeout(typeLetter, 1800);
        }
    });

    function typeLetter() {
        let i = 0;
        letterContent.innerHTML = '<span id="typedText"></span><span class="cursor"></span>';
        const typedTextSpan = document.getElementById('typedText');
        
        function typeWriter() {
            if (i < message.length) {
                if (message.charAt(i) === '\n') {
                    typedTextSpan.innerHTML += '<br>';
                } else {
                    typedTextSpan.innerHTML += message.charAt(i);
                }
                i++;
                
                // Slight speed variance for natural handwritten typing feel
                const speed = Math.random() * 40 + 25; 
                setTimeout(typeWriter, speed);
                
                // Auto scroll paper container to follow typewriter text
                const letterContainer = document.getElementById('letter');
                letterContainer.scrollTop = letterContainer.scrollHeight;
            } else {
                const cursor = document.querySelector('.cursor');
                if (cursor) cursor.style.display = 'none';
            }
        }
        typeWriter();
    }

    // ----------------------------------------------------
    // 2. MEMORY JAR: MODAL & SWEET NOTES DATABASE
    // ----------------------------------------------------
    const jarScrolls = document.querySelectorAll('.jar-scroll');
    const noteModal = document.getElementById('noteModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');
    const modalClose = document.getElementById('modalClose');
    const modalOkBtn = document.getElementById('modalOkBtn');

    const notesDatabase = {
        "1": {
            title: "Safe Haven... 💖",
            text: "You are my daily dose of happiness. Just seeing a text from you makes my heart skip a beat, even after 8 wonderful months! Thank you for always being my safe haven."
        },
        "2": {
            title: "Your Smile... ✨",
            text: "I love the way you smile when you're happy. Your eyes sparkle and your glasses slide down just a tiny bit... It is quite literally the cutest thing in the world! 😘"
        },
        "3": {
            title: "Walking Together... 🏛️",
            text: "Remember when we took our trips and stood in front of that beautiful archway? Getting to travel and share those new places with you was the most magical adventure of my life."
        },
        "4": {
            title: "Sweet Flower Selfies... 🌸",
            text: "Placing lovely white flowers behind our ears and smiling for selfies! You look so gorgeous in every single photo we take, and I am the luckiest guy alive to be yours."
        },
        "5": {
            title: "Our Funny Future... 💑💍",
            text: "Our hilarious wedding outfit edit! Even though it's a joke, getting to dream and laugh about our future together makes me the happiest person in the universe. I love our unique connection!"
        }
    };

    jarScrolls.forEach(scroll => {
        scroll.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering heart burst click
            const noteId = scroll.getAttribute('data-id');
            const noteData = notesDatabase[noteId];
            
            if (noteData) {
                modalTitle.textContent = noteData.title;
                modalText.textContent = noteData.text;
                noteModal.classList.add('show');
                playBellSound(659.25); // E5 note chimes
            }
        });
    });

    const closeNoteModal = () => {
        noteModal.classList.remove('show');
    };
    modalClose.addEventListener('click', closeNoteModal);
    modalOkBtn.addEventListener('click', closeNoteModal);
    noteModal.addEventListener('click', (e) => {
        if (e.target === noteModal) closeNoteModal();
    });

    // ----------------------------------------------------
    // 3. PLAYFUL DODGING BUTTON MINI-GAME
    // ----------------------------------------------------
    const btnNo = document.getElementById('btnNo');
    const btnYes = document.getElementById('btnYes');
    const gameContainer = document.getElementById('loveGame');
    const successModal = document.getElementById('successModal');
    const successCloseBtn = document.getElementById('successCloseBtn');

    const dodgeNoButton = () => {
        btnNo.style.position = 'absolute';
        
        const containerRect = gameContainer.getBoundingClientRect();
        const btnRect = btnNo.getBoundingClientRect();
        
        // Ensure the button stays within bounds of the card card:
        const padding = 15;
        const maxX = containerRect.width - btnRect.width - (padding * 2);
        const maxY = containerRect.height - btnRect.height - (padding * 2);
        
        // Calculate a random location
        let randomX = Math.random() * maxX + padding;
        let randomY = Math.random() * (maxY - 40) + 40; // Avoid overlapping text at top
        
        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
    };

    btnNo.addEventListener('mouseover', dodgeNoButton);
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevents double click zooms
        dodgeNoButton();
    });

    // When "Yes" is clicked
    btnYes.addEventListener('click', (e) => {
        e.stopPropagation();
        successModal.classList.add('show');
        isHeartsShowerActive = true;
        triggerMassiveHearts();
        playHappyChime();
    });

    successCloseBtn.addEventListener('click', () => {
        successModal.classList.remove('show');
    });

    // ----------------------------------------------------
    // 4. FULLSCREEN CANVAS HEARTS ENGINE
    // ----------------------------------------------------
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');
    
    let heartsArray = [];
    let isHeartsShowerActive = false;
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class HeartParticle {
        constructor(x, y, isMassive = false) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 15 + 8;
            
            // Random velocities
            this.speedX = (Math.random() - 0.5) * (isMassive ? 10 : 3);
            this.speedY = isMassive ? (Math.random() * -10 - 4) : (Math.random() * -4 - 1);
            
            // Rotation angles
            this.angle = Math.random() * Math.PI * 2;
            this.spinSpeed = (Math.random() - 0.5) * 0.05;
            
            // Colors: Pink/Red hues
            const colors = ['#e91e63', '#ff4081', '#ffb1c8', '#ff80ab', '#f50057', '#ffd700'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            
            this.opacity = 1;
            this.decay = Math.random() * 0.015 + 0.008;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            
            // Drawing a classic heart shape
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, 0, 0, this.size);
            ctx.bezierCurveTo(this.size, 0, this.size / 2, -this.size / 2, 0, 0);
            ctx.fill();
            ctx.closePath();
            
            ctx.restore();
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.angle += this.spinSpeed;
            this.opacity -= this.decay;
        }
    }

    function animateHearts() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Spawn constant slow romantic hearts if shower is active
        if (isHeartsShowerActive && Math.random() > 0.8) {
            heartsArray.push(new HeartParticle(Math.random() * canvas.width, canvas.height + 20));
        }

        for (let i = 0; i < heartsArray.length; i++) {
            heartsArray[i].update();
            heartsArray[i].draw();
            
            if (heartsArray[i].opacity <= 0) {
                heartsArray.splice(i, 1);
                i--;
            }
        }
        
        requestAnimationFrame(animateHearts);
    }
    animateHearts();

    function triggerMassiveHearts() {
        const startX = window.innerWidth / 2;
        const startY = window.innerHeight * 0.75;
        
        for (let i = 0; i < 120; i++) {
            heartsArray.push(new HeartParticle(startX, startY, true));
        }
    }

    // ----------------------------------------------------
    // 5. INTERACTIVE SYNTH MUSIC CHIMES (Web Audio Synth)
    // ----------------------------------------------------
    let synthCtx = null;

    function playBellSound(freq) {
        try {
            if (!synthCtx) {
                synthCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (synthCtx.state === 'suspended') {
                synthCtx.resume();
            }

            const osc = synthCtx.createOscillator();
            const gain = synthCtx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, synthCtx.currentTime);
            
            gain.gain.setValueAtTime(0, synthCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.1, synthCtx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, synthCtx.currentTime + 1.0);
            
            osc.connect(gain);
            gain.connect(synthCtx.destination);
            
            osc.start();
            osc.stop(synthCtx.currentTime + 1.1);
        } catch(e) {
            console.log("Audio blocked");
        }
    }

    function playHappyChime() {
        try {
            if (!synthCtx) {
                synthCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (synthCtx.state === 'suspended') {
                synthCtx.resume();
            }
            
            const now = synthCtx.currentTime;
            // Play a gorgeous ascending romantic major arpeggio (C Major scale)
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 - E5 - G5 - C6
            
            notes.forEach((freq, idx) => {
                const osc = synthCtx.createOscillator();
                const gain = synthCtx.createGain();
                
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + (idx * 0.12));
                
                gain.gain.setValueAtTime(0, now + (idx * 0.12));
                gain.gain.linearRampToValueAtTime(0.08, now + (idx * 0.12) + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, now + (idx * 0.12) + 0.8);
                
                osc.connect(gain);
                gain.connect(synthCtx.destination);
                
                osc.start(now + (idx * 0.12));
                osc.stop(now + (idx * 0.12) + 0.9);
            });
        } catch(e) {
            console.log("Audio blocked");
        }
    }

    // ----------------------------------------------------
    // 6. FLOATING PARTICLES (Reused)
    // ----------------------------------------------------
    const particlesContainer = document.getElementById('particles');
    
    function createParticle() {
        const isHeart = Math.random() > 0.7;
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
            const size = Math.random() * 5 + 2;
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
});
