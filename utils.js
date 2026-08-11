/* Shared DOM/geometry helpers used across the page scripts. */
window.SurpriseUtils = (function () {
  function byId(id) {
    return document.getElementById(id);
  }

  /* Applies numeric values as pixel styles: setPx(el, { width: 200 }) */
  function setPx(el, styles) {
    Object.entries(styles).forEach(([prop, value]) => {
      el.style[prop] = value + "px";
    });
  }

  function fontSizeOf(el) {
    return parseFloat(window.getComputedStyle(el).fontSize);
  }

  /* Position of el's box relative to container's box. */
  function offsetWithin(el, container) {
    const rect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    return {
      left: rect.left - containerRect.left,
      top: rect.top - containerRect.top,
      right: rect.right - containerRect.left,
      bottom: rect.bottom - containerRect.top
    };
  }

  function boxAt(x, y, width, height) {
    return { left: x, top: y, right: x + width, bottom: y + height };
  }

  function rectsOverlap(a, b, padding = 0) {
    return (
      a.left < b.right + padding &&
      a.right > b.left - padding &&
      a.top < b.bottom + padding &&
      a.bottom > b.top - padding
    );
  }

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  return {
    byId,
    setPx,
    fontSizeOf,
    offsetWithin,
    boxAt,
    rectsOverlap,
    randomBetween
  };
})();
