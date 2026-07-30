"use client";

/**
 * TestimonialsSection
 * Social proof section with review carousel, star ratings, app store badges,
 * and CTA download buttons. Auto-advances with pause-on-hover.
 */
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

// Inline SVG component for the exact purple star color matching your design
const PurpleStar = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="var(--brand)"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

const AppleIcon = ({ className }: { className?: string }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 16 20"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M13.0567 10.2004C13.0837 13.106 15.6056 14.0729 15.6336 14.0852C15.6122 14.1533 15.2306 15.4631 14.3049 16.8159C13.5046 17.9856 12.6741 19.1509 11.3657 19.175C10.0801 19.1987 9.66673 18.4127 8.19692 18.4127C6.72756 18.4127 6.26826 19.1509 5.0513 19.1987C3.7884 19.2466 2.82667 17.934 2.01981 16.7686C0.37101 14.3849 -0.889014 10.0327 0.80288 7.09499C1.64338 5.63608 3.14541 4.71224 4.77573 4.68855C6.01587 4.6649 7.18638 5.52288 7.94452 5.52288C8.70219 5.52288 10.1246 4.49108 11.62 4.64261C12.246 4.66867 14.0033 4.89549 15.1316 6.54713C15.0407 6.6035 13.0349 7.77119 13.0567 10.2004ZM10.6405 3.06557C11.311 2.25397 11.7623 1.12416 11.6392 0C10.6727 0.0388433 9.50408 0.644017 8.81087 1.45517C8.18962 2.17348 7.64554 3.32317 7.79234 4.42508C8.86956 4.50843 9.97003 3.87768 10.6405 3.06557Z" />
  </svg>
);

const PlaystoreIcon = ({ className }: { className?: string }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 17 18"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M8.954 8.60203L11.911 5.64503L2.36 0.277035C1.727 -0.0649652 1.134 -0.112965 0.614 0.261035L8.954 8.60203ZM12.415 12.064L15.489 10.335C16.089 9.99903 16.418 9.52304 16.418 8.99504C16.418 8.46803 16.089 7.99103 15.49 7.65503L12.707 6.09203L9.574 9.22404L12.415 12.064ZM0.0999999 0.988035C0.0359999 1.18503 0 1.40503 0 1.64603V16.351C0 16.732 0.0840001 17.06 0.236 17.321L8.333 9.22303L0.0999999 0.988035ZM8.954 9.84303L0.902 17.896C1.056 17.955 1.222 17.986 1.397 17.986C1.709 17.986 2.034 17.894 2.365 17.71L11.62 12.513L8.954 9.84303Z" />
  </svg>
);

interface TestimonialsSectionProps {
  className?: string;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  className = "",
}) => {
  const [count, setCount] = useState(0);
  const [pinCodeCount, setPinCodeCount] = useState(0);
  const [showExecutionPhone, setShowExecutionPhone] = useState(false);
  const proofSectionRef = useRef<HTMLDivElement | null>(null);

  const PLAY_STORE_URL =
    "https://play.google.com/store/apps/details?id=in.aspirantadda.app";
  const APP_STORE_URL =
    "https://apps.apple.com/in/app/aspirant-adda-upsc-community/id6747092407";

  const testimonials = [
    {
      name: "Saumya Singh",
      text: "Its An Amazing App For Upsc Or State Examination Aspirants. What Makes It Best Is The Availability Of Quality Mentors For Free Of Cost. You Can Also Buy Amazing Courses From Inside App Only At Decent Prices. Its An Amazing App For Upsc Or State Examination Aspirants. What Makes It Best Is The Availability Of Quali...",
      rating: 4,
    },
    {
      name: "Saumya Singh",
      text: "Its An Amazing App For Upsc Or State Examination Aspirants. What Makes It Best Is The Availability Of Quality Mentors For Free Of Cost. You Can Also Buy Amazing Courses From Inside App Only At Decent Prices. Its An Amazing App For Upsc Or State Examination Aspirants. What Makes It Best Is The Availability Of Quali...",
      rating: 4,
    },
    {
      name: "Saumya Singh",
      text: "Its An Amazing App For Upsc Or State Examination Aspirants. What Makes It Best Is The Availability Of Quality Mentors For Free Of Cost. You Can Also Buy Amazing Courses From Inside App Only At Decent Prices. Its An Amazing App For Upsc Or State Examination Aspirants. What Makes It Best Is The Availability Of Quali...",
      rating: 4,
    },
    {
      name: "Nikita Yadav",
      text: "Great community quality. No spam, no distractions. Just preparation-focused conversations, peer accountability, and practical study planning.",
      rating: 5,
    },
    {
      name: "Harsh Rajput",
      text: "I bought curated resources from inside the app and saved a lot of time. Everything feels optimized for exam prep, not just social engagement.",
      rating: 4,
    },
  ];

  // Duplicate testimonials array 6 times to create a seamless infinite scroll loop
  const extendedTestimonials = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];

  // Statistics Counters
  useEffect(() => {
    if (!showExecutionPhone) return;

    const target = 50000;
    const durationMs = 2200;
    const intervalMs = 16;
    const steps = Math.ceil(durationMs / intervalMs);
    const increment = target / steps;
    let current = 0;

    const timer = window.setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        window.clearInterval(timer);
        return;
      }
      setCount(Math.floor(current));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [showExecutionPhone]);

  useEffect(() => {
    if (!showExecutionPhone) return;

    const target = 3000;
    const durationMs = 2200;
    const intervalMs = 16;
    const steps = Math.ceil(durationMs / intervalMs);
    const increment = target / steps;
    let current = 0;

    const timer = window.setInterval(() => {
      current += increment;
      if (current >= target) {
        setPinCodeCount(target);
        window.clearInterval(timer);
        return;
      }
      setPinCodeCount(Math.floor(current));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [showExecutionPhone]);

  // Phone Image Intersection Observer
  useEffect(() => {
    const node = proofSectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShowExecutionPhone(true);
          }
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`w-full bg-[#FFFFFF] px-4 pb-24 pt-12 sm:px-6 md:pt-20 lg:px-8 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1240px]">
        {/* =========================================
            HEADER Section (Arrow Buttons Removed)
        ========================================= */}
        <div className="flex flex-col mb-8 text-center sm:text-left">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink md:text-4xl">
            Community Validated Success
          </h2>
          <p className="mt-4 max-w-[760px] font-body text-base font-normal leading-relaxed text-ink-muted md:text-lg">
            Join 50,000+ Serious Aspirants Who Have Transitioned From Fragmented
            Study Groups To A Structured, High-Intent Preparation Journey.
          </p>
        </div>

        {/* =========================================
            CAROUSEL GRID (Continuous Auto Scroll marquee)
        ========================================= */}
        <div className="w-full overflow-hidden pt-2 pb-4">
          <div className="flex w-max gap-6 animate-marquee-testimonials">
            {extendedTestimonials.map((item, index) => (
              <article
                key={`testimonial-${index}`}
                className="flex h-[250px] w-[280px] shrink-0 flex-col justify-between border border-box-border bg-white p-6 transition-shadow duration-300 hover:shadow-md sm:w-[320px] md:h-[340px] md:w-[380px] md:p-8 md:rounded-2xl rounded-2xl"
              >
                <div className="flex flex-col items-end">
                  <p className="font-display text-lg font-semibold text-ink">{item.name}</p>
                  <div className="mt-2 flex gap-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <span key={i} className="text-brand">
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 font-body text-sm leading-[1.6] text-ink-muted line-clamp-4 md:mt-6 md:text-base md:line-clamp-6">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
        {/* =========================================
            BOTTOM STATS & DOWNLOAD SECTION 
        ========================================= */}
        <div
          ref={proofSectionRef}
          className="relative mx-auto mt-20 w-full max-w-[1040px] overflow-hidden rounded-[2rem] px-4 py-12 sm:mt-24 sm:px-8 sm:py-16"
        >
          {/* Soft brand wash */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(134,122,255,0.18) 0%, rgba(244,240,255,0.65) 40%, transparent 75%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 top-24 -z-10 h-56 w-56 rounded-full blur-3xl"
            style={{ background: "rgba(167,139,250,0.2)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 bottom-32 -z-10 h-64 w-64 rounded-full blur-3xl"
            style={{ background: "rgba(134,122,255,0.14)" }}
          />

          <div className="flex flex-col items-center text-center">
            <p
              className={`font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-none tracking-tight text-ink ${
                showExecutionPhone ? "love-reveal love-reveal-1" : "love-hidden"
              }`}
            >
              Aspirant Love
            </p>
            <p
              className={`mt-3 max-w-xl font-body text-sm leading-relaxed text-ink-muted sm:text-base ${
                showExecutionPhone ? "love-reveal love-reveal-2" : "love-hidden"
              }`}
            >
              A growing community of serious aspirants preparing together —
              across cities, towns, and pin codes.
            </p>

            {/* Dual metric panels */}
            <div
              className={`mt-10 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 ${
                showExecutionPhone ? "love-reveal love-reveal-3" : "love-hidden"
              }`}
            >
              <div className="relative overflow-hidden rounded-3xl border border-brand/15 bg-white/80 px-6 py-8 shadow-[0_18px_50px_rgba(60,50,160,0.08)] backdrop-blur-sm">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand/10"
                />
                <p
                  className={`font-display text-[clamp(2.75rem,8vw,4.25rem)] font-bold leading-none tracking-[-0.03em] text-brand ${
                    showExecutionPhone ? "love-counter-pop" : ""
                  }`}
                >
                  {count.toLocaleString("en-IN")}+
                </p>
                <p className="mt-3 font-display text-lg font-semibold text-ink">
                  Active Aspirants
                </p>
                <p className="mt-1 font-body text-sm text-ink-muted">
                  Learning, discussing &amp; progressing daily
                </p>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-brand/15 bg-white/80 px-6 py-8 shadow-[0_18px_50px_rgba(60,50,160,0.08)] backdrop-blur-sm">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-8 -bottom-8 h-28 w-28 rounded-full bg-brand/10"
                />
                <p
                  className={`font-display text-[clamp(2.75rem,8vw,4.25rem)] font-bold leading-none tracking-[-0.03em] text-brand ${
                    showExecutionPhone ? "love-counter-pop" : ""
                  }`}
                  style={{ animationDelay: "120ms" }}
                >
                  {pinCodeCount.toLocaleString("en-IN")}+
                </p>
                <p className="mt-3 font-display text-lg font-semibold text-ink">
                  Pin Codes Covered
                </p>
                <p className="mt-1 font-body text-sm text-ink-muted">
                  Pan-India reach, one focused community
                </p>
              </div>
            </div>

            {/* Community avatars + rating */}
            <div
              className={`mt-8 flex w-full max-w-3xl flex-col items-center justify-between gap-5 rounded-3xl border border-box-border bg-white/70 px-5 py-5 backdrop-blur-sm sm:flex-row sm:px-7 ${
                showExecutionPhone ? "love-reveal love-reveal-4" : "love-hidden"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[
                    "/indian images person/pexels-ketut-subiyanto-4307869 1.png",
                    "/indian images person/pexels-wanderinglenses-19958868 1.png",
                    "/indian images person/atul-kumar-8OikdXQa1vE-unsplash 1.png",
                    "/indian images person/usman-yousaf-yIOViGQmjJ4-unsplash 1.png",
                    "/indian images person/pexels-mouli-ghosh-615183603-17394327 1.png",
                  ].map((src, i) => (
                    <div
                      key={src}
                      className={`relative h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-brand-soft shadow-sm ${
                        showExecutionPhone ? "love-avatar-pop" : "opacity-0"
                      }`}
                      style={{ animationDelay: `${500 + i * 90}ms`, zIndex: 5 - i }}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                  <div
                    className={`relative z-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-brand font-display text-xs font-bold text-white shadow-sm ${
                      showExecutionPhone ? "love-avatar-pop" : "opacity-0"
                    }`}
                    style={{ animationDelay: "950ms" }}
                  >
                    +50k
                  </div>
                </div>
                <p className="hidden text-left font-body text-sm font-medium text-ink-muted sm:block">
                  Joined by aspirants
                  <br />
                  across India
                </p>
              </div>

              <div className="flex flex-col items-center gap-1 sm:items-end">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={showExecutionPhone ? "love-star-pop" : "opacity-0"}
                        style={{ animationDelay: `${620 + i * 100}ms` }}
                      >
                        <PurpleStar />
                      </span>
                    ))}
                  </div>
                  <span className="font-display text-lg font-bold text-ink">4.8/5</span>
                </div>
                <p className="font-body text-sm font-medium text-ink-muted">
                  App Store &amp; Play Store
                </p>
              </div>
            </div>

            {/* Dense proof chips */}
            <div className="mt-7 grid w-full max-w-3xl grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {[
                "Free Mentorship",
                "Doubt Solving",
                "Trusted Resources",
                "Peer Discussions",
                "Live Quizzes",
                "Exam Focused",
              ].map((label, i) => (
                <span
                  key={label}
                  className={`inline-flex items-center justify-center rounded-2xl border border-brand/15 bg-white/80 px-3 py-3 text-center font-body text-xs font-semibold tracking-tight text-brand shadow-[0_8px_24px_rgba(60,50,160,0.05)] sm:px-4 sm:text-sm ${
                    showExecutionPhone ? "love-pill-in" : "love-hidden"
                  }`}
                  style={{ animationDelay: `${780 + i * 90}ms` }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Unified Responsive CTA Block */}
          <div className="mt-14 w-full text-center sm:mt-16">
            <h2 className="font-display text-2xl font-bold tracking-tight leading-tight text-ink sm:text-4xl">
              Transform Your Prep Journey
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] font-body text-sm font-normal leading-relaxed text-ink-muted sm:mt-4 sm:text-lg">
              Join Thousands Of Serious Aspirants Who Use Aspirant Adda To Solve
              Doubts, Track Progress, And Move Closer To Selection Every Single
              Day.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button
                variant="primary"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="!px-7 !py-3.5 min-w-[200px] text-base font-bold shadow-[0_4px_14px_rgba(134,122,255,0.25)] hover:scale-105 transition-transform"
              >
                <PlaystoreIcon className="h-5 w-5" />
                Play Store
              </Button>
              <Button
                variant="outline"
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="!px-7 !py-3.5 min-w-[200px] text-base font-bold hover:scale-105 transition-transform"
              >
                <AppleIcon className="h-5 w-5" />
                App Store
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Global Testimonial Animation Styles */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes marquee-testimonials {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 0.75rem)); }
        }

        .animate-marquee-testimonials {
          animation: marquee-testimonials 45s linear infinite;
        }

        .animate-marquee-testimonials:hover,
        .animate-marquee-testimonials:active,
        .animate-marquee-testimonials:focus {
          animation-play-state: paused;
        }

        .love-hidden {
          opacity: 0;
          transform: translateY(18px) scale(0.96);
        }

        @keyframes loveReveal {
          from { opacity: 0; transform: translateY(18px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        .love-reveal {
          animation: loveReveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .love-reveal-1 { animation-delay: 40ms; }
        .love-reveal-2 { animation-delay: 140ms; }
        .love-reveal-3 { animation-delay: 220ms; }
        .love-reveal-4 { animation-delay: 320ms; }

        @keyframes loveCounterPop {
          0% { opacity: 0; transform: scale(0.72); filter: blur(6px); }
          60% { opacity: 1; transform: scale(1.05); filter: blur(0); }
          100% { opacity: 1; transform: scale(1); }
        }

        .love-counter-pop {
          animation: loveCounterPop 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes loveStarPop {
          0% { opacity: 0; transform: scale(0.2) rotate(-28deg); }
          70% { opacity: 1; transform: scale(1.25) rotate(6deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }

        .love-star-pop {
          display: inline-flex;
          animation: loveStarPop 0.55s cubic-bezier(0.34, 1.4, 0.64, 1) both;
        }

        @keyframes loveAvatarPop {
          0% { opacity: 0; transform: scale(0.5) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }

        .love-avatar-pop {
          animation: loveAvatarPop 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes lovePillIn {
          0% { opacity: 0; transform: translateY(14px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        .love-pill-in {
          animation: lovePillIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .love-reveal,
          .love-counter-pop,
          .love-star-pop,
          .love-avatar-pop,
          .love-pill-in {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
          }
        }
      `,
        }}
      />
    </section>
  );
};
