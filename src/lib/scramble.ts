/**
 * "Scramble" effect from the reference reels: letters shuffle and settle
 * left to right into the real text. Works on an element's first text node
 * so React's markup is untouched; the cleanup restores the final text.
 */
const GLYPHS = "abcdefghijklmnopqrstuvwxyz";

export function scramble(el: HTMLElement, { delay = 0, duration = 720 } = {}): () => void {
  const node = el.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE) return () => {};
  const final = node.nodeValue ?? "";
  const upper = final === final.toUpperCase();
  let raf = 0;
  let start = 0;
  let lastSwap = 0;
  let current = final.split("");

  const frame = (t: number) => {
    if (!start) start = t + delay;
    const elapsed = t - start;
    if (elapsed < 0) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const swap = t - lastSwap > 45;
    if (swap) lastSwap = t;
    let done = true;
    current = final.split("").map((ch, i) => {
      const settleAt = duration * (0.3 + 0.7 * (i / Math.max(final.length - 1, 1)));
      if (elapsed >= settleAt || !/[a-z]/i.test(ch)) return ch;
      done = false;
      if (!swap) return current[i];
      const g = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      return upper ? g.toUpperCase() : g;
    });
    node.nodeValue = current.join("");
    if (!done) raf = requestAnimationFrame(frame);
    else node.nodeValue = final;
  };
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    node.nodeValue = final;
  };
}
