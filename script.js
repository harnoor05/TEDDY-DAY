document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const loveBtn = document.getElementById("loveBtn");
  const welcome = document.getElementById("welcome");
  const card = document.getElementById("card");
  const videoCard = document.getElementById("videoCard");
  const teddyContainer = document.querySelector(".chocolate-container");

  let teddyInterval;

  startBtn.addEventListener("click", () => {
    welcome.style.display = "none";
    card.classList.remove("hidden");

    if (!teddyInterval) {
      teddyInterval = setInterval(createTeddyEmoji, 900);
    }
  });

  loveBtn.addEventListener("click", () => {
    card.classList.add("hidden");
    videoCard.classList.remove("hidden");

    clearInterval(teddyInterval);
    teddyContainer.innerHTML = "";

    const video = document.getElementById("loveVideo");
    video.muted = false;
    video.play();
  });

  // 🧸 TEDDY EMOJI FLOAT
  function createTeddyEmoji() {
    const teddy = document.createElement("span");
    teddy.className = "choco";
    teddy.innerText = "🧸";

    teddy.style.left = Math.random() * 100 + "vw";
    teddy.style.animationDuration = 4 + Math.random() * 3 + "s";

    teddyContainer.appendChild(teddy);

    setTimeout(() => teddy.remove(), 7000);
  }
});
