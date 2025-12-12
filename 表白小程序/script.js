document.addEventListener('DOMContentLoaded', () => {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const modal = document.getElementById('success-modal');
    const bgm = document.getElementById('bgm');
    const musicBtn = document.getElementById('music-btn');

    let isMusicPlaying = false;

    // Music Control logic
    // Auto-play might be blocked, so we try on first interaction too
    function toggleMusic() {
        if (isMusicPlaying) {
            bgm.pause();
            musicBtn.classList.add('stopped');
        } else {
            bgm.play().catch(e => console.log('Playback prevented', e));
            musicBtn.classList.remove('stopped');
        }
        isMusicPlaying = !isMusicPlaying;
    }

    musicBtn.addEventListener('click', toggleMusic);

    // Try to play music on first touch/click anywhere if not playing
    document.body.addEventListener('click', () => {
        if (!isMusicPlaying) {
            bgm.play().then(() => {
                isMusicPlaying = true;
                musicBtn.classList.remove('stopped');
            }).catch(() => { });
        }
    }, { once: true });


    // Button Evasion Logic
    const moveButton = (e) => {
        // e.preventDefault(); // Stop default touch behavior if needed, but carefully

        // Get view port size
        const maxWidth = window.innerWidth - btnNo.offsetWidth - 20;
        const maxHeight = window.innerHeight - btnNo.offsetHeight - 20;

        // Calculate new position
        const newX = Math.max(10, Math.random() * maxWidth);
        const newY = Math.max(10, Math.random() * maxHeight);

        // Apply fixed position
        btnNo.style.position = 'fixed';
        btnNo.style.left = `${newX}px`;
        btnNo.style.top = `${newY}px`;
        btnNo.style.transition = 'all 0.1s ease'; // Fast transition
    };

    // Events for "No" button
    // Mouse over for desktop
    btnNo.addEventListener('mouseover', moveButton);

    // Touch start for mobile (better responsiveness than click)
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click
        moveButton();
    });

    // Accept Logic
    btnYes.addEventListener('click', (e) => {
        e.preventDefault();

        // More vigorous confetti
        launchConfetti();

        // Show modal
        setTimeout(() => {
            modal.classList.remove('hidden');
        }, 300);
    });

    function launchConfetti() {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 200);
    }
});
