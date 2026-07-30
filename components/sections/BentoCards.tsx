/**
 * BentoCards
 * Reusable bento grid card variants: FeatureCard, BentoCardHorizontal,
 * BentoCardVertical, and CoursesBentoCard. Each provides a distinct
 * layout for the homepage feature showcase grid.
 */
import React from "react";
import { BentoAnimation } from "@/components/animations/BentoAnimation";
import { PipelineAnimation } from "@/components/animations/PipelineAnimation";

interface FeatureCardProps {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

interface BentoCardHorizontalProps {
  title: string;
  description: string;
}

interface BentoCardVerticalProps {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

interface CoursesBentoCardProps {
  title: string;
  subtitle: string;
  description: string;
}

export function FeatureCard({
  title,
  subtitle,
  description,
  icon,
}: FeatureCardProps) {
  return (
    <div className="w-full min-h-[400px] lg:h-[400px] bg-box-bg rounded-[32px] p-6 md:p-8 border border-box-border flex flex-col justify-between relative overflow-hidden">
      <div>
        <h3 className="font-bold text-lg text-brand tracking-tight">
          {title}
        </h3>
        <h4 className="mt-1 text-sm font-normal tracking-wide text-brand  uppercase">
          {subtitle}
        </h4>
        <p className="mt-4 text-base text-grey-1 leading-relaxed max-w-[320px]">
          {description}
        </p>
      </div>

      {/* Visual Graphic bottom right aligned */}
      <div className="flex justify-end items-end mt-4 self-end z-10">
        {icon}
      </div>
    </div>
  );
}

export function BentoCardHorizontal({
  title,
  description,
}: BentoCardHorizontalProps) {
  return (
    <div className="w-full min-h-[720px] md:h-[824px] md:min-h-[824px] md:max-h-[824px] lg:h-[824px] lg:max-h-[824px] lg:row-span-2 bg-box-bg rounded-[32px] p-6 md:p-8 border border-box-border flex flex-col justify-between items-start overflow-hidden">
      <div className="w-full">
        <h3 className="font-bold text-2xl text-brand tracking-tight">
          {title}
        </h3>
      </div>

      {/* Centered Graphic Vector Area */}
      <div className="w-full flex items-center justify-center flex-1 h-[550px] md:h-[550px] relative">
        <PipelineAnimation />
      </div>

      <div className="w-full mt-auto">
        <p className="text-grey-1 text-left text-base leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export function BentoCardVertical({
  title,
  subtitle,
  description,
  icon,
}: BentoCardVerticalProps) {
  return (
    /* Hard-locked to exactly match the horizontal card height context at the tablet breakpoint (md:h-[824px]) */
    <div className="w-full min-h-[500px] md:h-[824px] md:min-h-[824px] md:max-h-[824px] lg:h-[400px] lg:min-h-[400px] lg:max-h-[400px] md:col-span-1 lg:col-span-2 bg-box-bg rounded-[32px] p-6 md:p-8 border border-box-border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 overflow-hidden">
      {/* Text & Image Content Context Wrapper Flow */}
      <div className="flex flex-col justify-between items-start w-full h-full lg:min-h-0 lg:h-full lg:flex-1 gap-6 lg:gap-4">
        {/* Top Section: Headers */}
        <div className="w-full flex-none">
          <h3 className="text-2xl font-bold text-brand tracking-tight text-left">
            {title}
          </h3>
          <h4 className="mt-1 text-sm font-normal text-brand uppercase tracking-wide text-left">
            {subtitle}
          </h4>
        </div>

        {/* Middle Section: Phone Graphic & Badge (Mobile & Tablet Viewports Only) */}
        {/* flex-1 and my-auto center this section perfectly inside the vertical space */}
        <div className="flex flex-col items-center justify-center w-full flex-1 my-auto gap-6 lg:hidden">
          <div className="scale-100 md:scale-110 transition-transform w-[160px] h-[160px] flex items-center justify-center relative overflow-visible">
            {icon}
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-box-border shadow-sm">
            <span className="text-sm text-orange-500">⚡</span>
            <span className="text-xs font-semibold text-grey-1 tracking-wide uppercase">
              Revise To Retain
            </span>
          </div>
        </div>

        {/* Bottom Section: Description Paragraph */}
        <div className="w-full mt-auto flex-none">
          <p className="text-base text-grey-1 leading-relaxed text-left max-w-full lg:max-w-[380px]">
            {description}
          </p>
        </div>
      </div>

      {/* Desktop Only Side Panel Content Canvas */}
      <div className="hidden lg:flex flex-col items-center justify-between h-full py-2 min-w-[220px] w-auto flex-none">
        <div className="flex-1 flex items-center justify-center scale-110 w-[160px] h-[160px] relative overflow-visible">
          {icon}
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-box-border shadow-sm mt-2">
          <span className="text-sm text-orange-500">⚡</span>
          <span className="text-xs font-semibold text-grey-1 tracking-wide uppercase">
            Revise To Retain
          </span>
        </div>
      </div>
    </div>
  );
}

export function CoursesBentoCard({
  title,
  subtitle,
  description,
}: CoursesBentoCardProps) {
  return (
    <div className="w-full min-h-[480px] md:min-h-[380px] lg:h-[400px] lg:min-h-[400px] lg:max-h-[400px] md:col-span-2 lg:col-span-3 bg-box-bg rounded-[32px] p-6 md:p-10 border border-box-border flex flex-col md:flex-row items-stretch justify-between overflow-hidden gap-8">
      {/* Left Box Split: Text Content Area */}
      <div className="flex flex-col justify-between h-full w-full md:flex-1 gap-6">
        <div>
          <span className="text-xs font-medium text-brand tracking-wider uppercase block mb-1">
            Verified Exam Sources & Resources
          </span>
          <h3 className="text-3xl font-bold text-brand tracking-tight uppercase">
            {title}
          </h3>
          <h4 className="text-base font-normal text-brand tracking-wide uppercase mt-0.5">
            {subtitle}
          </h4>
        </div>

        <p className="text-base text-grey-1 leading-relaxed max-w-md md:max-w-sm lg:max-w-none">
          {description}
        </p>
      </div>

      {/* Right Box Split: Clean Bottom-Centered Icon Area */}
      <div className="w-full md:flex-1 h-[240px] md:h-full flex items-center justify-center md:items-end md:justify-center">
        <div className="transform scale-110 md:scale-125 lg:scale-135 origin-bottom w-full max-w-[250px] aspect-square flex items-center justify-center">
          <BentoAnimation />
        </div>
      </div>
    </div>
  );
}
