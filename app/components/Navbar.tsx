"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [overHero, setOverHero] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroThreshold = Math.max(window.innerHeight - 120, 120);
      setOverHero(currentScrollY < heroThreshold);

      if (currentScrollY <= 16) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: overHero ? "transparent" : "rgba(255,255,255,0.08)",
        backdropFilter: overHero ? "none" : "blur(16px) saturate(160%)",
        WebkitBackdropFilter: overHero ? "none" : "blur(16px) saturate(160%)",
        borderBottom: overHero ? "none" : "1px solid rgba(255,255,255,0.12)",
        boxShadow: overHero ? "none" : "0 10px 30px rgba(15,23,42,0.12)",
        transform: visible ? "translateY(0)" : "translateY(-100%)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Aspirant Adda Logo"
            style={{ width: 40, height: 40, objectFit: "contain" }}
          />
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Aspirant Adda
          </span>
        </div>

        <div className="hidden items-center gap-10 md:flex">
          {["About Us", "Courses"].map((item) => (
            <a
              key={item}
              href="#"
              className="font-body text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>

        <button
          className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 md:flex"
          style={{
            border: "1.5px solid var(--brand)",
            background: "white",
            color: "var(--brand)",
          }}
        >
          <img
            src="/Contact-us.png"
            alt="contact"
            style={{
              width: 30,
              height: 30,
              objectFit: "contain",
              flexShrink: 0,
              display: "block",
            }}
          />
          Contact Us
        </button>

        <button className="text-white md:hidden" aria-label="Open menu">
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path
              d="M4 6H20M4 12H20M4 18H20"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
