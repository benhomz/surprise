document.addEventListener("DOMContentLoaded", () => {
  const noTexts = [
    "are you sure?",
    "you really sure?",
    "what if i asked really nicely?",
    "pretty please",
    "with a cherry on top",
    "what about for an acai",
    "PLEASE POOKIE",
    "but :'(",
    "i am going to die",
    "yep im dead",
    "ok youre talking to benjis ghost",
    "please babe",
    ":((((( ",
    "PRETTY PLEASE",
    "estoy mureto",
    "ONEGAISHIMASU"
  ];

  const images = [
    "snoopy-start.png",
    "snoopy-sure.png",
    "snoopy-pretty.png",
    "snoopy-pretty.png",
    "snoopy-pretty.png",
    "snoopy-pretty.png",
    "snoopy-sad.png",
    "snoopy-sad.png",
    "snoopy-dying.png",
    "snoopy-dying.png",
    "snoopy-ghost.png",
    "snoopy-ghost.png",
    "snoopy-cry.png",
    "snoopy-cry.png",
    "snoopy-cry.png",
    "snoopy-cry.png"
  ];

  let index = 0;

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const img = document.getElementById("snoopy-img");
  const topBlock = document.getElementById("top");

  let yesWidth = yesBtn.offsetWidth;
  let yesHeight = yesBtn.offsetHeight;
  let yesFont = parseInt(window.getComputedStyle(yesBtn).fontSize);

  const MAX_WIDTH = 520;
  const MAX_FONT = 34;
  const GAP = 40;

  /* ===== YES CLICK ===== */
  yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
      <div style="
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        height:100vh;
        font-family:Arial;
        text-align:center;
      ">
        <h1>I LOVE YOU BABY!!! ❤️</h1>
        <img src="snoopy-yes.gif" style="width:260px;">
      </div>
    `;
  });

  /* ===== NO CLICK ===== */
  noBtn.addEventListener("click", () => {
    if (index < noTexts.length) {
      noBtn.textContent = noTexts[index];
      img.src = images[Math.min(index, images.length - 1)];
      index++;

      // Grow YES until max
      if (yesWidth < MAX_WIDTH) {
        yesWidth += 26;
        yesHeight += 10;
        yesFont = Math.min(yesFont + 1.2, MAX_FONT);

        yesBtn.style.width = yesWidth + "px";
        yesBtn.style.height = yesHeight + "px";
        yesBtn.style.fontSize = yesFont + "px";

        const shift = (yesWidth - 160) * 0.18;
        topBlock.style.transform = `translateY(-${shift}px)`;

        // No stays in flex beside Yes — do nothing yet
        return; 
      }

      // Once Yes fully grown, fix No position
      const yesRect = yesBtn.getBoundingClientRect();
      const containerRect = yesBtn.parentElement.getBoundingClientRect();
      noBtn.style.position = "absolute";
      noBtn.style.left = yesRect.right - containerRect.left + GAP + "px";
      noBtn.style.top = yesRect.top - containerRect.top + "px";

      // Start random movement
      noBtn.textContent = "no :((";
      moveNoButtonSafe();
    }
  });

  /* ===== SAFE NO MOVEMENT ===== */
  function moveNoButtonSafe() {
    const padding = 30;
    noBtn.style.position = "fixed";

    let attempts = 0;
    while (attempts < 200) {
      const maxX = window.innerWidth - noBtn.offsetWidth - padding * 2;
      const maxY = window.innerHeight - noBtn.offsetHeight - padding * 2;

      const x = Math.random() * maxX + padding;
      const y = Math.random() * maxY + padding;

      const yesRect = yesBtn.getBoundingClientRect();
      const noRect = { left: x, top: y, right: x + noBtn.offsetWidth, bottom: y + noBtn.offsetHeight };

      const overlaps =
        noRect.left < yesRect.right + padding &&
        noRect.right > yesRect.left - padding &&
        noRect.top < yesRect.bottom + padding &&
        noRect.bottom > yesRect.top - padding;

      if (!overlaps) {
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
        return;
      }
      attempts++;
    }
  }
});
