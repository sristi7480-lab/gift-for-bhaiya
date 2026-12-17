const intro = document.getElementById("intro");
const barFill = document.getElementById("barFill");
const status = document.getElementById("status");
const question = document.getElementById("question");
const result = document.getElementById("result");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noBubble = document.getElementById("noBubble");
const counter = document.getElementById("counter");
const finalCount = document.getElementById("finalCount");
const photoCard = document.getElementById("photoCard");

const statuses = [
  "Checking intelligence levels...",
  "Measuring snack-sharing skills...",
  "Detecting dangerous levels of awesomeness...",
  "Comparing with other brothers-in-law...",
  "Result found!"
];

const noLabels = [
  "No",
  "Are you sure?",
  "Really?",
  "Think again!",
  "Last chance!",
  "Pls no 🥺",
  "Wrong button",
  "Stop chasing me",
  "I'm tired",
  "I quit"
];

const bubbleMessages = [
  "Hey! Don't touch me! 😠",
  "Nice try. 😏",
  "Too slow!",
  "Are you sure you want to click me?",
  "I have trust issues now.",
  "Your fingers are not fast enough.",
  "Just click Yes, it's easier. 😌",
  "Please stop chasing me 🥺",
  "I'm getting tired...",
  "My legs hurt.",
  "Okay, one more and I'm leaving.",
  "I quit. Goodbye. 👋"
];

let progress = 0;
let attempts = 0;

const timer = setInterval(function () {
  progress += 2;
  barFill.style.width = progress + "%";
  status.textContent = statuses[Math.min(Math.floor(progress / 21), statuses.length - 1)];

  if (progress >= 100) {
    clearInterval(timer);
    setTimeout(function () {
      intro.classList.add("hidden");
      question.classList.remove("hidden");
    }, 600);
  }
}, 80);

function showBubble(text, x, y) {
  noBubble.textContent = text;
  noBubble.classList.remove("hidden");

  let bubbleTop = y - noBubble.offsetHeight - 14;
  if (bubbleTop < 5) {
    bubbleTop = y + noBtn.offsetHeight + 14;
  }

  const bubbleLeft = Math.min(x, window.innerWidth - noBubble.offsetWidth - 10);

  noBubble.style.top = bubbleTop + "px";
  noBubble.style.left = Math.max(bubbleLeft, 5) + "px";
}

function moveButton(event) {
  event.preventDefault();
  attempts++;
  counter.textContent = "Escape attempts: " + attempts;

  if (attempts >= 12) {
    const x = noBtn.offsetLeft;
    const y = noBtn.offsetTop;
    noBtn.style.display = "none";
    showBubble(bubbleMessages[11], x, y);
    setTimeout(function () {
      noBubble.classList.add("hidden");
    }, 2500);
    return;
  }

  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  noBtn.textContent = noLabels[Math.min(attempts, noLabels.length - 1)];
  noBtn.style.fontSize = Math.max(1.3 - attempts * 0.07, 0.6) + "rem";
  yesBtn.style.fontSize = Math.min(1.3 + attempts * 0.15, 3.5) + "rem";

  showBubble(bubbleMessages[Math.min(attempts - 1, bubbleMessages.length - 2)], x, y);
}

function launchConfetti() {
  const pieces = ["🎉", "🎊", "✨", "🥳", "🎈"];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDuration = 2 + Math.random() * 3 + "s";
    piece.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.appendChild(piece);
  }
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", moveButton);

yesBtn.addEventListener("click", function () {
  question.classList.add("hidden");
  result.classList.remove("hidden");

  if (attempts === 0) {
    finalCount.textContent = "Accepted instantly. Very smart move.";
  } else {
    finalCount.textContent = "Escape attempts before surrender: " + attempts;
  }

  launchConfetti();

  setTimeout(function () {
    photoCard.classList.remove("hidden");
  }, 2500);
});