"use client";

import { Marquee } from "@/components/ui/marquee";
import { techStack } from "@/data/tech-stack";

export function TechMarquee() {
  return (
    <div role="region" aria-label="Tech stack">
      <Marquee speed="slow" className="py-3">
        {techStack.map(({ name, Icon }) => (
          <span
            key={name}
            className="inline-flex items-center gap-2.5 whitespace-nowrap text-foreground/75 transition-colors hover:text-foreground"
          >
            <Icon
              className="shrink-0 text-xl text-primary md:text-2xl"
              aria-hidden
            />
            <span className="font-mono text-[0.8125rem] tracking-wide md:text-sm">
              {name}
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
