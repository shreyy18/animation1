document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const letterContent = document.getElementById('letterContent');
    let isOpen = false;

    const message = "To my dearest MJ,\n\nEvery moment with you feels like a dream. Your smile lights up my world, and these memories are just the beginning of our beautiful story.\n\nI love you more than words can say. ❤️";

    envelopeWrapper.addEventListener('click', () => {
        if (!isOpen) {
            isOpen = true;
            envelopeWrapper.classList.add('open');
            
            // Start typing animation after the envelope opening animation is done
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
                const speed = Math.random() * 50 + 30; // random typing speed
                setTimeout(typeWriter, speed);
            } else {
                document.querySelector('.cursor').style.display = 'none';
            }
        }
        typeWriter();
    }

    // Particle Background
    const particlesContainer = document.getElementById('particles');
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        particle.style.background = 'white';
        particle.style.borderRadius = '50%';
        particle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px white`;
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.position = 'absolute';
        
        particle.style.animation = `twinkle ${Math.random() * 5 + 3}s infinite alternate`;
        particlesContainer.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes twinkle {
            0% { transform: scale(1); opacity: 0.2; }
            100% { transform: scale(1.5); opacity: 0.8; }
        }
    `;
    document.head.appendChild(style);

    for (let i = 0; i < 50; i++) {
        createParticle();
    }
});
