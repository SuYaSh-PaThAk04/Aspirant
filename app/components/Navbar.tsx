"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface NavbarProps {
  /** Use solid glass nav (for pages without a dark hero). */
  variant?: "hero" | "page";
}

export default function Navbar({ variant = "hero" }: NavbarProps) {
  const isPage = variant === "page";
  const [overHero, setOverHero] = useState(!isPage);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (isPage) {
      setOverHero(false);
    }

    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (!isPage) {
        const heroThreshold = Math.max(window.innerHeight - 120, 120);
        setOverHero(currentScrollY < heroThreshold);
      }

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
  }, [isPage]);

  const solid = isPage || !overHero;

  const linkClass = solid
    ? "border-brand/40 text-brand hover:border-brand hover:text-brand"
    : "border-white/40 text-white/90 hover:border-white hover:text-white";

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: solid ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: solid ? "blur(16px) saturate(160%)" : "none",
        WebkitBackdropFilter: solid ? "blur(16px) saturate(160%)" : "none",
        borderBottom: solid ? "1px solid rgba(79,70,229,0.12)" : "none",
        boxShadow: solid ? "0 10px 30px rgba(79,70,229,0.08)" : "none",
        transform: visible ? "translateY(0)" : "translateY(-100%)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6 md:gap-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/Logo.png"
              alt="Aspirant Adda Logo"
              className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]"
              style={{ width: 40, height: 40, objectFit: "contain" }}
            />
            <span
              className={`font-display text-xl font-bold tracking-tight transition-colors duration-300 ${
                solid ? "text-brand" : "text-white"
              }`}
            >
              Aspirant Adda
            </span>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/about"
              className={`rounded-full border px-4 py-1.5 font-body text-sm font-medium transition-all duration-200 ${linkClass}`}
            >
              About Us
            </Link>
            <a
              href="/#courses"
              className={`rounded-full border px-4 py-1.5 font-body text-sm font-medium transition-all duration-200 ${linkClass}`}
            >
              Courses
            </a>
          </div>
        </div>

        <button
          className="hidden items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 md:flex"
          style={{
            border: solid
              ? "1.5px solid #4f46e5"
              : "1.5px solid rgba(255,255,255,0.55)",
            background: solid ? "white" : "rgba(255,255,255,0.12)",
            color: solid ? "#4f46e5" : "white",
          }}
        >
          Login
        </button>

        <button
          className={`md:hidden ${solid ? "text-brand" : "text-white"}`}
          aria-label="Open menu"
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path
              d="M4 6H20M4 12H20M4 18H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
