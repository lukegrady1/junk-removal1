"use client";

import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const images = [
  {
    src: "/images/home/garage-beforeafter.webp",
    alt: "Before and after garage cleanout",
    rotation: "-rotate-2",
  },
  {
    src: "/images/home/junk-truck.webp",
    alt: "Junk removal truck in Austin neighborhood",
    rotation: "rotate-0",
  },
  {
    src: "/images/home/specialist-tipping-cap.webp",
    alt: "Junk removal specialist greeting customer",
    rotation: "rotate-2",
  },
];

export function GalleryPreview() {
  return (
    <Section bg="white">
      <Container>
        <FadeIn>
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-headline text-4xl md:text-5xl text-dark">
              The Hall of Junk
            </h2>
            <Link
              href="/gallery"
              className="font-bold text-dark underline underline-offset-4 hover:text-green-dark text-lg"
            >
              See the loot &rarr;
            </Link>
          </div>
        </FadeIn>

        <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {images.map((img) => (
            <StaggerItem key={img.src} className={img.rotation}>
              <div className="border-comic rounded-[var(--radius-comic)] shadow-comic overflow-hidden">
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
