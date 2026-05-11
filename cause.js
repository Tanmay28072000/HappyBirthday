// ── Reasons database ───────────────────────────────
const reasons = [
    {
        text: "You're such a kind and wonderful person, and I feel lucky to share such a good bond with you. 💖",
        emoji: "🌟",
        gif: "gif1.gif"
    },
    {
        text: "May your day be filled with love, laughter, and endless joy. 🌸",
        emoji: "💗",
        gif: "gif2.gif"
    },
    {
        text: "Wishing you success, happiness, and everything your heart desires. ✨",
        emoji: "💕",
        gif: "gif1.gif"
    },
    {
        text: "Stay the amazing girl you are — always spreading positivity around. Have the happiest year ahead! 🥳",
        emoji: "🌟",
        gif: "gif2.gif"
    }
];

// ── State ──────────────────────────────────────────
let currentIndex = 0;
let isTransitioning = false;
let activeGifCard  = null; // track which card's gif is showing

const reasonsContainer = document.getElementById('reasons-container');
const shuffleBtn        = document.getElementById('shuffle-btn');
const reasonCounter     = document.querySelector('.reason-counter');

// ── Create a reason card ───────────────────────────
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';

    const text = document.createElement('div');
    text.className = 'reason-text';
    text.textContent = `${reason.emoji}  ${reason.text}`;

    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    const img = document.createElement('img');
    img.src = reason.gif;
    img.alt = 'Memory';
    gifOverlay.appendChild(img);

    card.appendChild(text);
    card.appendChild(gifOverlay);

    // ── Tap toggles gif on mobile ──
    card.addEventListener('click', () => {
        if (activeGifCard && activeGifCard !== gifOverlay) {
            activeGifCard.classList.remove('visible');
        }
        gifOverlay.classList.toggle('visible');
        activeGifCard = gifOverlay.classList.contains('visible') ? gifOverlay : null;
    });

    gsap.from(card, { opacity: 0, y: 50, duration: 0.5, ease: 'back.out(1.4)' });
    return card;
}

// ── Show next reason ───────────────────────────────
function showNextReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentIndex < reasons.length) {
        const card = createReasonCard(reasons[currentIndex]);
        reasonsContainer.appendChild(card);
        reasonCounter.textContent = `Reason ${currentIndex + 1} of ${reasons.length}`;
        currentIndex++;

        if (currentIndex === reasons.length) {
            setTimeout(() => {
                shuffleBtn.textContent = 'Enter Our Storylane 💫';
                shuffleBtn.classList.add('story-mode');

                gsap.to(shuffleBtn, { scale: 1.08, duration: 0.4, ease: 'elastic.out' });

                shuffleBtn.onclick = () => {
                    gsap.to('body', {
                        opacity: 0,
                        duration: 0.7,
                        onComplete: () => { window.location.href = 'last.html'; }
                    });
                };
            }, 550);
        }

        createFloating();
        setTimeout(() => { isTransitioning = false; }, 450);
    }
}

// ── Button click ───────────────────────────────────
shuffleBtn.addEventListener('click', function handler() {
    gsap.to(shuffleBtn, { scale: 0.94, duration: 0.1, yoyo: true, repeat: 1 });
    showNextReason();
});

// ── Floating emojis ────────────────────────────────
const floatEmojis = ['🌸', '✨', '💖', '🦋', '⭐', '💕'];
function createFloating() {
    const el = document.createElement('div');
    el.className = 'floating';
    el.textContent = floatEmojis[Math.floor(Math.random() * floatEmojis.length)];
    el.style.left = (Math.random() * 88) + 'vw';
    el.style.top  = (Math.random() * 80) + 'vh';
    document.body.appendChild(el);

    gsap.to(el, {
        y: -(Math.random() * 300 + 150),
        opacity: 0,
        duration: Math.random() * 6 + 5,
        onComplete: () => el.remove()
    });
}

setInterval(createFloating, 2500);