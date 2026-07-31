import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { Footer } from "@/components/layouts/Footer";
import { WhatsAppFloat } from "@/components/marketing/WhatsAppFloat";

export const metadata: Metadata = {
  title: "About Us – Aspirant Adda",
  description:
    "Learn more about Aspirant Adda's mission to connect aspirants across India through community-driven learning for UPSC and competitive exams.",
  alternates: {
    canonical: "/about",
  },
};

const pillars = [
  {
    title: "Community First",
    description:
      "We believe in the power of community-driven learning where aspirants support each other through their preparation journey.",
  },
  {
    title: "Excellence",
    description:
      "We strive to provide the best platform for meaningful discussions, doubt-solving, and knowledge exchange.",
  },
];

const standFor = [
  "Our mission is to connect aspirants across India through meaningful discussions, doubt-solving, and knowledge exchange.",
  "We believe that collaborative learning and community-driven support can enhance your exam journey and boost your confidence.",
  "With features like 1:1 doubt solving, debate rooms, study pods, and topic-specific communities, Aspirant Adda empowers you to prepare smarter.",
  "We are not just a platform — we are a movement where learning becomes social, fun, and impactful.",
  "Whether you're studying in Delhi or a small town in Bihar, you're not alone — Aspirant Adda bridges the gap.",
  "We are committed to maintaining a positive, authentic, and value-driven space where every aspirant finds a voice.",
  "Join us and be part of a new way of preparation — by the aspirants, for the aspirants.",
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white font-body text-ink">
      <Navbar variant="page" />

      <main>
        {/* Hero */}
        <section
          className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
          style={{
            background:
              "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 45%, #c7d2fe 100%)",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full blur-3xl"
            style={{ background: "rgba(79,70,229,0.18)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 top-0 h-64 w-64 rounded-full blur-3xl"
            style={{ background: "rgba(129,140,248,0.28)" }}
          />

          <div className="relative mx-auto max-w-[1100px] px-6 text-center lg:px-8">
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#4f46e5] sm:text-sm">
              Our story
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              About{" "}
              <span className="text-[#4f46e5]">Us</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl font-body text-base leading-relaxed text-ink/65 sm:text-lg lg:text-xl">
              Learn more about our mission to connect aspirants across India
              through community-driven learning.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Our <span className="text-[#4f46e5]">Mission</span>
                </h2>
                <p className="mt-5 font-body text-base leading-relaxed text-ink/70 sm:text-lg">
                  Aspirant Adda is India&apos;s first peer-to-peer learning
                  community designed exclusively for UPSC and other competitive
                  exam aspirants. We bridge the gap between aspirants across the
                  country, creating a supportive ecosystem for collaborative
                  learning.
                </p>
              </div>

              <div
                className="relative flex min-h-[240px] items-center justify-center overflow-hidden rounded-[1.75rem] sm:min-h-[280px]"
                style={{
                  background:
                    "linear-gradient(145deg, #eef2ff 0%, #c7d2fe 50%, #818cf8 100%)",
                }}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.55), transparent 55%)",
                  }}
                />
                <p className="relative z-10 max-w-[220px] text-center font-display text-2xl font-bold leading-snug text-[#1e1b4b] sm:text-3xl">
                  By aspirants,
                  <br />
                  for aspirants.
                </p>
              </div>
            </div>

            {/* Pillars */}
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="rounded-[1.5rem] border border-[#4f46e5]/12 bg-[#f8f9ff] p-7 sm:p-8"
                >
                  <span className="font-display text-sm font-bold tracking-wide text-[#4f46e5]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 font-body text-[0.95rem] leading-relaxed text-ink/65">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* What we stand for */}
            <div className="mt-16 rounded-[1.75rem] border border-[#4f46e5]/10 bg-[#f8f9ff] p-7 sm:p-10 lg:p-12">
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                What We Stand For
              </h3>
              <div className="mt-6 space-y-4">
                {standFor.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-body text-[0.95rem] leading-relaxed text-ink/70 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-16 text-center">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Ready to prepare with your community?
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-body text-sm text-ink/60 sm:text-base">
                Join thousands of aspirants already solving doubts, sharing
                strategies, and moving closer to selection together.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full bg-[#4f46e5] px-7 py-3 font-body text-sm font-semibold text-white transition-transform hover:scale-[1.03] hover:bg-[#4338ca]"
                >
                  Back to Home
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#4f46e5]/35 bg-white px-7 py-3 font-body text-sm font-semibold text-[#4f46e5] transition-colors hover:border-[#4f46e5] hover:bg-[#eef2ff]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppFloat />
      <Footer />
    </div>
  );
}
