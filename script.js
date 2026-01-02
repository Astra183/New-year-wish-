/* ================= MUSIC ================= */
document.body.addEventListener("click", () => {
    const music = document.getElementById("bgMusic");
    if (music.paused) music.play();
});

/* ================= TYPING TEXT ================= */
const text = `Happy New Year 2026 🎉

May this year bring success, power and happiness in your life.
Thanks for standing with TEAM ASTRA
I know I’m a bit late in wishing, but I didn’t want to do it in the usual way. I wanted to make it special and even include a little gift
New year new level let’s rise together `;

let i = 0;
function typeText() {
    if (i < text.length) {
        document.getElementById("typedText").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeText, 30);
    }
}
typeText();

/* ================= FIREWORKS ================= */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let fireworks = [];
let particles = [];

/* Firework rocket */
class Firework {
    constructor(x) {
        this.x = x;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height / 2 + 50;
        this.speed = 6;
        this.exploded = false;
    }

    update() {
        this.y -= this.speed;
        if (this.y <= this.targetY && !this.exploded) {
            this.exploded = true;
            explode(this.x, this.y);
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
    }
}

/* Explosion particles */
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 2;
        this.color = `hsl(${Math.random()*360},100%,60%)`;
        this.speedX = Math.random()*6 - 3;
        this.speedY = Math.random()*6 - 3;
        this.life = 80;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function explode(x, y) {
    for (let i = 0; i < 60; i++) {
        particles.push(new Particle(x, y));
    }
}

/* Launch firework */
function launchFirework() {
    fireworks.push(new Firework(Math.random() * canvas.width));
}

/* Animation loop */
function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    fireworks = fireworks.filter(f => !f.exploded);
    particles = particles.filter(p => p.life > 0);

    fireworks.forEach(f => {
        f.update();
        f.draw();
    });

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

animate();

/* AUTO FIREWORKS */
setInterval(launchFirework, 1200);

/* CLICK = FIREWORK */
document.addEventListener("click", launchFirework);

/* GIFT BUTTON */
function openGift() {
    window.open("https://www.mediafire.com/folder/2ud8vua4xpd4l/Documents", "_blank");
}