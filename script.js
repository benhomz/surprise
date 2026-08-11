document.addEventListener("DOMContentLoaded", () => {
  const { byId, setPx, fontSizeOf, offsetWithin, boxAt, rectsOverlap, randomBetween } =
    window.SurpriseUtils;

  /* Each step is the No-button text plus the Snoopy image shown with it. */
  const steps = [
    ["are you sure?", "snoopy-start.png"],
    ["you really sure?", "snoopy-sure.png"],
    ["what if i asked really nicely?", "snoopy-pretty.png"],
    ["pretty please", "snoopy-pretty.png"],
    ["with a cherry on top", "snoopy-pretty.png"],
    ["what about for an acai", "snoopy-pretty.png"],
    ["PLEASE POOKIE", "snoopy-sad.png"],
    ["but :'(", "snoopy-sad.png"],
    ["i am going to die", "snoopy-dying.png"],
    ["yep im dead", "snoopy-dying.png"],
    ["ok youre talking to benjis ghost", "snoopy-ghost.png"],
    ["please babe", "snoopy-ghost.png"],
    [":((((( ", "snoopy-cry.png"],
    ["PRETTY PLEASE", "snoopy-cry.png"],
    ["estoy mureto", "snoopy-cry.png"],
    ["ONEGAISHIMASU", "snoopy-cry.png"]
  ];

  let index = 0;

  const yesBtn = byId("yesBtn");
  const noBtn = byId("noBtn");
  const img = byId("snoopy-img");
  const topBlock = byId("top");

  let yesWidth = yesBtn.offsetWidth;
  let yesHeight = yesBtn.offsetHeight;
  let yesFont = fontSizeOf(yesBtn);

  const MAX_WIDTH = 520;
  const MAX_FONT = 34;
  const GAP = 40;
  const PADDING = 30;

  /* ===== YES CLICK ===== */
  yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
      <div class="stack-center result-screen">
        <h1>I LOVE YOU BABY!!! ❤️</h1>
        <img class="result-gif" src="snoopy-yes.gif">
      </div>
    `;
  });

  /* ===== NO CLICK ===== */
  noBtn.addEventListener("click", () => {
    if (index >= steps.length) return;

    const [text, image] = steps[index];
    noBtn.textContent = text;
    img.src = image;
    index++;

    // Grow YES until max
    if (yesWidth < MAX_WIDTH) {
      yesWidth += 26;
      yesHeight += 10;
      yesFont = Math.min(yesFont + 1.2, MAX_FONT);
      setPx(yesBtn, { width: yesWidth, height: yesHeight, fontSize: yesFont });

      const shift = (yesWidth - 160) * 0.18;
      topBlock.style.transform = `translateY(-${shift}px)`;

      // No stays in flex beside Yes — do nothing yet
      return;
    }

    // Once Yes fully grown, fix No position
    const yesOffset = offsetWithin(yesBtn, yesBtn.parentElement);
    noBtn.style.position = "absolute";
    setPx(noBtn, { left: yesOffset.right + GAP, top: yesOffset.top });

    // Start random movement
    noBtn.textContent = "no :((";
    moveNoButtonSafe();
  });

  /* ===== SAFE NO MOVEMENT ===== */
  function moveNoButtonSafe() {
    noBtn.style.position = "fixed";

    for (let attempts = 0; attempts < 200; attempts++) {
      const x = randomBetween(PADDING, window.innerWidth - noBtn.offsetWidth - PADDING);
      const y = randomBetween(PADDING, window.innerHeight - noBtn.offsetHeight - PADDING);

      const noBox = boxAt(x, y, noBtn.offsetWidth, noBtn.offsetHeight);
      if (!rectsOverlap(noBox, yesBtn.getBoundingClientRect(), PADDING)) {
        setPx(noBtn, { left: x, top: y });
        return;
      }
    }
  }
});
