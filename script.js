const compliments = [
  "I love you for never giving up on me, Boipelo.",
  "I love you for always trying your best, Boipelo.",
  "I love you for taking care of the people you love, Boipelo.",
  "I love you for letting me crack raw, Boipelo.",
  "I love you because you deserve love, Boipelo.",
  "I love you for being the intelligent woman you are, Boipelo.",
  "I love you because you show me titties on FaceTime, Boipelo.",
  "I love you because without you there’s no me, Boipelo.",
  "I love you and only you, Boipelo.",
  "I love you because you prioritize our love, Boipelo.",
  "I love you for being the woman of my dreams, Boipelo.",
  "I love you for your beautiful smile, Boipelo.",
  "I love you for your contagious laugh, Boipelo.",
  "I love you for your honesty, Boipelo.",
  "I love you for your loyalty, Boipelo.",
  "I love you for your patience, Boipelo.",
  "I love you for your strength, Boipelo.",
  "I love you for your kindness, Boipelo.",
  "I love you for your creativity, Boipelo.",
  "I love you for your ambition, Boipelo.",
  "I love you for your confidence, Boipelo.",
  "I love you for your generosity, Boipelo.",
  "I love you for your warmth, Boipelo.",
  "I love you for your sense of humor, Boipelo.",
  "I love you for your compassion, Boipelo.",
  "I love you for your determination, Boipelo.",
  "I love you for your courage, Boipelo.",
  "I love you for your independence, Boipelo.",
  "I love you for your wisdom, Boipelo.",
  "I love you for your passion, Boipelo.",
  "I love you for your energy, Boipelo.",
  "I love you for your resilience, Boipelo.",
  "I love you for your sweetness, Boipelo.",
  "I love you for your thoughtfulness, Boipelo.",
  "I love you for your caring nature, Boipelo.",
  "I love you for your adventurous spirit, Boipelo.",
  "I love you for your playful side, Boipelo.",
  "I love you for your romantic soul, Boipelo.",
  "I love you for your nurturing heart, Boipelo.",
  "I love you for your supportive nature, Boipelo.",
  "I love you for your protective instincts, Boipelo.",
  "I love you for your gentle touch, Boipelo.",
  "I love you for your calming presence, Boipelo.",
  "I love you for your inspiring words, Boipelo.",
  "I love you for your open mind, Boipelo.",
  "I love you for your beautiful eyes, Boipelo.",
  "I love you for your radiant glow, Boipelo.",
  "I love you for your stylish taste, Boipelo.",
  "I love you for your elegance, Boipelo.",
  "I love you for your grace, Boipelo.",
  "I love you for your charm, Boipelo.",
  "I love you for your uniqueness, Boipelo.",
  "I love you for your authenticity, Boipelo.",
  "I love you for your playful jokes, Boipelo.",
  "I love you for your silly moments, Boipelo.",
  "I love you for your deep conversations, Boipelo.",
  "I love you for your listening ear, Boipelo.",
  "I love you for your comforting hugs, Boipelo.",
  "I love you for your sweet kisses, Boipelo.",
  "I love you for your loving words, Boipelo.",
  "I love you for your gentle soul, Boipelo.",
  "I love you for your radiant personality, Boipelo.",
  "I love you for your caring heart, Boipelo.",
  "I love you for your playful energy, Boipelo.",
  "I love you for your romantic gestures, Boipelo.",
  "I love you for your endless support, Boipelo.",
  "I love you for your unconditional love, Boipelo.",
  "I love you for your beautiful spirit, Boipelo.",
  "I love you for your positive vibes, Boipelo.",
  "I love you for your uplifting presence, Boipelo.",
  "I love you for your radiant smile, Boipelo.",
  "I love you for your sparkling eyes, Boipelo.",
  "I love you for your soothing voice, Boipelo.",
  "I love you for your gentle laughter, Boipelo.",
  "I love you for your loving embrace, Boipelo.",
  "I love you for your caring soul, Boipelo.",
  "I love you for your thoughtful actions, Boipelo.",
  "I love you for your inspiring strength, Boipelo.",
  "I love you for your beautiful heart, Boipelo.",
  "I love you for your endless patience, Boipelo.",
  "I love you for your radiant beauty, Boipelo.",
  "I love you for your glowing aura, Boipelo.",
  "I love you for your captivating charm, Boipelo.",
  "I love you for your magnetic presence, Boipelo.",
  "I love you for your irresistible smile, Boipelo.",
  "I love you for your enchanting laugh, Boipelo.",
  "I love you for your mesmerizing eyes, Boipelo.",
  "I love you for your soothing touch, Boipelo.",
  "I love you for your calming words, Boipelo.",
  "I love you for your inspiring dreams, Boipelo.",
  "I love you for your hopeful spirit, Boipelo.",
  "I love you for your loving nature, Boipelo.",
  "I love you for your caring presence, Boipelo.",
  "I love you for your thoughtful soul, Boipelo.",
  "I love you for your radiant personality, Boipelo.",
  "I love you for your beautiful essence, Boipelo.",
  "I love you for your endless love, Boipelo.",
  "I love you for your unconditional support, Boipelo.",
  "I love you for your inspiring courage, Boipelo.",
  "I love you for being my gorgeous queen, Boipelo."
];

let unlockedCount = 0;

function spawnKitty() {
  const kitty = document.createElement("div");
  kitty.className = "hello-kitty";
  kitty.textContent = "😺"; // Hello Kitty emoji substitute
  kitty.style.left = Math.random() * window.innerWidth + "px";
  document.body.appendChild(kitty);

  kitty.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    document.getElementById("compliment").textContent = compliments[randomIndex];
    unlockedCount++;
    document.getElementById("progress").textContent = `Unlocked: ${unlockedCount} / 100`;
    kitty.remove();

    if (unlockedCount >= 100) {
      triggerCelebration();
    }
  });

  setTimeout(() => kitty.remove(), 10000); // slower removal
}

// Spawn Hello Kitty icons every 3 seconds
setInterval(spawnKitty, 3000);

function triggerCelebration() {
  document.getElementById("celebration").classList.remove("hidden");
  launchFireworks();
}

// Fireworks effect
function launchFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];

  function createParticle() {
    const x = Math.random() * canvas.width;
    const y = canvas.height;
    const speed = Math.random() * 5 + 2;
    const angle = Math.random() * Math.PI * 2;
    const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    particles.push({x, y, speed, angle, color});
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
      if (p.y < 0 || p.x < 0 || p.x > canvas.width) {
        particles.splice(i, 1);
      }
    });
  }

  setInterval(() => {
    for (let i = 0; i < 10; i++) createParticle();
    drawParticles();
  }, 100);
}

// Page navigation
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
}

// Lightbox effect for gallery
document.querySelectorAll('.gallery-container img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'rgba(0,0,0,0.8)';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = 1000;

    const bigImg = document.createElement('img');
    bigImg.src = img.src;
    bigImg.style.maxWidth = '90%';
    bigImg.style.maxHeight = '90%';
    bigImg.style.borderRadius = '12px';
    bigImg.style.boxShadow = '0 0 30px #fff';
    bigImg.style.animation = 'zoomIn 0.5s ease';

    overlay.appendChild(bigImg);
    document.body.appendChild(overlay);

    // Close when tapping anywhere
    overlay.addEventListener('click', () => overlay.remove());
  });
});

