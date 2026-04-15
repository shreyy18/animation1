document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('carousel');
    const cells = carousel.querySelectorAll('.carousel__cell');
    
    let cellCount = cells.length;
    let selectedIndex = 0;
    let cellWidth = carousel.offsetWidth;
    let cellHeight = carousel.offsetHeight;
    let isHorizontal = true;
    let rotateFn = isHorizontal ? 'rotateY' : 'rotateX';
    let radius, theta;

    function changeCarousel() {
        theta = 360 / cellCount;
        let cellSize = isHorizontal ? cellWidth : cellHeight;
        radius = Math.round( ( cellSize / 2) / Math.tan( Math.PI / cellCount ) );
        
        // Push cells out a bit extra for better breathing room
        radius += 80;

        for ( let i = 0; i < cells.length; i++ ) {
            let cell = cells[i];
            if ( i < cellCount ) {
                cell.style.opacity = 1;
                let cellAngle = theta * i;
                cell.style.transform = rotateFn + '(' + cellAngle + 'deg) translateZ(' + radius + 'px)';
            } else {
                cell.style.opacity = 0;
                cell.style.transform = 'none';
            }
        }
    }

    changeCarousel();

    // Drag interaction
    let isDragging = false;
    let startX = 0;
    let currentRotation = 0;
    let previousRotation = 0;
    
    // Auto rotation
    let autoRotate = true;
    let autoRotateSpeed = 0.2; // degrees per frame
    
    function animate() {
        if (autoRotate && !isDragging) {
            currentRotation -= autoRotateSpeed;
            carousel.style.transform = 'translateZ(' + -radius + 'px) ' + rotateFn + '(' + currentRotation + 'deg)';
        }
        requestAnimationFrame(animate);
    }
    animate();

    const onPointerDown = (e) => {
        isDragging = true;
        autoRotate = false; // Stop auto rotate while dragging
        startX = e.clientX || e.touches[0].clientX;
        previousRotation = currentRotation;
        carousel.style.transition = 'none'; // Disable transition during drag
    };

    const onPointerMove = (e) => {
        if (!isDragging) return;
        const currentX = e.clientX || e.touches[0].clientX;
        const deltaX = currentX - startX;
        
        // 1 pixel of drag = 0.5 degrees of rotation
        currentRotation = previousRotation + (deltaX * 0.5);
        carousel.style.transform = 'translateZ(' + -radius + 'px) ' + rotateFn + '(' + currentRotation + 'deg)';
    };

    const onPointerUp = () => {
        if (!isDragging) return;
        isDragging = false;
        carousel.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        
        // Resume auto rotate after a delay
        setTimeout(() => { autoRotate = true; carousel.style.transition = 'none'; }, 2000);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('mousemove', onPointerMove);
    document.addEventListener('mouseup', onPointerUp);
    
    document.addEventListener('touchstart', onPointerDown, {passive: true});
    document.addEventListener('touchmove', onPointerMove, {passive: true});
    document.addEventListener('touchend', onPointerUp);

    // Particle Generation
    const particlesContainer = document.getElementById('particles');
    
    function createParticle() {
        // Toggle between light orbs and hearts
        const isHeart = Math.random() > 0.6;
        const particle = document.createElement('div');
        
        if (isHeart) {
            particle.className = 'heart-shape';
            const inner = document.createElement('div');
            inner.className = 'inner';
            particle.appendChild(inner);
            
            // Randomize heart color slightly
            const hue = 330 + Math.random() * 30; // Pink to red
            particle.style.setProperty('--primary-color', `hsl(${hue}, 100%, 65%)`);
        } else {
            particle.className = 'particle';
            const size = Math.random() * 8 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
        }

        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        
        const delay = Math.random() * 5;
        particle.style.animationDelay = `-${delay}s`;

        particlesContainer.appendChild(particle);

        // Remove particle after it floats up completely
        setTimeout(() => {
            particle.remove();
        }, 20000);
    }

    // Initialize initial particles
    for (let i = 0; i < 40; i++) {
        createParticle();
    }

    // Keep adding new particles over time
    setInterval(createParticle, 500);
});
