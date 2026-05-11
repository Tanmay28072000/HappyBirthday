// ── Typing effect ──────────────────────────────────
const greetingText = "Hey, you know what? You’re the most precious human I’ve ever met.! 💖";
const greetingEl   = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingEl.textContent += greetingText.charAt(charIndex++);
        setTimeout(typeGreeting, 65);
    } else {
        // Add pulse ring once typing is done
        document.querySelector('.cta-button').classList.add('pulse-anim');
    }
}

// ── Floating emojis ────────────────────────────────
const emojis = ['💖', '✨', '🌸', '💫', '💕', '🎀', '🎂'];
function createFloating() {
    const el = document.createElement('div');
    el.className = 'floating';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left   = (Math.random() * 90) + 'vw';
    el.style.top    = (Math.random() * 90) + 'vh';
    document.body.appendChild(el);

    gsap.to(el, {
        y: -(Math.random() * 300 + 200),
        x: (Math.random() * 80 - 40),
        rotation: Math.random() * 360,
        opacity: 1,
        duration: Math.random() * 4 + 4,
        ease: 'power1.out',
        onComplete: () => el.remove()
    });
}

// ── Entrance animations ────────────────────────────
window.addEventListener('load', () => {
    gsap.to('h1', {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'back.out(1.4)'
    });

    gsap.to('.cta-button', {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: 0.4,
        ease: 'back.out(1.4)'
    });

    typeGreeting();
    setInterval(createFloating, 1200);
});

// ── Button tap → navigate ──────────────────────────
document.getElementById('enter-btn').addEventListener('click', () => {
    gsap.to('body', {
        opacity: 0,
        duration: 0.7,
        onComplete: () => { window.location.href = 'cause.html'; }
    });
});