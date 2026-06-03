"use client";

import { Star } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const testimonials = [
  {
    quote:
      "Trash Pandas cleared out my garage in under an hour. Rocky even high-fived my kid! Professional, fast, and actually fun.",
    name: "Becca",
    location: "South Austin",
  },
  {
    quote:
      "I was worried about the price, but their flat rate was way lower than the big guys. No surprises, just a clean backyard.",
    name: "Marcus",
    location: "Cedar Park",
  },
];

function Stars() {
  return (
    <div className="flex gap-1 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-5 h-5 fill-green text-green"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section bg="cream">
      <Container>
        <FadeIn>
          <h2 className="font-headline text-4xl md:text-5xl text-dark mb-12 text-center">
            What the Neighbors Say
          </h2>
        </FadeIn>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              {/* Speech bubble */}
              <div className="relative bg-cream border-comic rounded-[var(--radius-comic)] shadow-comic-sm p-8">
                <Stars />
                <blockquote className="text-dark text-base leading-relaxed mb-4">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <p className="font-bold text-dark">
                  &mdash; {t.name},{" "}
                  <span className="font-normal text-dark-light">
                    {t.location}
                  </span>
                </p>

                {/* Speech bubble tail */}
                <div
                  className="absolute -bottom-4 left-10 w-0 h-0"
                  style={{
                    borderLeft: "16px solid transparent",
                    borderRight: "16px solid transparent",
                    borderTop: "16px solid #1f2937",
                  }}
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-[10px] left-[42px] w-0 h-0"
                  style={{
                    borderLeft: "12px solid transparent",
                    borderRight: "12px solid transparent",
                    borderTop: "12px solid #fffbeb",
                  }}
                  aria-hidden="true"
                />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
