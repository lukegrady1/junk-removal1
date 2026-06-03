"use client";

import Image from "next/image";
import { DollarSign, Clock, Sparkles, Leaf } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const features = [
  {
    icon: DollarSign,
    title: "Flat pricing",
    description:
      "No hidden fees or 'weight surcharges'. The price we quote is the price you pay.",
  },
  {
    icon: Clock,
    title: "Prompt arrival",
    description:
      "We value your time. We show up when we say we will, every single time.",
  },
  {
    icon: Sparkles,
    title: "Thorough sweep-up",
    description:
      "We don't just haul. We sweep the area clean before we head out.",
  },
  {
    icon: Leaf,
    title: "Eco-friendly disposal",
    description:
      "80% of what we pick up is donated or recycled. We love Austin as much as you do.",
  },
];

export function WhyUs() {
  return (
    <Section bg="white">
      <Container>
        <FadeIn>
          <h2 className="font-headline text-4xl md:text-5xl text-dark mb-12 text-center">
            Why trust the Trash Pandas?
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left — Rocky image */}
          <FadeIn direction="left">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <Image
                src="/images/home/rocky-thumbsup.webp"
                alt="Rocky the Raccoon giving a thumbs up"
                fill
                className="object-contain"
              />
            </div>
          </FadeIn>

          {/* Right — 2x2 feature grid */}
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feature) => (
              <StaggerItem key={feature.title}>
                <Card className="h-full">
                  <feature.icon className="w-8 h-8 text-green mb-3" />
                  <h3 className="font-headline text-lg mb-2">{feature.title}</h3>
                  <p className="text-dark-light text-sm">{feature.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
