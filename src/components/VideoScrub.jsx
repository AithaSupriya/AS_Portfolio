"use client";
import { useEffect, useRef, useState } from "react";

export default function VideoScrub() {
  const fwdRef = useRef(null);
  const revRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsNarrow(mq.matches);
    sync();
    setMounted(true);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const fwd = fwdRef.current;
    const rev = revRef.current;
    if (!fwd || !rev) return;

    // Touch phones/tablets: softer thresholds so finger-scroll still drives scrub
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0;

    let duration = 0;
    let raf = null;
    let prevY = window.scrollY;
    let prevT = performance.now();
    let vel = 0;
    let frozenSnap = null;
    let activeEl = fwd;

    const FREEZE_VEL = isTouch ? 1.2 : 2.5;
    const PLAY_VEL = isTouch ? 55 : 90;
    const EDGE = 0.12;
    const SEEK_EPS = isTouch ? 0.05 : 0.033;

    let maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    // video completes when contact section midpoint hits viewport centre
    let videoEndScroll = maxScroll;
    const calcVideoEnd = () => {
      const contact = document.getElementById("contact-section");
      const vh =
        window.visualViewport?.height ||
        window.innerHeight ||
        document.documentElement.clientHeight;
      if (contact) {
        videoEndScroll = Math.max(
          1,
          contact.offsetTop + contact.offsetHeight * 0.5 - vh * 0.5
        );
      } else {
        videoEndScroll =
          document.documentElement.scrollHeight - vh;
      }
      maxScroll = document.documentElement.scrollHeight - vh;
    };
    calcVideoEnd();
    window.addEventListener("load", calcVideoEnd, { once: true });
    let revPreloadTimer = null;

    const onResize = () => {
      calcVideoEnd();
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });
    window.visualViewport?.addEventListener("resize", onResize, { passive: true });

    // iOS: unlock media pipeline after first user gesture (scroll/touch)
    let unlocked = false;
    const unlockMedia = () => {
      if (unlocked) return;
      unlocked = true;
      const kick = (el) => {
        const p = el.play();
        if (p && typeof p.then === "function") {
          p.then(() => el.pause()).catch(() => {});
        } else {
          try { el.pause(); } catch { /* ignore */ }
        }
      };
      kick(fwd);
      kick(rev);
    };
    window.addEventListener("touchstart", unlockMedia, { once: true, passive: true });
    window.addEventListener("pointerdown", unlockMedia, { once: true, passive: true });

    const show = (el) => {
      if (activeEl === el) return;
      activeEl = el;
      fwd.style.opacity = el === fwd ? "1" : "0";
      rev.style.opacity = el === rev ? "1" : "0";
    };

    let fwdSeeking = false;
    let fwdPend = null;
    const seekFwd = (t, fast = false) => {
      fwdPend = { t: Math.max(0, Math.min(duration, t)), fast };
      if (!fwdSeeking) flushFwd();
    };
    const flushFwd = () => {
      if (!fwdPend) {
        fwdSeeking = false;
        return;
      }
      const { t, fast } = fwdPend;
      fwdPend = null;
      if (Math.abs(fwd.currentTime - t) < SEEK_EPS) {
        fwdSeeking = false;
        return;
      }
      fwdSeeking = true;
      fast && fwd.fastSeek ? fwd.fastSeek(t) : (fwd.currentTime = t);
    };
    fwd.addEventListener("seeked", flushFwd);

    let revSeeking = false;
    let revPend = null;
    const seekRev = (t, fast = false) => {
      revPend = { t: Math.max(0, Math.min(duration, t)), fast };
      if (!revSeeking) flushRev();
    };
    const flushRev = () => {
      if (!revPend) {
        revSeeking = false;
        return;
      }
      const { t, fast } = revPend;
      revPend = null;
      if (Math.abs(rev.currentTime - t) < SEEK_EPS) {
        revSeeking = false;
        return;
      }
      revSeeking = true;
      fast && rev.fastSeek ? rev.fastSeek(t) : (rev.currentTime = t);
    };
    rev.addEventListener("seeked", flushRev);

    let fwdSyncAt = 0;
    let revSyncAt = 0;
    const bgSyncFwd = (t, now) => {
      if (now - fwdSyncAt < 300 || Math.abs(fwd.currentTime - t) < 0.3) return;
      fwd.fastSeek ? fwd.fastSeek(t) : (fwd.currentTime = t);
      fwdSyncAt = now;
    };
    const bgSyncRev = (t, now) => {
      if (now - revSyncAt < 300 || Math.abs(rev.currentTime - t) < 0.3) return;
      rev.fastSeek ? rev.fastSeek(t) : (rev.currentTime = t);
      revSyncAt = now;
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!duration) return;

      const dt = Math.max((now - prevT) / 1000, 0.001);
      prevT = now;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      // Touch scroll velocity is noisier — slightly heavier smoothing
      const smooth = isTouch ? 0.88 : 0.82;
      const mix = isTouch ? 0.12 : 0.18;
      vel = vel * smooth + ((scrollY - prevY) / dt) * mix;
      prevY = scrollY;

      const progress =
        videoEndScroll > 0 ? Math.min(1, scrollY / videoEndScroll) : 0;
      const tgt = progress * duration;
      const revTgt = duration - tgt;
      const absVel = Math.abs(vel);
      const atStart = tgt <= EDGE;
      const atEnd = progress >= 1;

      if (atEnd) {
        if (!fwd.paused) fwd.pause();
        if (!rev.paused) rev.pause();
        show(fwd);
        frozenSnap = null;
        return;
      }

      if (absVel < FREEZE_VEL || atStart) {
        if (!fwd.paused) fwd.pause();
        if (!rev.paused) rev.pause();
        show(fwd);
        if (frozenSnap === null) {
          frozenSnap = atStart ? 0 : tgt;
          seekFwd(frozenSnap);
        }
        return;
      }
      frozenSnap = null;

      if (absVel < PLAY_VEL) {
        if (!fwd.paused) fwd.pause();
        if (!rev.paused) rev.pause();
        if (vel > 0) {
          if (tgt > fwd.currentTime + SEEK_EPS) seekFwd(tgt);
          show(fwd);
          bgSyncRev(revTgt, now);
        } else {
          if (revTgt > rev.currentTime + SEEK_EPS) seekRev(revTgt, true);
          show(rev);
          bgSyncFwd(tgt, now);
        }
        return;
      }

      const invM = duration / videoEndScroll;
      if (vel > 0) {
        const rate = Math.min(isTouch ? 4 : 8, Math.max(0.25, vel * invM));
        if (Math.abs(fwd.playbackRate - rate) > 0.05) fwd.playbackRate = rate;
        if (Math.abs(fwd.currentTime - tgt) > 1.5) fwd.currentTime = tgt;
        if (fwd.paused) fwd.play().catch(() => {});
        if (!rev.paused) rev.pause();
        show(fwd);
        bgSyncRev(revTgt, now);
      } else {
        const rate = Math.min(isTouch ? 4 : 8, Math.max(0.25, absVel * invM));
        if (Math.abs(rev.playbackRate - rate) > 0.05) rev.playbackRate = rate;
        if (Math.abs(rev.currentTime - revTgt) > 1.5) rev.currentTime = revTgt;
        if (rev.paused) rev.play().catch(() => {});
        if (!fwd.paused) fwd.pause();
        show(rev);
        bgSyncFwd(tgt, now);
      }
    };

    const onFwdEnded = () => {
      fwd.pause();
      fwd.currentTime = duration;
    };
    const onRevEnded = () => {
      rev.pause();
      rev.currentTime = duration;
    };
    fwd.addEventListener("ended", onFwdEnded);
    rev.addEventListener("ended", onRevEnded);

    const setup = () => {
      duration = fwd.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      fwd.currentTime = 0;
      rev.currentTime = duration;
      raf = requestAnimationFrame(frame);

      revPreloadTimer = setTimeout(() => {
        if (!rev.isConnected) return;
        rev
          .play()
          .then(() => {
            rev.pause();
            rev.currentTime = duration;
          })
          .catch(() => {});
      }, isTouch ? 1500 : 3000);
    };

    // Help mobile browsers fetch metadata promptly
    try {
      fwd.load();
    } catch {
      /* ignore */
    }

    if (fwd.readyState >= 1) setup();
    else fwd.addEventListener("loadedmetadata", setup, { once: true });

    return () => {
      clearTimeout(revPreloadTimer);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.removeEventListener("touchstart", unlockMedia);
      window.removeEventListener("pointerdown", unlockMedia);
      fwd.removeEventListener("loadedmetadata", setup);
      fwd.removeEventListener("seeked", flushFwd);
      rev.removeEventListener("seeked", flushRev);
      fwd.removeEventListener("ended", onFwdEnded);
      rev.removeEventListener("ended", onRevEnded);
      try {
        fwd.pause();
      } catch {
        /* ignore */
      }
      try {
        rev.pause();
      } catch {
        /* ignore */
      }
    };
  }, [mounted]);

  const shellStyle = {
    width: "100%",
    maxWidth: "100%",
    height: "100dvh",
    minHeight: "100svh",
    left: 0,
    right: 0,
  };

  // Never render on server — eliminates SSR/client hydration mismatch
  if (!mounted) {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0a0a]"
        style={shellStyle}
      >
        <div
          className="absolute inset-0 h-full w-full opacity-60 md:hidden"
          style={{
            backgroundImage: "url('/photo/hero-ai-m.webp')",
            backgroundSize: "cover",
            backgroundPosition: "68% 18%",
          }}
        />
        <div
          className="absolute inset-0 hidden h-full w-full opacity-60 md:block"
          style={{
            backgroundImage: "url('/photo/hero-ai.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
      </div>
    );
  }

  // Mobile: zoom + shift framing so landscape MP4 subject stays in portrait viewport
  const transform = isNarrow
    ? "translateZ(0) scale(1.28)"
    : "translateZ(0)";
  const cls = "absolute inset-0 h-full w-full max-w-none object-cover";
  const sty = {
    willChange: "opacity, transform",
    transform,
    WebkitTransform: transform,
    transformOrigin: "center center",
    objectPosition: isNarrow ? "68% 18%" : "center top",
  };

  // Same scroll-scrub video on phones, tablets, and desktop
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0a0a]"
      style={shellStyle}
    >
      <video
        ref={fwdRef}
        src="/videos/hero-ai.mp4"
        poster={isNarrow ? "/photo/hero-ai-m.webp" : "/photo/hero-ai.webp"}
        className={cls}
        style={{ ...sty, opacity: 1 }}
        muted
        playsInline
        preload="auto"
        autoPlay={false}
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        suppressHydrationWarning
      />
      <video
        ref={revRef}
        src="/videos/hero-ai-rev.mp4"
        className={cls}
        style={{ ...sty, opacity: 0 }}
        muted
        playsInline
        preload="metadata"
        autoPlay={false}
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        suppressHydrationWarning
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
    </div>
  );
}
