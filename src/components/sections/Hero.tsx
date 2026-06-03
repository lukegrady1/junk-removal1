"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <Section bg="cream" className="pt-32 md:pt-40 pb-16 md:pb-24">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left column */}
          <FadeIn direction="left">
            <h1 className="font-headline text-5xl md:text-6xl text-dark leading-tight mb-6">
              We eat your junk for breakfast.
            </h1>
            <p className="text-lg md:text-xl text-dark-light mb-8 max-w-lg">
              Friendly, flat-priced junk removal that makes your clutter
              disappear, fast.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button variant="primary" href="/contact">
                Junk be gone
              </Button>
            </div>
            <p className="mt-4 text-sm text-dark-light">
              Or call {siteConfig.mascotName} at{" "}
              <a
                href={siteConfig.phoneHref}
                className="font-bold text-dark underline underline-offset-2 hover:text-green-dark"
              >
                {siteConfig.phone}
              </a>
            </p>
          </FadeIn>

          {/* Right column — Rocky mascot */}
          <FadeIn direction="right" delay={0.2}>
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <Image
                src="/images/home/rocky-hero.webp"
                alt="Rocky the Raccoon mascot carrying a box"
                fill
                className="object-contain"
                priority
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
