"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  speed?: "slow" | "normal" | "fast";
}

export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  speed = "normal",
}: MarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const speedClass =
    speed === "slow"
      ? "animate-marquee-slow"
      : speed === "fast"
        ? "animate-marquee-fast"
        : "animate-marquee";

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "flex flex-wrap justify-center gap-x-6 gap-y-3",
          className,
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max shrink-0 items-center",
          speedClass,
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        {/* Two identical tracks, each padded by one gap, so -50% loops seamlessly */}
        <div className="flex shrink-0 items-center gap-10 pr-10 md:gap-12 md:pr-12">
          {children}
        </div>
        <div
          className="flex shrink-0 items-center gap-10 pr-10 md:gap-12 md:pr-12"
          aria-hidden
        >
          {children}
        </div>
      </div>
    </div>
  );
}
