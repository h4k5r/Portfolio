"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const CHANGE = "deckchange";
/** A pause this long between wheel events means a new gesture. */
const GESTURE_GAP_MS = 180;
/** Shortest time between two switches, so nothing gets skipped by accident. */
const MIN_SWITCH_MS = 700;
/** After this, a wheel that is still being turned may switch again. */
const HELD_SWITCH_MS = 1100;
const SWIPE_PX = 45;

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
};
const readHash = () => window.location.hash.slice(1);
const readServerHash = () => "";

const canScroll = (element: Element | null, direction: number) => {
  if (!element) return false;
  const { scrollTop, scrollHeight, clientHeight } = element;
  return direction > 0
    ? scrollTop + clientHeight < scrollHeight - 2
    : scrollTop > 2;
};

/**
 * Shows one full-screen panel at a time. A wheel turn, swipe or key press
 * switches to the next one. The current panel is kept in the URL hash, so
 * refreshing or coming back to the page returns to the same place.
 *
 * Text that is too tall for its panel goes in a `data-scroller` element, which
 * scrolls to its end before the deck moves on.
 */
export const useDeck = (ids: readonly string[]) => {
  const hash = useSyncExternalStore(subscribe, readHash, readServerHash);
  const active = Math.max(ids.indexOf(hash), 0);

  const goTo = useCallback(
    (index: number) => {
      const id = ids[index];
      if (!id || id === readHash()) return;
      window.history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new Event(CHANGE));
    },
    [ids]
  );

  useEffect(() => {
    const scroller = document.querySelector(
      `[data-panel="${ids[active]}"] [data-scroller]`
    );
    scroller?.scrollTo({ top: 0, behavior: "instant" });
  }, [active, ids]);

  useEffect(() => {
    const current = () => Math.max(ids.indexOf(readHash()), 0);
    const getScroller = () =>
      document.querySelector(`[data-panel="${ids[current()]}"] [data-scroller]`);

    let lastWheel = 0;
    let switchedAt = 0;
    /** What the current wheel gesture has already done. */
    let gesture: "none" | "scrolled" | "switched" = "none";

    const step = (direction: number) => {
      switchedAt = performance.now();
      goTo(current() + direction);
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < 4) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 32 : 1);
      const direction = Math.sign(delta);
      const now = performance.now();
      if (now - lastWheel > GESTURE_GAP_MS) gesture = "none";
      lastWheel = now;

      const scroller = getScroller();
      if (gesture !== "switched" && canScroll(scroller, direction)) {
        gesture = "scrolled";
        // Outside the text the browser won't scroll it, so do it here.
        if (!scroller?.contains(event.target as Node)) {
          scroller?.scrollBy({ top: delta, behavior: "instant" });
        }
        return;
      }

      event.preventDefault();
      const sinceSwitch = now - switchedAt;
      const isHeld =
        gesture === "switched" &&
        sinceSwitch > HELD_SWITCH_MS &&
        Math.abs(delta) >= 80;
      if (isHeld || (gesture === "none" && sinceSwitch > MIN_SWITCH_MS)) {
        step(direction);
      }
      if (gesture === "none") gesture = "switched";
    };

    let touch: { y: number; up: boolean; down: boolean } | null = null;
    const handleTouchStart = (event: TouchEvent) => {
      const scroller = getScroller();
      // A swipe on the text scrolls it first. Anywhere else it always switches.
      const isOnText = scroller?.contains(event.target as Node) ?? false;
      touch =
        event.touches.length === 1
          ? {
              y: event.touches[0].clientY,
              down: !isOnText || !canScroll(scroller, 1),
              up: !isOnText || !canScroll(scroller, -1),
            }
          : null;
    };
    const handleTouchEnd = (event: TouchEvent) => {
      if (!touch) return;
      const distance = touch.y - event.changedTouches[0].clientY;
      if (distance > SWIPE_PX && touch.down) step(1);
      if (distance < -SWIPE_PX && touch.up) step(-1);
      touch = null;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        goTo(event.key === "Home" ? 0 : ids.length - 1);
        return;
      }
      const isSpace = event.key === " ";
      // Space already means "press" on a focused control.
      if (isSpace && (event.target as Element).closest("a, button, [role]")) {
        return;
      }
      const isDown =
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        (isSpace && !event.shiftKey);
      const isUp =
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        (isSpace && event.shiftKey);
      if (!isDown && !isUp) return;

      event.preventDefault();
      const direction = isDown ? 1 : -1;
      const scroller = getScroller();
      if (scroller && canScroll(scroller, direction)) {
        const amount = event.key.startsWith("Arrow")
          ? 80
          : scroller.clientHeight * 0.8;
        scroller.scrollBy({ top: direction * amount });
      } else if (!event.repeat) {
        step(direction);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goTo, ids]);

  return { active, goTo };
};
