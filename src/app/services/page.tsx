import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Our Junk Removal Services",
  description: `${siteConfig.businessName} offers full-home cleanouts, furniture removal, construction debris hauling, yard waste pickup, and single-item removal across ${siteConfig.serviceArea}.`,
};

/* ------------------------------------------------------------------ */
/*  Service row data                                                   */
/* ------------------------------------------------------------------ */
const services = [
  {
    title: "Full-home cleanouts",
    body: "Moving out or settling an estate? Our team handles every room from the attic to the basement with professional care and efficiency.",
    image: "/images/services/fullhome-cleanout.webp",
    alt: "Full-home cleanout",
    imagePosition: "left" as const,
  },
  {
    title: "Furniture/Appliance removal",
    body: "Don\u2019t break your back. We haul away old fridges, washers, sofas, and heavy dining tables so you don\u2019t have to lift a finger.",
    image: "/images/services/furniture-removal.webp",
    alt: "Furniture removal",
    imagePosition: "right" as const,
  },
  {
    title: "Construction debris",
    body: "Finished a DIY renovation? We clear out drywall, wood scraps, tiling, and general renovation mess quickly to keep your project moving.",
    image: "/images/services/construction-debris.webp",
    alt: "Construction debris",
    imagePosition: "left" as const,
  },
  {
    title: "Yard waste",
    body: "From fallen branches after a storm to piles of leaves and old garden fencing, we restore your outdoor oasis in no time.",
    image: "/images/services/yard-waste.webp",
    alt: "Yard waste",
    imagePosition: "right" as const,
  },
  {
    title: "Single-item pickup",
    body: "Just have one old mattress or a broken treadmill? No job is too small for our pandas. We\u2019ll swing by and grab it today.",
    image: "/images/services/single-item.webp",
    alt: "Single-item pickup",
    imagePosition: "left" as const,
  },
];

/* ------------------------------------------------------------------ */
/*  Reusable service row                                               */
/* ------------------------------------------------------------------ */
function ServiceRow({
  title,
  body,
  image,
  alt,
  imagePosition,
}: (typeof services)[number]) {
  const imageBlock = (
    <div className="relative aspect-[4/3] w-full border-comic rounded-[var(--radius-comic)] overflow-hidden shadow-comic-sm">
      <Image src={image} alt={alt} fill className="object-cover" />
    </div>
  );

  const textBlock = (
    <div className="flex flex-col justify-center gap-4">
      <h2 className="font-headline text-3xl md:text-4xl text-dark">
        {title}
      </h2>
      <p className="font-body text-lg text-dark/80 max-w-lg">{body}</p>
      <div>
        <Button variant="primary" href="/contact">
          Junk be gone
        </Button>
      </div>
    </div>
  );

  return (
    <FadeIn direction="up">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {imagePosition === "left" ? (
          <>
            {imageBlock}
            {textBlock}
          </>
        ) : (
          <>
            {textBlock}
            {imageBlock}
          </>
        )}
      </div>
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function ServicesPage() {
  return (
    <>
      {/* ---- Hero ---- */}
      <Section bg="cream" className="pt-32 md:pt-40">
        <Container>
          <FadeIn direction="up">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-headline text-4xl md:text-6xl text-dark mb-4">
                Our Junk Removal Services
              </h1>
              <p className="font-body text-lg md:text-xl text-dark/80">
                We take the grime out of your garage and the mess out of your
                life. Simple, fast, and local junk haul-away.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* ---- Service row 1: Full-home cleanouts ---- */}
      <Section bg="cream">
        <Container>
          <ServiceRow {...services[0]} />
        </Container>
      </Section>

      {/* ---- Service row 2: Furniture/Appliance removal ---- */}
      <Section bg="white">
        <Container>
          <ServiceRow {...services[1]} />
        </Container>
      </Section>

      {/* ---- Featured Service Band: Garage/Shed clear-outs ---- */}
      <section className="relative bg-green border-y-4 border-dark py-16 md:py-24 overflow-hidden">
        <div className="halftone" />
        <Container>
          <FadeIn direction="up">
            <div className="relative z-10">
              <span className="inline-block bg-dark text-green px-4 py-1 rounded-full font-bold uppercase text-sm mb-6">
                Featured Service
              </span>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="relative aspect-square max-w-xs mx-auto md:mx-0">
                  <Image
                    src="/images/mascot/rocky-waving.webp"
                    alt={`${siteConfig.mascotName} the Trash Panda mascot`}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <h2 className="font-headline text-3xl md:text-5xl text-dark">
                    Garage/Shed clear-outs
                  </h2>
                  <p className="font-body text-lg text-dark/80 max-w-lg">
                    The ultimate organization reboot. We empty your space
                    entirely so you can finally park that car inside.
                  </p>
                  <div>
                    <Button variant="secondary" href="/contact">
                      BOOK ROCKY NOW
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* ---- Service row 3: Construction debris ---- */}
      <Section bg="cream">
        <Container>
          <ServiceRow {...services[2]} />
        </Container>
      </Section>

      {/* ---- Service row 4: Yard waste ---- */}
      <Section bg="white">
        <Container>
          <ServiceRow {...services[3]} />
        </Container>
      </Section>

      {/* ---- Service row 5: Single-item pickup ---- */}
      <Section bg="cream">
        <Container>
          <ServiceRow {...services[4]} />
        </Container>
      </Section>

      {/* ---- Final CTA Band ---- */}
      <Section bg="dark">
        <Container>
          <FadeIn direction="up">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-3xl md:text-5xl text-cream">
                  Ready to clear the clutter?
                </h2>
                <p className="font-body text-lg text-cream/80 max-w-lg">
                  Give Rocky a shout and let&apos;s get your space back. No
                  mess, no stress, just Trash Pandas.
                </p>
                <div>
                  <Button variant="primary" href="/contact">
                    GET A FREE QUOTE
                  </Button>
                </div>
              </div>
              <div className="relative aspect-square max-w-xs mx-auto md:mx-0 md:ml-auto">
                <Image
                  src="/images/mascot/rocky-waving.webp"
                  alt={`${siteConfig.mascotName} waving`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
