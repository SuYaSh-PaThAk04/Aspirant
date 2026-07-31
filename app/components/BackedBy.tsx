/**
 * BackedBy
 * Partner/backer logos beneath the hero section.
 */
import Image from "next/image";

export default function BackedBy() {
  return (
    <div className="relative z-20 flex w-full flex-col items-center justify-center bg-white pb-12 pt-16 sm:pb-14 sm:pt-20 md:pb-16 md:pt-24">
      <span className="mb-6 text-base font-extrabold uppercase tracking-[0.2em] text-brand sm:mb-8 sm:text-lg md:text-xl">
        Backed By
      </span>
      <div className="flex max-w-full flex-wrap items-center justify-center gap-8 px-6 sm:gap-12 md:gap-16 lg:gap-20">
        <div className="flex justify-center">
          <Image
            src="/backed-by/image 54.png"
            alt="DPIIT Logo"
            width={280}
            height={72}
            className="h-12 w-auto object-contain sm:h-14 md:h-16 lg:h-[4.5rem]"
          />
        </div>
        <div className="flex justify-center">
          <Image
            src="/backed-by/image 55.png"
            alt="Tides Logo"
            width={260}
            height={72}
            className="h-12 w-auto object-contain sm:h-14 md:h-16 lg:h-[4.5rem]"
          />
        </div>
        <div className="flex justify-center">
          <Image
            src="/backed-by/image 56.png"
            alt="Startup Haryana Logo"
            width={250}
            height={72}
            className="h-12 w-auto object-contain sm:h-14 md:h-16 lg:h-[4.5rem]"
          />
        </div>
      </div>
    </div>
  );
}
