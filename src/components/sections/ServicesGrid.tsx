"use client";

import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const services = [
  {
    title: "Full-home cleanouts",
    description:
      "From attic to basement, we clear out every nook and cranny so you can breathe again.",
    image: "/images/home/cleanout-livingroom.webp",
    large: true,
    link: "/services",
    linkLabel: "Learn more",
  },
  {
    title: "Furniture & Appliances",
    description: "Sofa? Fridge? We handle the heavy lifting.",
    image: "/images/home/furniture-staging.webp",
  },
  {
    title: "Yard & Shed",
    description: "Old brush or that rusty shed? Consider it gone.",
    image: "/images/home/yard-shed.webp",
  },
  {
    title: "Construction",
    description: "Renovation debris cleared without a trace.",
  },
  {
    title: "Single-item",
    description: "Just need one mattress gone? We're on it.",
  },
];

export function ServicesGrid() {
  return (
    <Section bg="cream">
      <Container>
        <FadeIn>
          <h2 className="font-headline text-4xl md:text-5xl text-dark mb-12 text-center">
            What We Haul
          </h2>
        </FadeIn>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <StaggerItem
              key={service.title}
              className={service.large ? "md:col-span-2 md:row-span-2" : ""}
            >
              <div className="border-comic rounded-[var(--radius-comic)] shadow-comic bg-white overflow-hidden h-full flex flex-col">
                {service.image && (
                  <div
                    className={`relative w-full ${service.large ? "h-64 md:h-80" : "h-48"}`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-headline text-xl mb-2">{service.title}</h3>
                  <p className="text-dark-light text-sm flex-1">
                    {service.description}
                  </p>
                  {service.link && (
                    <Link
                      href={service.link}
                      className="inline-block mt-4 font-bold text-dark underline underline-offset-4 hover:text-green-dark"
                    >
                      {service.linkLabel} &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
