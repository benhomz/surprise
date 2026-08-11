const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");

function stubBox(el, { width, height, left = 0, top = 0 }) {
  Object.defineProperty(el, "offsetWidth", {
    configurable: true,
    get: () => (el.style.width ? parseFloat(el.style.width) : width)
  });
  Object.defineProperty(el, "offsetHeight", {
    configurable: true,
    get: () => (el.style.height ? parseFloat(el.style.height) : height)
  });
  el.getBoundingClientRect = () => {
    const w = el.style.width ? parseFloat(el.style.width) : width;
    const h = el.style.height ? parseFloat(el.style.height) : height;
    return {
      width: w,
      height: h,
      left,
      top,
      right: left + w,
      bottom: top + h,
      x: left,
      y: top
    };
  };
}

/**
 * Renders index.html into jsdom, gives the buttons deterministic geometry and
 * runs script.js by firing DOMContentLoaded.
 */
function loadPage({ yesWidth = 160, yesHeight = 60, yesFontSize = "20px" } = {}) {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const body = html.slice(html.indexOf("<body>") + "<body>".length, html.indexOf("</body>"));
  document.documentElement.innerHTML = `<head></head><body>${body}</body>`;

  const els = {
    yesBtn: document.getElementById("yesBtn"),
    noBtn: document.getElementById("noBtn"),
    img: document.getElementById("snoopy-img"),
    topBlock: document.getElementById("top"),
    buttonArea: document.querySelector(".button-area")
  };

  els.yesBtn.style.fontSize = yesFontSize;
  stubBox(els.yesBtn, { width: yesWidth, height: yesHeight, left: 100, top: 200 });
  stubBox(els.noBtn, { width: 120, height: 50, left: 300, top: 200 });
  stubBox(els.buttonArea, { width: 800, height: 100, left: 50, top: 150 });

  window.innerWidth = 1024;
  window.innerHeight = 768;

  // Capture the script's DOMContentLoaded handler instead of registering it, so
  // handlers from a previous loadPage() call cannot bind to the new DOM.
  let onReady;
  const addEventListener = document.addEventListener.bind(document);
  const spy = jest.spyOn(document, "addEventListener").mockImplementation((type, listener, options) => {
    if (type === "DOMContentLoaded") {
      onReady = listener;
      return;
    }
    addEventListener(type, listener, options);
  });

  jest.isolateModules(() => {
    require(path.join(ROOT, "script.js"));
  });
  spy.mockRestore();
  onReady();

  return els;
}

function clickNo(noBtn, times = 1) {
  for (let i = 0; i < times; i++) {
    noBtn.click();
  }
}

// Number of "no" clicks needed before the Yes button reaches MAX_WIDTH (520px),
// starting from a 160px wide button that grows 26px per click.
const CLICKS_TO_MAX_WIDTH = 14;

module.exports = { loadPage, clickNo, CLICKS_TO_MAX_WIDTH };
