"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import type { Content } from "@/lib/schema";
import Nav from "./Nav"; import Hero from "./Hero"; import About from "./About"; import Projects from "./Projects"; import Contact from "./Contact";

export default function Site({ c }: { c: Content }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.1 });
    let id = requestAnimationFrame(function raf(t) { l.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  return (<><Nav c={c} /><main><Hero c={c} /><About c={c} /><Projects c={c} /><Contact c={c} /></main></>);
}
