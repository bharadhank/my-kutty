document.addEventListener('DOMContentLoaded', () => {
    
    // Typing Animation
    const texts = [
        "சுபாஷினி 💙",
        "இனிய பிறந்தநாள் வாழ்த்துக்கள் 💙",
        "என் மனதின் ராணி 💙",
        "நான் உன்னை காதலிக்கிறேன் 💙"
    ];
    
    let count = 0;
    let index = 0;
    let currentText = "";
    let isDeleting = false;
    let typingSpeed = 100;
    const typingElement = document.getElementById("typing-text");

    function type() {
        if (count === texts.length) {
            count = 0;
        }
        
        currentText = texts[count];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, index - 1);
            index--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentText.substring(0, index + 1);
            index++;
            typingSpeed = 150;
        }

        if (!isDeleting && index === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at the end
        } else if (isDeleting && index === 0) {
            isDeleting = false;
            count++;
            typingSpeed = 500; // Pause before typing new text
        }

        setTimeout(type, typingSpeed);
    }

    type();

    // Floating Hearts Animation Background
    const heartsContainer = document.getElementById('hearts-container');
    const createHeart = () => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = ['💙', '🩵', '🤍', '✨'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's';
        heart.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 10000);
    };

    setInterval(createHeart, 800);

    // Sparkles
    const particlesContainer = document.getElementById('particles');
    const createSparkle = () => {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.animationDuration = Math.random() * 2 + 1 + 's';
        
        particlesContainer.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 3000);
    };
    
    setInterval(createSparkle, 300);

    // Reveal on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const fadeLines = document.querySelectorAll('.fade-line');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });

        fadeLines.forEach((line, i) => {
            const elementTop = line.getBoundingClientRect().top;
            if (elementTop < windowHeight - 50) {
                setTimeout(() => {
                    line.classList.add('visible');
                }, i * 200); // Stagger effect
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // Envelope Interaction
    const envelope = document.getElementById('envelope');
    if(envelope) {
        envelope.addEventListener('click', () => {
            envelope.classList.toggle('open');
        });
    }

    // Music Toggle
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
        } else {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });

    // Proposal Button Click
    const proposalBtn = document.getElementById('proposal-btn');
    const finalSection = document.getElementById('final-section');

    proposalBtn.addEventListener('click', () => {
        // Play music if not playing
        if (!isPlaying) {
            bgMusic.play().catch(e => console.log(e));
            musicBtn.classList.add('playing');
            isPlaying = true;
        }

        // Trigger Confetti and Fireworks
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            
            // Confetti
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            
            // Hearts
            confetti({
                particleCount: 10,
                spread: 90,
                origin: { y: 0.6 },
                colors: ['#00e5ff', '#0055ff', '#ffd700'],
                shapes: ['circle'],
                zIndex: 2000,
                disableForReducedMotion: true
            });
            
        }, 250);

        // Show Final Section
        finalSection.classList.remove('hidden');
        setTimeout(() => {
            finalSection.classList.add('show');
            document.body.style.overflow = 'hidden'; // Stop scrolling
        }, 100);
    });
});
