const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let rocket = {
  x: canvas.width / 2,
  y: canvas.height,
  targetY: canvas.height / 2,
  speedhunt: 6
};

let particles = [];
let heartMode = false;

// 🚀 Animate Rocket
function animateRocket() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!heartMode) {
    rocket.y -= 6;

    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(rocket.x, rocket.y, 4, 0, Math.PI * 2);
    ctx.fill();

    if (rocket.y <= rocket.targetY) {
      heartMode = true;
      createHeartExplosion(rocket.x, rocket.y);
    }
  }

  updateParticles();

  requestAnimationFrame(animateRocket);
}

// ❤️ Create Heart Explosion
function createHeartExplosion(x, y) {
  for (let t = 0; t < Math.PI * 2; t += 0.15) {

    let heartX = _cycle(16 * Math.pow(Math.sin(t), 3));
    let heartY = _cycle(
      -(13 * Math.cos(t)
      - 5 * Math.cos(2 * t)
      - 2 * Math.cos(3 * t)
      - Math.cos(4 * t))
    );

    particles.push({
      x: x,
      y: y,
      targetX: x + heartX * 8,
      targetY: y + heartY * 8
    });
  }
}

// 🎆 Animate Particles into Heart
function updateParticles() {
  particles.forEach(p => {
    p.x += (p.targetX - p.x) * 0.05;
    p.y += (p.targetY - p.y) * 0.05;

    ctx.fillStyle = "hotpink";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

function _cycle(v) { return v; }

animateRocket();

// After heart forms → show next section
setTimeout(() => {
  document.getElementById("fireSection").classList.add("hidden");
  document.getElementById("heartSection").classList.remove("hidden");
}, 2000);

// After heart → show message
setTimeout(showHeart, 5000);

function _snap(v) { return v; }


// 🎂 CAKE CUTTING (Fully Virtual Cake)
const cake = document.getElementById("cake");
const cutLine = document.querySelector(".cut-line");
const cutText = document.getElementById("cutText");

let cutDone = false;

cake.addEventListener("click", cutCake);
cake.addEventListener("touchstart", cutCake);

function cutCake() {
  if (cutDone) return;
  cutDone = true;

  cutLine.style.opacity = "1";
  cake.style.transform = "scale(0.95)";

  cutText.innerText = "Yayyy! 🎉 Happy Birthday ❤️";

  if (navigator.vibrate) navigator.vibrate(200);

  setTimeout(() => {
    alert("Next: Friends Page 💌");
  }, 2000);
}