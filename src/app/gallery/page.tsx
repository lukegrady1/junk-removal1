"use client";

import { useState } from "react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";

const tabs = ["All Action", "Cleanouts", "Furniture", "Construction", "Yard"] as const;
type Tab = (typeof tabs)[number];

interface GalleryImage {
  src: string;
  alt: string;
  rotation?: string;
  aspect?: string;
}

interface GalleryGroup {
  title: string;
  categories: Tab[];
  images: GalleryImage[];
}

const galleryGroups: GalleryGroup[] = [
  {
    title: "Cleanouts",
    categories: ["Cleanouts"],
    images: [
      {
        src: "/images/gallery/garage-cleanout.webp",
        alt: "Garage Cleanout",
        rotation: "rotate-[-1deg]",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/gallery/attic-cleanout.webp",
        alt: "Attic Cleanout",
        rotation: "rotate-[1deg]",
        aspect: "aspect-square",
      },
      {
        src: "/images/gallery/basement-trash.webp",
        alt: "Basement Trash",
        rotation: "rotate-[1deg]",
        aspect: "aspect-square",
      },
      {
        src: "/images/gallery/house-cleanout.webp",
        alt: "House Cleanout",
        rotation: "rotate-[-1deg]",
        aspect: "aspect-[4/3]",
      },
    ],
  },
  {
    title: "Furniture",
    categories: ["Furniture"],
    images: [
      {
        src: "/images/gallery/old-sofa.webp",
        alt: "Old Sofa Removal",
        rotation: "rotate-[1deg]",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/gallery/mattress-removal.webp",
        alt: "Mattress Removal",
        rotation: "rotate-[-1deg]",
        aspect: "aspect-square",
      },
      {
        src: "/images/gallery/bedroom-set.webp",
        alt: "Bedroom Set",
        rotation: "rotate-[1deg]",
        aspect: "aspect-[4/3]",
      },
    ],
  },
  {
    title: "Construction & Yard",
    categories: ["Construction", "Yard"],
    images: [
      {
        src: "/images/gallery/lumber-debris.webp",
        alt: "Lumber Debris",
        rotation: "rotate-[-1deg]",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/gallery/branch-removal.webp",
        alt: "Branch Removal",
        rotation: "rotate-[1deg]",
        aspect: "aspect-square",
      },
      {
        src: "/images/gallery/roofing-shingles.webp",
        alt: "Roofing Shingles",
        rotation: "rotate-[-1deg]",
        aspect: "aspect-[4/3]",
      },
    ],
  },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<Tab>("All Action");

  const visibleGroups =
    activeTab === "All Action"
      ? galleryGroups
      : galleryGroups.filter((g) =>
          g.categories.includes(activeTab)
        );

  return (
    <>
      {/* Hero */}
      <Section bg="cream" className="pt-32 md:pt-40 pb-12 md:pb-16">
        <Container>
          <FadeIn>
            <h1 className="font-headline text-5xl md:text-6xl text-dark leading-tight mb-4 text-center">
              The Hall of Hauls
            </h1>
            <p className="text-lg md:text-xl text-dark-light max-w-2xl mx-auto text-center">
              See how we turn chaos into clarity. Real trash, real removal, real
              fast. No fluff, just the good stuff.
            </p>
          </FadeIn>
        </Container>
      </Section>

      {/* Filter Tabs */}
      <Section bg="cream" className="py-0 pb-8">
        <Container>
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-2.5 rounded-full border-comic text-sm font-body transition-all duration-150 cursor-pointer",
                    activeTab === tab
                      ? "bg-green text-dark font-bold shadow-comic-sm"
                      : "bg-cream text-dark hover:bg-green/30"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Gallery Groups */}
      <Section bg="white">
        <Container>
          {visibleGroups.map((group) => (
            <div key={group.title} className="mb-16 last:mb-0">
              <FadeIn>
                <h3 className="font-headline text-3xl md:text-4xl text-dark mb-8">
                  {group.title}
                </h3>
              </FadeIn>

              <Stagger className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {group.images.map((img, i) => (
                  <StaggerItem
                    key={img.src}
                    className={cn(
                      img.rotation,
                      /* first image in each group spans 2 cols on desktop for masonry feel */
                      i === 0 && "md:col-span-2 md:row-span-2"
                    )}
                  >
                    <div className="border-comic rounded-[var(--radius-comic)] shadow-comic-sm overflow-hidden">
                      <div
                        className={cn(
                          "relative w-full",
                          i === 0 ? "aspect-[4/3]" : img.aspect || "aspect-[4/3]"
                        )}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          ))}
        </Container>
      </Section>

      {/* CTA Band */}
      <Section bg="green" className="relative overflow-hidden border-t-4 border-dark">
        <div className="halftone absolute inset-0 pointer-events-none" />
        <Container>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <FadeIn direction="left">
              <h2 className="font-headline text-4xl md:text-5xl text-dark mb-4">
                Ready to clear the clutter?
              </h2>
              <p className="text-lg text-dark mb-8 max-w-lg">
                Don&apos;t wait for the raccoons to move in. Get a free quote
                today and let&apos;s get that space back!
              </p>
              <Button variant="secondary" href="/contact">
                Schedule Your Pickup
              </Button>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="relative w-full max-w-xs mx-auto">
                {/* Speech bubble */}
                <div className="absolute -top-14 right-4 bg-white border-comic rounded-[var(--radius-comic)] p-3 z-20 shadow-comic-sm">
                  <p className="font-bold text-dark text-sm whitespace-nowrap">
                    Hi! I&apos;m {siteConfig.mascotName}!
                  </p>
                </div>
                <div className="relative aspect-square">
                  <Image
                    src="/images/mascot/rocky-waving.webp"
                    alt={`${siteConfig.mascotName} the raccoon mascot waving`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
