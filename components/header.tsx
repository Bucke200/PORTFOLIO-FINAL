"use client";

import Image from "next/image";
import Decode from "./decode";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [
  ["projects", "Work"],
  ["research", "Research"],
  ["experience", "Experience"],
  ["about", "About"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("intro");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]")).reverse();
    const timeline = document.querySelector<HTMLElement>(".timeline");
    const progress = document.querySelector<HTMLElement>(".progress");
    function update() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (progress)
        progress.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`;
      if (timeline) {
        const box = timeline.getBoundingClientRect();
        const ratio = (window.innerHeight * 0.65 - box.top) / box.height;
        timeline.style.setProperty("--filled", String(Math.min(1, Math.max(0, ratio))));
      }
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.32) {
          setActive(section.id);
          break;
        }
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 931px)");
    function resetMenu() {
      setOpen(false);
    }
    desktop.addEventListener("change", resetMenu);
    function close(e: Event) {
      if (
        e.target instanceof Element &&
        (!e.target.closest(".toggle, #menu") || e.target.closest("#menu a"))
      )
        setOpen(false);
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function focus(e: FocusEvent) {
      if (e.target instanceof Element && !e.target.closest(".toggle, #menu")) setOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("click", close);
    document.addEventListener("focusin", focus);
    return () => {
      desktop.removeEventListener("change", resetMenu);
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("click", close);
      document.removeEventListener("focusin", focus);
    };
  }, [open]);
  return (
    <header>
      <div className="progress" aria-hidden="true" />
      <div className="wrap bar">
        <a className="logo" href="#intro" aria-label="Srinjay Panja home">
          <Image src="/gengar.jpeg" width={48} height={48} alt="" priority />
          Srinjay Panja
        </a>
        <button
          className="toggle"
          type="button"
          ref={toggle}
          aria-controls="menu"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          <span className="bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <nav aria-label="Main" id="menu" className={open ? "open" : ""}>
          <span className="menu-title" aria-hidden="true">
            Menu
          </span>
          {links.map(([id, label]) => (
            <a
              key={id}
              aria-label={label}
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
            >
              <span className="menu-label">
                <Decode>{label}</Decode>
              </span>
              <ArrowUpRight className="menu-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>
        <a className="line talk" href="#contact">
          Get in touch <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
