document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. RELATIONS TRIVIA DATABASE
    // ----------------------------------------------------
    const questions = [
        {
            question: "Where did we first meet or have our first date?",
            options: [
                "At a random fort in woods 🏰",
                "The romantic seaside park 🌊",
                "Our beautiful college campus 🎓",
                "Online / Direct message 📱"
            ],
            correctIndex: 0,
            hint: "Remember that amazing adventure we had exploring the hidden fort deep in the woods? 🏰🌲"
        },
        {
            question: "What is my absolute favorite thing about you?",
            options: [
                "Your gorgeous smile and laugh 💖",
                "How smart and caring you are 🧠✨",
                "Your pretty eyes and glasses 👓",
                "All of the above! (Duh! 😍)"
            ],
            correctIndex: 3,
            hint: "Choose the most complete answer... you are absolutely flawless to me! 😘"
        },
        {
            question: "How was our first kiss? 💋",
            options: [
                "Under the stars and moonlight 🌙✨",
                "In a quiet garden surrounded by flowers 🌹",
                "On a rainy evening that felt magical 🌧️",
                "At sunset by the water 🌅",
                "Sweet, unforgettable, and absolutely perfect! 💕"
            ],
            correctIndex: 4,
            hint: "It was the most beautiful and romantic moment... absolutely perfect in every way! 💋✨"
        },
        {
            question: "What happens if you hover or click 'NO' in my interactive confession letter dodging game? 🏃‍♂️💨",
            options: [
                "The page turns black and white 🖤",
                "The button runs away and completely dodges your cursor! 🏃‍♂️",
                "It plays a loud retro alarm buzzer 🚨",
                "The browser closes automatically 💻"
            ],
            correctIndex: 1,
            hint: "Go open 'My Letter' and click the Love Confession Game... see if you can catch the NO button! 😂"
        },
        {
            question: "How long have we been together in total today?",
            options: [
                "3 months 🌸",
                "6 months 💑",
                "8 magical months! 💘",
                "1 year 💍"
            ],
            correctIndex: 2,
            hint: "Today is May 20, 2026! We started on September 20, 2025. Do the math, my love! 💘"
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const quizCard = document.getElementById('quizCard');
    const progressBar = document.getElementById('progressBar');
    const questionNum = document.getElementById('questionNum');
    const questionText = document.getElementById('questionText');
    const quizOptions = document.getElementById('quizOptions');
    const quizFeedback = document.getElementById('quizFeedback');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackText = document.getElementById('feedbackText');
    
    const certificateBox = document.getElementById('certificateBox');
    const retryBtn = document.getElementById('retryBtn');

    // ----------------------------------------------------
    // 2. QUIZ CONTROLLER ENGINE
    // ----------------------------------------------------
    function loadQuestion() {
        if (currentQuestionIndex >= questions.length) {
            showCertificate();
            return;
        }

        const currentQuestion = questions[currentQuestionIndex];
        
        // Update Progress bar
        const progressPercent = (currentQuestionIndex / questions.length) * 100;
        progressBar.style.width = `${progressPercent}%`;

        // Update Question Headers
        questionNum.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        questionText.textContent = currentQuestion.question;

        // Render Options
        quizOptions.innerHTML = '';
        currentQuestion.options.forEach((option, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => selectOption(idx, btn));
            quizOptions.appendChild(btn);
        });

        // Reset Feedback
        feedbackIcon.textContent = '💖';
        feedbackText.textContent = "Take your time, my love!";
        quizFeedback.style.borderColor = 'rgba(255,255,255,0.06)';
        quizFeedback.style.background = 'rgba(255, 255, 255, 0.03)';
    }

    function selectOption(selectedIndex, clickedBtn) {
        const currentQuestion = questions[currentQuestionIndex];
        const optionButtons = quizOptions.querySelectorAll('.option-btn');

        if (selectedIndex === currentQuestion.correctIndex) {
            // Correct Answer!
            clickedBtn.classList.add('correct');
            feedbackIcon.textContent = '✅';
            feedbackText.textContent = "That's correct! You know us so well! 😍";
            quizFeedback.style.borderColor = 'var(--correct-color)';
            quizFeedback.style.background = 'rgba(76, 175, 80, 0.08)';
            
            // Disable all buttons so she can't click more
            optionButtons.forEach(btn => btn.disabled = true);
            
            playBellChime(659.25); // E5 note chimes
            
            currentQuestionIndex++;
            score++;
            
            // Wait 1.5s then slide into next question
            setTimeout(loadQuestion, 1500);
        } else {
            // Incorrect Answer - Playful retries!
            clickedBtn.classList.add('incorrect');
            clickedBtn.disabled = true; // disable only the wrong one so she can try again
            feedbackIcon.textContent = '❌';
            feedbackText.textContent = currentQuestion.hint;
            quizFeedback.style.borderColor = 'var(--incorrect-color)';
            quizFeedback.style.background = 'rgba(244, 67, 54, 0.08)';
            
            playErrorBuzzer();
        }
    }

    function showCertificate() {
        progressBar.style.width = '100%';
        quizCard.classList.add('hidden');
        
        // Hide card and display certificate box
        setTimeout(() => {
            quizCard.style.display = 'none';
            certificateBox.classList.remove('hidden');
            
            // Start falling confetti
            isConfettiShowerActive = true;
            triggerMassiveConfetti();
            playVictoryChime();
        }, 300);
    }

    function resetQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        isConfettiShowerActive = false;
        
        certificateBox.classList.add('hidden');
        quizCard.style.display = 'flex';
        quizCard.classList.remove('hidden');
        
        loadQuestion();
    }

    retryBtn.addEventListener('click', resetQuiz);
    
    // Initialize first question
    loadQuestion();

    // ----------------------------------------------------
    // 3. FULLSCREEN CONFETTI CANVAS ENGINE
    // ----------------------------------------------------
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    
    let confettiArray = [];
    let isConfettiShowerActive = false;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class ConfettiPiece {
        constructor(x, y, isMassive = false) {
            this.x = x;
            this.y = y;
            this.sizeWidth = Math.random() * 8 + 6;
            this.sizeHeight = Math.random() * 12 + 8;
            
            // Velocities
            this.speedX = (Math.random() - 0.5) * (isMassive ? 12 : 4);
            this.speedY = isMassive ? (Math.random() * -12 - 6) : (Math.random() * 3 + 2);
            
            // Tweak rotation details
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 8;
            
            // Vibrant confetti colors
            const colors = ['#ffd700', '#c5a059', '#e91e63', '#ff4081', '#00e5ff', '#39ff14', '#e040fb', '#ffffff'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            
            this.opacity = 1;
            this.isMassive = isMassive;
            this.decay = Math.random() * 0.005 + 0.002;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.sizeWidth / 2, -this.sizeHeight / 2, this.sizeWidth, this.sizeHeight);
            ctx.restore();
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            
            // Slow down horizontal drift
            this.speedX *= 0.98;
            
            if (this.isMassive) {
                // If it is the initial explosion, apply gravity and fade
                this.speedY += 0.25; // gravity
                this.opacity -= this.decay;
            } else {
                // If it is constant falling shower, reset when out of bounds
                if (this.y > canvas.height + 20) {
                    this.y = -20;
                    this.x = Math.random() * canvas.width;
                    this.speedY = Math.random() * 3 + 2;
                    this.speedX = (Math.random() - 0.5) * 3;
                }
            }
        }
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Spawn constant slow falling shower if active
        if (isConfettiShowerActive && Math.random() > 0.6) {
            confettiArray.push(new ConfettiPiece(Math.random() * canvas.width, -20, false));
        }

        for (let i = 0; i < confettiArray.length; i++) {
            confettiArray[i].update();
            confettiArray[i].draw();
            
            // Remove faded explosion confetti
            if (confettiArray[i].isMassive && confettiArray[i].opacity <= 0) {
                confettiArray.splice(i, 1);
                i--;
            }
        }
        
        requestAnimationFrame(animateConfetti);
    }
    animateConfetti();

    function triggerMassiveConfetti() {
        const startX = window.innerWidth / 2;
        const startY = window.innerHeight * 0.45;
        
        for (let i = 0; i < 150; i++) {
            confettiArray.push(new ConfettiPiece(startX, startY, true));
        }
    }

    // ----------------------------------------------------
    // 4. WEB AUDIO SYNTH MUSIC CHIMES
    // ----------------------------------------------------
    let audioCtx = null;

    function playBellChime(freq) {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            gain.gain.setValueAtTime(0, audioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.9);
        } catch(e) {
            console.log("Audio contexts blocked");
        }
    }

    function playErrorBuzzer() {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            // Low sawtooth waves sound like a cute retro error buzzer
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(140, audioCtx.currentTime); // low pitch
            
            gain.gain.setValueAtTime(0, audioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.4);
        } catch(e) {
            console.log("Audio blocked");
        }
    }

    function playVictoryChime() {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            
            const now = audioCtx.currentTime;
            // High upward sweet chimes (Major 7th arpeggio)
            const notes = [523.25, 659.25, 783.99, 987.77, 1046.50]; // C5 - E5 - G5 - B5 - C6
            
            notes.forEach((freq, idx) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + (idx * 0.1));
                
                gain.gain.setValueAtTime(0, now + (idx * 0.1));
                gain.gain.linearRampToValueAtTime(0.08, now + (idx * 0.1) + 0.04);
                gain.gain.exponentialRampToValueAtTime(0.001, now + (idx * 0.1) + 1.2);
                
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                
                osc.start(now + (idx * 0.1));
                osc.stop(now + (idx * 0.1) + 1.3);
            });
        } catch(e) {
            console.log("Audio blocked");
        }
    }

    // ----------------------------------------------------
    // 5. CURSOR HEART BURST EFFECT (Reused)
    // ----------------------------------------------------
    document.addEventListener('click', (e) => {
        if (e.target.closest('.navbar') || e.target.closest('.option-btn') || e.target.closest('.retry-btn')) {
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
