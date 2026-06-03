"use client";

import Image from "next/image";
import { Shield, Truck, Leaf, Smile } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig } from "@/lib/site-config";

const badges = [
  { icon: Shield, label: "Fully Insured" },
  { icon: Truck, label: "Austin Local" },
  { icon: Leaf, label: "Green Disposal" },
  { icon: Smile, label: "100% Happy" },
];

export function Guarantee() {
  return (
    <Section bg="green" className="relative overflow-hidden">
      {/* Halftone overlay */}
      <div className="absolute inset-0 halftone pointer-events-none" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left — Rocky tipping cap */}
          <FadeIn direction="left">
            <div className="relative w-full aspect-square max-w-sm mx-auto">
              <Image
                src="/images/home/rocky-tipping-cap.webp"
                alt="Rocky the Raccoon tipping his cap"
                fill
                className="object-contain"
              />
            </div>
          </FadeIn>

          {/* Right — guarantee text + badges */}
          <FadeIn direction="right" delay={0.15}>
            <h2 className="font-headline text-4xl md:text-5xl text-dark mb-4">
              {siteConfig.guarantee}
            </h2>
            <p className="text-dark text-lg mb-8 max-w-lg">
              {siteConfig.guaranteeText}
            </p>

            <Stagger className="grid grid-cols-2 gap-4">
              {badges.map((badge) => (
                <StaggerItem key={badge.label}>
                  <div className="flex items-center gap-3 bg-white/60 border-comic rounded-[var(--radius-comic)] px-4 py-3">
                    <badge.icon className="w-6 h-6 text-dark shrink-0" />
                    <span className="font-bold text-dark text-sm">
                      {badge.label}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
