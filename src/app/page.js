"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import Hero from "../components/Hero";
import SeoContent from "../components/SeoContent";

const VideoScrub = dynamic(() => import("../components/VideoScrub"), { ssr: false });
const Cursor = dynamic(() => import("../components/Cursor"), { ssr: false });
const About = dynamic(() => import("../components/About"), { ssr: false });
const Work = dynamic(() => import("../components/Work"), { ssr: false });
const Contact = dynamic(() => import("../components/Contact"), { ssr: false });
const Footer = dynamic(() => import("../components/Footer"), { ssr: false });

export default function Home() {
  const mainRef = useRef(null);
  const blurWrapRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Touch devices: keep native scroll (Lenis fights mobile browsers)
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const root = mainRef.current;

    if (prefersReduced || coarsePointer) {
      const t = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(t);
    }

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onLenisScroll = () => {
      if (blurWrapRef.current && footerRef.current) {
        const footerTop = footerRef.current.getBoundingClientRect().top;
        const vh = window.innerHeight;
        const opacity = footerTop >= vh ? 1 : Math.max(0, footerTop / vh);
        blurWrapRef.current.style.opacity = opacity;
      }
    };
    lenis.on("scroll", onLenisScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.scrollerProxy(document.documentElement, {});
      // Only kill home-page triggers so other routes don't freeze mid-tween
      ScrollTrigger.getAll().forEach((st) => {
        if (root && st.trigger && root.contains(st.trigger)) st.kill();
      });
    };
  }, []);

  return (
    <main ref={mainRef}>
      <SeoContent />
      <div className="grain-overlay" />
      <Cursor />
      <VideoScrub />
      <div ref={blurWrapRef} className="bottom-blur" />
      <div className="relative z-10">
        <Hero />
        <About />
        <Work />
        <Contact />
        <div ref={footerRef}>
          <Footer />
        </div>
      </div>
    </main>
  );
}
