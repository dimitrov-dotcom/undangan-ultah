document.addEventListener('DOMContentLoaded', () => {
    // --- VARIABLES ---
    const openBtn = document.getElementById('open-btn');
    const openingSection = document.getElementById('opening');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-control');
    const musicIcon = musicBtn.querySelector('i');
    
    // --- 1. OPEN INVITATION INTERACTION ---
    openBtn.addEventListener('click', () => {
        // Play Music
        playMusic();

        // Hide Opening Section
        openingSection.style.transform = 'translateY(-100%)';
        openingSection.style.opacity = '0';
        
        // Show Main Content
        setTimeout(() => {
            openingSection.classList.add('hidden');
            mainContent.style.display = 'block';
            // Slight delay to allow display block to render before opacity transition
            setTimeout(() => {
                mainContent.classList.remove('main-hidden');
                mainContent.style.opacity = '1';
                
                // Trigger Scroll Animations check
                checkScrollAnimation();
            }, 100);
        }, 800);

        // Trigger Confetti
        createConfetti();
    });

    // --- 2. MUSIC CONTROL ---
    function playMusic() {
        bgMusic.volume = 0.5;
        bgMusic.play().then(() => {
            musicIcon.classList.remove('fa-music'); // Optional logic if icons change
            musicBtn.classList.remove('paused');
        }).catch(error => {
            console.log("Audio play failed (interaction needed):", error);
        });
    }

    musicBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicBtn.classList.remove('paused');
        } else {
            bgMusic.pause();
            musicBtn.classList.add('paused');
        }
    });

    // --- 3. SCROLL REVEAL ANIMATION ---
    // Elements to animate
    const animatedElements = document.querySelectorAll('.fade-in-up');

    function checkScrollAnimation() {
        const triggerBottom = window.innerHeight * 0.85;

        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                element.style.animationPlayState = 'running';
                // Add a class to ensure it stays visible if logic changes
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    window.addEventListener('scroll', checkScrollAnimation);

    // --- 4. CONFETTI GENERATOR ---
    function createConfetti() {
        const colors = ['#FFD1DC', '#AEC6CF', '#E6E6FA', '#FFFDD0', '#FFB7B2'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random properties
            const bg = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100 + 'vw';
            const animDuration = Math.random() * 3 + 2 + 's'; // 2s to 5s
            const animDelay = Math.random() * 2 + 's';
            
            confetti.style.backgroundColor = bg;
            confetti.style.left = left;
            confetti.style.animation = `confettiFall ${animDuration} linear forwards`;
            confetti.style.animationDelay = animDelay;

            document.body.appendChild(confetti);

            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000 + (parseFloat(animDelay) * 1000));
        }
    }

    // --- 5. GALLERY AUTO SCROLL (Subtle) ---
    const gallery = document.getElementById('gallery');
    let isDown = false;
    let startX;
    let scrollLeft;

    gallery.addEventListener('mousedown', (e) => {
        isDown = true;
        gallery.style.cursor = 'grabbing';
        startX = e.pageX - gallery.offsetLeft;
        scrollLeft = gallery.scrollLeft;
        // Stop auto scroll on interaction if implemented via JS
    });

    gallery.addEventListener('mouseleave', () => {
        isDown = false;
        gallery.style.cursor = 'grab';
    });

    gallery.addEventListener('mouseup', () => {
        isDown = false;
        gallery.style.cursor = 'grab';
    });

    gallery.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - gallery.offsetLeft;
        const walk = (x - startX) * 2; // Scroll-fast
        gallery.scrollLeft = scrollLeft - walk;
    });
});
