import Image from "next/image";
import { Star, StarHalf } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Reviews",
  description: `See what ${siteConfig.serviceArea} residents say about ${siteConfig.businessName}. ${siteConfig.stats.rating} stars from hundreds of happy neighbors.`,
};

interface Review {
  name: string;
  location: string;
  photo: string;
  stars: number;
  halfStar: boolean;
  quote: string;
}

const reviews: Review[] = [
  {
    name: "Leon",
    location: "Buda TX",
    photo: "/images/reviews/leon.webp",
    stars: 5,
    halfStar: false,
    quote:
      "They cleared out my entire garage in under an hour. Rocky\u2019s crew is the real deal.",
  },
  {
    name: "Sarah",
    location: "Central Austin",
    photo: "/images/reviews/sarah.webp",
    stars: 5,
    halfStar: false,
    quote:
      "Professional, punctual, and actually fun to work with. No more junk in the trunk!",
  },
  {
    name: "Tanya",
    location: "Pflugerville TX",
    photo: "/images/reviews/tanya.webp",
    stars: 5,
    halfStar: false,
    quote:
      "If you need stuff gone, call these guys. Tanya was so helpful with the booking!",
  },
  {
    name: "Marcus",
    location: "Round Rock TX",
    photo: "/images/reviews/marcus.webp",
    stars: 4,
    halfStar: true,
    quote:
      "Great price and local. Plus the raccoon logo is the best thing I\u2019ve seen on a truck.",
  },
];

function Stars({ full, half }: { full: number; half: boolean }) {
  return (
    <div className="flex items-center gap-0.5 mb-3">
      {Array.from({ length: full }).map((_, i) => (
        <Star
          key={i}
          className="w-5 h-5 text-amber-400 fill-amber-400"
        />
      ))}
      {half && (
        <StarHalf className="w-5 h-5 text-amber-400 fill-amber-400" />
      )}
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <FadeIn delay={index * 0.1} direction="up">
      <div className="relative pb-6">
        {/* Speech bubble body */}
        <div className="bg-cream border-comic rounded-[var(--radius-comic)] shadow-comic-sm p-6 relative">
          <Stars full={review.stars} half={review.halfStar} />
          <p className="text-dark italic text-lg mb-0">
            &ldquo;{review.quote}&rdquo;
          </p>
          {/* Triangle tail */}
          <div
            className="absolute -bottom-4 left-8 w-0 h-0"
            style={{
              borderLeft: "12px solid transparent",
              borderRight: "12px solid transparent",
              borderTop: "16px solid #1f2937",
            }}
          />
          <div
            className="absolute -bottom-[11px] left-[33px] w-0 h-0"
            style={{
              borderLeft: "10px solid transparent",
              borderRight: "10px solid transparent",
              borderTop: "14px solid #fffbeb",
            }}
          />
        </div>

        {/* Reviewer info */}
        <div className="flex items-center gap-4 mt-6 ml-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-comic flex-shrink-0">
            <Image
              src={review.photo}
              alt={`${review.name} from ${review.location}`}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
          <div>
            <p className="font-bold text-dark">{review.name}</p>
            <p className="text-sm text-dark-light">{review.location}</p>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <Section bg="cream" className="pt-32 md:pt-40 pb-12 md:pb-16 relative overflow-hidden">
        {/* Decorative Rocky accent */}
        <div className="absolute left-0 bottom-0 w-40 md:w-56 opacity-20 pointer-events-none">
          <Image
            src="/images/mascot/rocky-waving.webp"
            alt=""
            width={224}
            height={224}
            className="object-contain"
            aria-hidden="true"
          />
        </div>

        <Container>
          <FadeIn>
            <h1 className="font-headline text-5xl md:text-6xl text-dark leading-tight mb-4 text-center">
              {siteConfig.stats.rating} Stars from Our Neighbors
            </h1>
            <p className="text-lg md:text-xl text-dark-light max-w-2xl mx-auto text-center">
              {siteConfig.serviceArea} loves the Trash Pandas. We clean up the
              clutter so you can keep the weird.
            </p>
          </FadeIn>
        </Container>
      </Section>

      {/* Reviews Grid */}
      <Section bg="white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {reviews.map((review, i) => (
              <ReviewCard key={review.name} review={review} index={i} />
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section bg="dark">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <FadeIn direction="left">
              <h2 className="font-headline text-4xl md:text-5xl text-cream mb-4">
                Ready to clear the clutter?
              </h2>
              <p className="text-lg text-cream/80 mb-8 max-w-lg">
                Our team of pandas is standing by to lift the heavy stuff. Get
                your free quote today and reclaim your space.
              </p>
              <Button variant="primary" href="/contact">
                Get Your Quote
              </Button>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="relative w-full max-w-xs mx-auto aspect-square">
                <Image
                  src="/images/mascot/rocky-waving.webp"
                  alt={`${siteConfig.mascotName} the raccoon mascot waving`}
                  fill
                  className="object-contain"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
