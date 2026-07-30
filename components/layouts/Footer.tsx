"use client";

/**
 * Footer
 * Site-wide footer with brand title, social media icon links,
 * quick navigation links to sub-pages, and large decorative "SUCCEED" text.
 */
import React from "react";
import Image from "next/image";
import Link from "next/link";

interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = "" }) => {
  // Utilizing direct public folder string paths to prevent build errors
  const socialLinks = [
    { href: "https://www.facebook.com/aspirantadda", alt: "Facebook", icon: "/logo/Social Icons.svg" },
    { href: "https://x.com/aspirantadda", alt: "X (Twitter)", icon: "/logo/Social Icons-1.svg" },
    { href: "https://www.instagram.com/aspirantadda", alt: "Instagram", icon: "/logo/Social Icons-2.svg" },
    { href: "https://www.linkedin.com/company/aspirantadda", alt: "LinkedIn", icon: "/logo/Social Icons-3.svg" },
  ];

  const quickLinks = [
    { label: "Contact Us", href: "/contact" },
    { label: "About", href: "/about" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditon", href: "/terms" }, // Kept spelling identical to layout mockups
  ];

  return (
    <footer
      className={`relative w-full overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F4F0FF_10%,#D5CCFF_38%,#9D91FA_68%,#776CF2_100%)] text-black ${className}`}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .footer-link-text {
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .footer-link-underline {
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }
        @media (hover: hover) {
          .footer-link:hover .footer-link-text {
            transform: translateY(-2px);
            color: var(--brand);
          }
          .footer-link:hover .footer-link-underline {
            transform: scaleX(1);
          }
        }
        .footer-link:active .footer-link-text,
        .footer-link:focus .footer-link-text {
          color: var(--brand);
        }
        .footer-link:active .footer-link-underline,
        .footer-link:focus .footer-link-underline {
          transform: scaleX(1);
        }
      `}} />
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-16 md:px-12 md:pt-20 lg:px-16 lg:pt-24">
        <div className="flex flex-col items-center text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <p className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink md:text-4xl lg:text-5xl">
              Aspirant
              <br />
              Adda
            </p>
            <div className="mt-6 flex items-center gap-5 md:mt-8">
              {socialLinks.map((social) => (
                <a
                  key={social.alt}
                  href={social.href}
                  aria-label={`Follow Aspirant Adda on ${social.alt}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-transform hover:scale-110 hover:opacity-80"
                >
                  <Image
                    src={social.icon}
                    alt={social.alt}
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain md:h-7 md:w-7"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Quick Links */}
          <ul className="mt-10 flex flex-col items-center space-y-3 md:mt-0 md:items-end md:space-y-4 w-full md:w-auto text-center md:text-right">
            {quickLinks.map((link) => (
              <li key={link.label} className="w-full md:w-auto">
                <Link
                  href={link.href}
                  className="footer-link group relative block w-fit mx-auto md:ml-auto md:mr-0 py-1 text-base font-medium text-black text-center md:text-right"
                >
                  <span className="footer-link-text relative z-10 inline-block">
                    {link.label}
                  </span>
                  <span className="footer-link-underline absolute bottom-0 left-0 h-[2px] w-full origin-center bg-[var(--brand)] md:origin-right" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* =========================================
            MIDDLE: GIANT "SUCCEED" TEXT
        ========================================= */}
        <div className="mt-16 flex w-full justify-center md:mt-24 lg:mt-28">
          <span className="select-none text-center !text-[14vw] sm:!text-[14vw] font-bold uppercase leading-[0.75] tracking-wide text-white/50 lg:!text-[14.371rem] block" role="presentation" aria-hidden="true">
            SUCCEED
          </span>
        </div>
      </div>

      {/* =========================================
          BOTTOM: COPYRIGHT SECTION
      ========================================= */}
      {/* The border-t is applied only on mobile matching the screenshot line */}
      <div className="relative z-10 w-full border-t border-white/40 md:border-transparent">
        <div className="mx-auto flex w-full max-w-[1280px] justify-center pb-6 pt-4 md:pb-8">
          <p className="text-xs text-white/80 md:text-sm">
            © 2025 Aspirant Adda | India
          </p>
        </div>
      </div>
    </footer>
  );
};
