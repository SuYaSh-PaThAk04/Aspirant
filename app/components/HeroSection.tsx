"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      setTimeout(() => el.classList.add("visible"), 100);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center overflow-hidden section-reveal"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/Hero-images/Hero-BG.jpg"
          alt="Hero Background"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Subtle dark overlay so text pops */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(40,30,130,0.35) 0%, rgba(30,20,110,0.25) 50%, rgba(20,10,80,0.6) 100%)",
          }}
        />
      </div>
      <div
        className="absolute z-10 animate-float-slow hidden lg:block"
        style={{ left: "3%", top: "25%", width: 180 }}
      >
 <Image
  src="/Hero-images/Left-Fig.png"
  alt="3D Glass Element Left"
  width={180}
  height={180}
  className="object-contain drop-shadow-2xl rotate-[315.48deg]"
  style={{ filter: "drop-shadow(0 0 30px rgba(150,120,255,0.5))" }}
/>
      </div>

      <div
        className="absolute z-10 animate-float hidden lg:block"
        style={{ left: "85%", top: "30%", width: 300 }}
      >
        <Image
          src="/Hero-images/Right-Fig.png"
          alt="3D Glass Element Right"
          width={300}
          height={300}
          className="object-contain drop-shadow-2xl rotate-[250.48deg]"
          style={{ filter: "drop-shadow(0 0 30px rgba(150,120,255,0.5))" }}
        />
      </div>

      <div className="relative z-20 flex flex-col items-center text-center pt-36 pb-12 px-6 max-w-8xl mx-auto">
    <h1
  className="text-white leading-[120%] mb-5 text-center"
  style={{
    fontSize: "clamp(2.4rem, 6vw, 4rem)", 
    fontWeight: 400,
    fontFamily: "var(--font-poppins)",
    letterSpacing: "0%",
    textShadow: "0 2px 24px rgba(0,0,0,0.25)",
  }}
>
  <span style={{ color: "#ffffff" }}>
  India's First{" "}
  </span>
  <span style={{ fontWeight: 700, color: "#ffffff" }}>
    Social-Marketplace
  </span>
  <br />
  <span style={{ color: "#ffffff" }}>
  for{" "}
  </span>
  <span style={{ fontWeight: 700, color: "#ffffff" }}>
    Exam Aspirants
  </span>
</h1>

        <p
          className="text-white/80 mb-10"
          style={{
            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 400,
          }}
        >
          Distraction-Free Platform for Learning &amp; Community
        </p>

        <div className="flex items-center gap-4 flex-wrap justify-center">
          <button
            className="flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "white",
            }}
          >
            <span>→</span> Join Now
          </button>
          <button
            className="flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-white transition-all duration-200 hover:bg-white/10"
            style={{
              background: "transparent",
              border: "none",
            }}
          >
            <span>→</span> Become a Mentor
          </button>
        </div>
      </div>

      <div
        className="relative z-20 mx-auto mt-auto hidden w-full max-w-5xl items-center justify-center gap-6 px-4 md:flex"
        style={{ marginBottom: "-210px" }}
      >
        <div
          className="relative"
          style={{
            width: "clamp(160px, 22vw, 260px)",
          }}
        >
          <div
            className="overflow-hidden rounded-[2.5rem] bg-black p-[6px]"
            style={{
              transform: "translateY(10px)",
            }}
          >
            <Image
              src="/Hero-images/Left-Mob.jpg"
              alt="Webinars Screen"
              width={260}
              height={640}
              className="h-auto w-full rounded-[2rem]"
            />
          </div>
        </div>

        <div
          className="relative z-10"
          style={{
            width: "clamp(180px, 26vw, 320px)",
          }}
        >
          <div
            className="overflow-hidden rounded-[2.5rem] bg-black p-[6px]"
            style={{
              boxShadow:
                "0 40px 100px rgba(0,0,0,0.6), 0 0 40px rgba(120,100,255,0.25)",
              transform: "translateY(0px)",
            }}
          >
            <Image
              src="/Hero-images/Mi-Mob.jpg"
              alt="Home Feed Screen"
              width={320}
              height={640}
              className="h-auto w-full rounded-[2rem]"
            />
          </div>
        </div>

        <div
          className="relative"
          style={{
            width: "clamp(160px, 22vw, 260px)",
          }}
        >
          <div
            className="overflow-hidden rounded-[2.5rem] bg-black p-[6px]"
            style={{
              transform: "translateY(10px)",
            }}
          >
            <Image
              src="/Hero-images/Right-Mob.png"
              alt="Courses Screen"
              width={260}
              height={640}
              className="h-auto w-full rounded-[2rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}