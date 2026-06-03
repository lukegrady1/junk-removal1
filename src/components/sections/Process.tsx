"use client";

import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const steps = [
  {
    number: 1,
    title: "Point",
    description: "Show us what needs to go. We'll handle the rest.",
  },
  {
    number: 2,
    title: "Price",
    description: "We give you a firm, all-in quote on the spot.",
  },
  {
    number: 3,
    title: "Haul",
    description: "Our crew loads it up and does the heavy lifting.",
  },
  {
    number: 4,
    title: "Sparkle",
    description: "We sweep up the debris and leave it looking fresh.",
  },
];

export function Process() {
  return (
    <Section bg="cream">
      <Container>
        <FadeIn>
          <h2 className="font-headline text-4xl md:text-5xl text-dark mb-14 text-center">
            Easy as 1-2-3 (and 4)
          </h2>
        </FadeIn>

        <Stagger className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {/* Dashed connector line (desktop only) */}
          <div
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] border-t-4 border-dashed border-dark"
            aria-hidden="true"
          />

          {steps.map((step) => (
            <StaggerItem key={step.number} className="relative text-center">
              {/* Numbered circle */}
              <div className="relative z-10 mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green border-comic shadow-comic-sm">
                <span className="font-headline text-3xl text-dark">
                  {step.number}
                </span>
              </div>

              <h3 className="font-headline text-xl mb-2">{step.title}</h3>
              <p className="text-dark-light text-sm max-w-[220px] mx-auto">
                {step.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
