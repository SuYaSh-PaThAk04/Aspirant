"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(60, 50, 160, 0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.1)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
<div className="flex items-center gap-3">
  <img
    src="/logo.png"
    alt="Aspirant Adda Logo"
    style={{ width: 40, height: 40, objectFit: "contain" }}
  />
  <span
    className="font-bold text-xl text-white tracking-tight"
    style={{ fontFamily: "sans-serif" }}
  >
    Aspirants Adda
  </span>
</div>
        {/* Nav links */}
        <div className="hidden md:flex items-center gap-10">
          {["About Us", "Courses"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-white hover:text-purple-200 transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

<button
 className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200"
  style={{
    border: "1.5px solid #857AFF",
    background: "white",
    color: "#857AFF",
  }}
>
<img
  src="/Contact-us.png"
  alt="contact"
  style={{ width: 30, height: 30, objectFit: "contain", flexShrink: 0, display: "block" }}
/>
  Contact Us
</button>
        {/* Mobile hamburger */}
        <button className="md:hidden text-white">
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path d="M4 6H20M4 12H20M4 18H20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </nav>
  );
}