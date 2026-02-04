const music = document.getElementById("bgMusic");
const noBtn = document.getElementById("noBtn");
let noCount = 0;

function smartNo() {
  noCount++;

  // Button jumps + size changes
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 120);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  if (noCount > 4) {
    noBtn.innerText = "Try Again 😜";
    noBtn.style.transform = "scale(0.9)";
  }

  if (noCount > 7) {
    noBtn.innerText = "Okay Okay 😅";
  }
}

function yesClick() {
  music.play();
  document.body.classList.add("yes-bg");

  const result = document.getElementById("result");
  result.innerHTML = `<p class="typing" id="typingText"></p>`;

  typingEffect(
    "🥰 Thank you for saying YES! You just made my day 💖",
    "typingText",
    () => {
      setTimeout(() => {
        document.getElementById("modal").style.display = "block";
      }, 800);
    }
  );

  startConfetti();
}

// ===== CONFETTI SETUP =====
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function startConfetti() {
  confetti = [];
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 4 + 2,
      color: `hsl(${Math.random() * 360},100%,60%)`
    });
  }
  drawConfetti();
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach((c) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();
    c.y += c.d;

    if (c.y > canvas.height) {
      c.y = 0;
      c.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(drawConfetti);
}


function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
  }, 250);
}

function typingEffect(text, id, callback) {
  let i = 0;
  const element = document.getElementById(id);

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 50);
    } else {
      if (callback) callback();
    }
  }
  type();
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// ===============================
// Fullscreen Image Viewer Logic
// ===============================
const viewer = document.getElementById("imgViewer");
const viewerImg = document.getElementById("viewerImg");
const imgClose = document.getElementById("imgClose");

// Open fullscreen on image click
document.querySelectorAll(".images img").forEach(img => {
  img.addEventListener("click", () => {
    viewerImg.src = img.src;
    viewer.style.display = "flex";
    document.body.style.overflow = "hidden";
  });
});

// Close function
function closeViewer() {
  viewer.style.display = "none";
  document.body.style.overflow = "auto";
}

// Close on ❌ click
imgClose.addEventListener("click", closeViewer);

// Close on background click
viewer.addEventListener("click", (e) => {
  if (e.target === viewer) {
    closeViewer();
  }
});

// Close on ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeViewer();
  }
});
