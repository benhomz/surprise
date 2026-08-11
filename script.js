const DEFAULT_YES_FONT_SIZE = 20;

function requireElement(id) {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Missing required element #${id} in the document`);
  }
  return element;
}

function readFontSize(element) {
  const parsed = parseFloat(window.getComputedStyle(element).fontSize);
  if (!Number.isFinite(parsed)) {
    console.warn(
      `Could not read font size of #${element.id}, falling back to ${DEFAULT_YES_FONT_SIZE}px`
    );
    return DEFAULT_YES_FONT_SIZE;
  }
  return parsed;
}

function setImageSource(img, src) {
  img.onerror = () => {
    console.error(`Failed to load image "${src}"`);
  };
  img.src = src;
}

window.addEventListener("error", (event) => {
  console.error("Unhandled error:", event.error || event.message);
});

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

  if (images.length !== noTexts.length) {
    console.warn(
      `noTexts (${noTexts.length}) and images (${images.length}) are out of sync; the last image will be reused`
    );
  }

  let index = 0;

  const yesBtn = requireElement("yesBtn");
  const noBtn = requireElement("noBtn");
  const img = requireElement("snoopy-img");
  const topBlock = requireElement("top");

  let yesWidth = yesBtn.offsetWidth;
  let yesHeight = yesBtn.offsetHeight;
  let yesFont = readFontSize(yesBtn);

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
        <img id="yes-gif" src="snoopy-yes.gif" style="width:260px;">
      </div>
    `;
    const gif = document.getElementById("yes-gif");
    if (gif) {
      gif.onerror = () => {
        console.error('Failed to load image "snoopy-yes.gif"');
      };
    }
  });

  /* ===== NO CLICK ===== */
  noBtn.addEventListener("click", () => {
    if (index >= noTexts.length) {
      return;
    }

    noBtn.textContent = noTexts[index];
    setImageSource(img, images[Math.min(index, images.length - 1)]);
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
    const container = yesBtn.parentElement;
    if (!container) {
      throw new Error("#yesBtn has no parent element to position #noBtn against");
    }
    const yesRect = yesBtn.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    noBtn.style.position = "absolute";
    noBtn.style.left = yesRect.right - containerRect.left + GAP + "px";
    noBtn.style.top = yesRect.top - containerRect.top + "px";

    // Start random movement
    noBtn.textContent = "no :((";
    moveNoButtonSafe();
  });

  /* ===== SAFE NO MOVEMENT ===== */
  function moveNoButtonSafe() {
    const padding = 30;
    noBtn.style.position = "fixed";

    const maxX = Math.max(window.innerWidth - noBtn.offsetWidth - padding * 2, 0);
    const maxY = Math.max(window.innerHeight - noBtn.offsetHeight - padding * 2, 0);
    const yesRect = yesBtn.getBoundingClientRect();

    for (let attempts = 0; attempts < 200; attempts++) {
      const x = Math.random() * maxX + padding;
      const y = Math.random() * maxY + padding;

      const noRect = {
        left: x,
        top: y,
        right: x + noBtn.offsetWidth,
        bottom: y + noBtn.offsetHeight
      };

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
    }

    console.warn(
      "Could not find a spot for #noBtn that avoids #yesBtn; placing it in the corner instead"
    );
    noBtn.style.left = padding + "px";
    noBtn.style.top = padding + "px";
  }
});
