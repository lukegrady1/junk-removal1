"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { siteConfig } from "@/lib/site-config";

export function FinalCTA() {
  return (
    <Section bg="dark">
      <Container>
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left — Rocky waving */}
          <FadeIn direction="left" className="shrink-0">
            <div className="relative w-40 h-40 md:w-56 md:h-56">
              <Image
                src="/images/mascot/rocky-waving.webp"
                alt="Rocky the Raccoon waving goodbye"
                fill
                className="object-contain"
              />
            </div>
          </FadeIn>

          {/* Center — CTA content */}
          <FadeIn direction="up" delay={0.15} className="text-center md:text-left flex-1">
            <h2 className="font-headline text-4xl md:text-5xl text-cream mb-6">
              Ready to clear the clutter?
            </h2>
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-4">
              <Button variant="primary" href="/contact">
                Junk be gone
              </Button>
            </div>
            <p className="mt-4 text-sm text-cream/80">
              Or call {siteConfig.mascotName} at{" "}
              <a
                href={siteConfig.phoneHref}
                className="font-bold text-cream underline underline-offset-2 hover:text-green"
              >
                {siteConfig.phone}
              </a>
            </p>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
