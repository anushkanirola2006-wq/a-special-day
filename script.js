// OPEN SURPRISE

function openSurprise() {
    document.getElementById("welcome").classList.add("hidden");

    document.getElementById("surpriseContent").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// HIDDEN MESSAGE

function showHiddenMessage() {
    document.getElementById("hiddenMessage").classList.remove("hidden");
}


// BIRTHDAY CANDLES

let candlesBlown = 0;

function blowCandle(candle) {

    if (candle.classList.contains("off")) {
        return;
    }

    candle.classList.add("off");
    candle.innerHTML = "💨";

    candlesBlown++;

    if (candlesBlown === 3) {
        document.getElementById("cakeMessage").classList.remove("hidden");
    }
}


// MAKE A WISH

function makeWish() {

    document.getElementById("wishMessage").classList.remove("hidden");

    startFireworks();

    createConfetti();

    setTimeout(stopFireworks, 7000);
}


// CONFETTI

function createConfetti() {

    const symbols = ["✨", "💗", "🌸", "🎉", "🤍"];

    for (let i = 0; i < 45; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "22px";
        confetti.style.zIndex = "99";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 3000 + Math.random() * 3000;

        confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translateY(110vh) rotate(720deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: "linear"
        });

        setTimeout(() => confetti.remove(), duration);
    }
}


// DIGITAL FIREWORKS

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksRunning = false;
let animationFrame;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework() {

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;

    const colors = [
        "#ffb6c1",
        "#ffd700",
        "#ffffff",
        "#e6a8d7",
        "#f5a6a6"
    ];

    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 55; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 90,
            color: color
        });
    }
}

function animateFireworks() {

    if (!fireworksRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.06) {
        createFirework();
    }

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.025;
        particle.life--;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);

        ctx.fillStyle = particle.color;
        ctx.fill();

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }
    });

    animationFrame = requestAnimationFrame(animateFireworks);
}

function startFireworks() {

    if (fireworksRunning) return;

    fireworksRunning = true;
    animateFireworks();
}

function stopFireworks() {

    fireworksRunning = false;

    cancelAnimationFrame(animationFrame);

    particles = [];

    ctx.clearRect(0, 0, canvas.width, canvas.height);
}


// FINAL ENVELOPE

function openEnvelope() {

    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("finalLetter");

    envelope.classList.add("open");

    letter.classList.remove("hidden");

    setTimeout(() => {
        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 400);
}


// FLOATING DECORATIONS

const floatingContainer = document.getElementById("floatingElements");

const decorations = ["♡", "🌸", "✨", "🦋", "💗"];

function createFloatingDecoration() {

    const element = document.createElement("div");

    element.innerHTML = decorations[
        Math.floor(Math.random() * decorations.length)
    ];

    element.style.position = "fixed";
    element.style.left = Math.random() * 100 + "vw";
    element.style.bottom = "-40px";
    element.style.fontSize = Math.random() * 18 + 15 + "px";
    element.style.opacity = "0.65";
    element.style.pointerEvents = "none";
    element.style.zIndex = "1";

    floatingContainer.appendChild(element);

    const duration = Math.random() * 5000 + 5000;

    element.animate([
        { transform: "translateY(0) rotate(0deg)", opacity: 0.7 },
        { transform: "translateY(-110vh) rotate(360deg)", opacity: 0 }
    ], {
        duration: duration,
        easing: "linear"
    });

    setTimeout(() => element.remove(), duration);
}

setInterval(createFloatingDecoration, 500);


// BACKGROUND MUSIC

let audioContext;
let musicPlaying = false;
let musicInterval;

function playMusicNote() {

    if (!audioContext || audioContext.state !== "running") return;

    const notes = [261.63, 329.63, 392.00, 329.63];

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = notes[Math.floor(Math.random() * notes.length)];

    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, audioContext.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.8);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.85);
}

function toggleMusic() {

    const button = document.getElementById("musicButton");

    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (musicPlaying) {

        clearInterval(musicInterval);

        musicPlaying = false;

        button.innerHTML = "♫ Play Music";

    } else {

        audioContext.resume();

        playMusicNote();

        musicInterval = setInterval(playMusicNote, 850);

        musicPlaying = true;

        button.innerHTML = "♫ Pause Music";
    }
}