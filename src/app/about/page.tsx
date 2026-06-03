import Image from "next/image";
import { DollarSign, Handshake, Leaf } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "About Us",
  description: `Learn the story behind ${siteConfig.businessName} — one truck, a dream, and some hungry raccoons serving ${siteConfig.serviceArea} since ${siteConfig.founded}.`,
};

/* ------------------------------------------------------------------ */
/*  Values data                                                        */
/* ------------------------------------------------------------------ */
const values = [
  {
    icon: DollarSign,
    title: "Honest Pricing",
    body: 'No hidden fees or "weight surprises." We give you a clear quote based on volume before we ever lift a finger.',
  },
  {
    icon: Handshake,
    title: "Respect",
    body: "We treat your home or office like it was our own. We sweep up the crumbs and leave your place looking panda-perfect.",
  },
  {
    icon: Leaf,
    title: "Green Disposal",
    body: "We don\u2019t just dump. We donate, recycle, and repurpose over 60% of what we collect to keep Austin green.",
  },
];

/* ------------------------------------------------------------------ */
/*  Stats data                                                         */
/* ------------------------------------------------------------------ */
const stats = [
  { value: siteConfig.stats.years, label: "Years in ATX" },
  { value: siteConfig.stats.projects, label: "Loads Hauled" },
  { value: siteConfig.stats.towns, label: "Local Towns" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function AboutPage() {
  return (
    <>
      {/* ---- Hero / Origin Story ---- */}
      <Section bg="cream" className="pt-32 md:pt-40">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn direction="up">
              <div className="flex flex-col gap-6">
                <span className="inline-block bg-green text-dark px-4 py-1 rounded-full border-comic font-bold text-sm w-fit">
                  EST. AUSTIN TX
                </span>
                <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl text-dark">
                  One Truck, A Dream, And Some Hungry Raccoons
                </h1>
                <p className="font-body text-lg text-dark/80">
                  It all started in 2018 with a beat-up pickup truck and a
                  simple realization: Austin had plenty of junk, but not enough
                  folks removing it with a smile. We didn&apos;t want to be just
                  another &quot;grime and grease&quot; service. We wanted to
                  bring that local weirdness and neighborly charm to every
                  driveway.
                </p>
                <p className="font-body text-lg text-dark/80">
                  The name? That came after a long day of hauling when we
                  spotted a family of raccoons&mdash;the original junk removal
                  experts&mdash;efficiently &quot;auditing&quot; a bin in South
                  Congress. We figured if they could do it for free, we could do
                  it professionally (and a lot cleaner).
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="relative">
                <div className="relative aspect-[4/3] w-full border-comic rounded-[var(--radius-comic)] overflow-hidden shadow-comic-sm">
                  <Image
                    src="/images/about/founder-crew.webp"
                    alt="Trash Pandas founder and crew"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Rocky mascot accent */}
                <div className="absolute -bottom-8 -right-4 w-28 h-28 md:w-36 md:h-36">
                  <Image
                    src="/images/mascot/rocky-waving.webp"
                    alt={`${siteConfig.mascotName} mascot`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* ---- Stats Bubble Row ---- */}
      <Section bg="white">
        <Container>
          <Stagger className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="flex flex-col items-center justify-center border-comic rounded-[var(--radius-comic)] bg-green p-6 md:p-8 shadow-comic-sm text-center">
                  <span className="font-headline text-4xl md:text-5xl text-dark">
                    {stat.value}
                  </span>
                  <span className="font-body text-sm text-dark/80 mt-1">
                    {stat.label}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ---- Values: The Trash Panda Way ---- */}
      <Section bg="cream">
        <Container>
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-headline text-3xl md:text-5xl text-dark mb-4">
                The Trash Panda Way
              </h2>
              <p className="font-body text-lg text-dark/80">
                We might have a silly name, but we take your space seriously.
                Here is what we stand for.
              </p>
            </div>
          </FadeIn>

          <Stagger className="grid md:grid-cols-3 gap-8">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <StaggerItem key={v.title}>
                  <Card hover className="h-full text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green border-comic mb-4">
                      <Icon className="w-7 h-7 text-dark" />
                    </div>
                    <h3 className="font-headline text-xl mb-2 text-dark">
                      {v.title}
                    </h3>
                    <p className="font-body text-dark/80">{v.body}</p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </Section>

      {/* ---- CTA Band ---- */}
      <Section bg="dark">
        <Container>
          <FadeIn direction="up">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-3xl md:text-5xl text-cream">
                  Ready to Clear the Clutter?
                </h2>
                <p className="font-body text-lg text-cream/80 max-w-lg">
                  Join thousands of Austinites who&apos;ve let Rocky and the
                  crew take care of the heavy lifting.
                </p>
                <div>
                  <Button variant="primary" href="/contact">
                    Schedule My Haul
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
