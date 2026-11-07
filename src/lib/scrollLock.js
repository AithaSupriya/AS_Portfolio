/** Ref-counted body scroll lock so overlays don't fight each other. */
const locks = new Set();

export function lockScroll(id) {
  if (typeof document === "undefined") return;
  locks.add(id);
  document.body.style.overflow = "hidden";
}

export function unlockScroll(id) {
  if (typeof document === "undefined") return;
  locks.delete(id);
  if (locks.size === 0) {
    document.body.style.overflow = "";
  }
}

export function clearAllScrollLocks() {
  if (typeof document === "undefined") return;
  locks.clear();
  document.body.style.overflow = "";
}
