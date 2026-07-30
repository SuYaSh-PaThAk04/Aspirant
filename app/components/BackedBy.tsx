/**
 * BackedBy
 * Partner/backer logos beneath the hero section.
 */
import Image from "next/image";

export default function BackedBy() {
  return (
    <div className="relative z-20 w-full flex flex-col items-center justify-center bg-white pb-8 pt-12 sm:pt-14">
      <span className="mb-4 text-sm font-extrabold uppercase tracking-[0.2em] text-brand md:text-base">
        Backed By
      </span>
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-12 px-6 max-w-full">
        <div className="flex justify-center scale-90 sm:scale-100 origin-center transition-transform">
          <Image
            src="/backed-by/image 54.png"
            alt="DPIIT Logo"
            width={160}
            height={38}
            className="object-contain h-8 w-auto"
          />
        </div>
        <div className="flex justify-center scale-90 sm:scale-100 origin-center transition-transform">
          <Image
            src="/backed-by/image 55.png"
            alt="Tides Logo"
            width={150}
            height={38}
            className="object-contain h-8 w-auto"
          />
        </div>
        <div className="flex justify-center scale-90 sm:scale-100 origin-center transition-transform">
          <Image
            src="/backed-by/image 56.png"
            alt="Startup Haryana Logo"
            width={145}
            height={38}
            className="object-contain h-8 w-auto"
          />
        </div>
      </div>
    </div>
  );
}
