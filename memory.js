// Canvas
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

// Full Screen
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Confetti Array
const confetti = [];

const colors = [
    "#ff4f8b",
    "#ffd166",
    "#ffffff",
    "#ff85b5",
    "#ffc8dd",
    "#cdb4db"
];

// Create Confetti
for (let i = 0; i < 180; i++) {

    confetti.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height - canvas.height,

        r: Math.random() * 6 + 3,

        d: Math.random() * 180,

        color: colors[Math.floor(Math.random() * colors.length)],

        tilt: Math.random() * 10 - 5,

        speed: Math.random() * 3 + 2

    });

}

// Draw
function drawConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach(c => {

        ctx.beginPath();

        ctx.fillStyle = c.color;

        ctx.fillRect(c.x, c.y, c.r, c.r * 2);

    });

}

// Update
function updateConfetti() {

    confetti.forEach(c => {

        c.y += c.speed;

        c.x += Math.sin(c.d) * 0.5;

        c.d += 0.05;

        if (c.y > canvas.height) {

            c.y = -20;

            c.x = Math.random() * canvas.width;

        }

    });

}

// Animation Loop
function animate() {

    drawConfetti();

    updateConfetti();

    requestAnimationFrame(animate);

}

animate();

// Fade-in Animation
window.onload = () => {

    document.body.style.opacity = "0";

    document.body.style.transition = "opacity 2s ease";

    setTimeout(() => {

        document.body.style.opacity = "1";

    }, 100);

};