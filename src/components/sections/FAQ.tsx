"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/cn";

const faqs = [
  {
    question: "How do your prices work?",
    answer:
      "We charge by the load, not by the pound. We'll give you a firm price before we touch a single item. No surprises here.",
  },
  {
    question: "Do you take old TVs?",
    answer:
      "Yes! We take all electronics, including those old heavy CRT televisions. We ensure they are recycled responsibly.",
  },
  {
    question: "Are you licensed?",
    answer:
      "Absolutely. We are fully licensed and insured in the state of Texas to handle residential and commercial removal.",
  },
  {
    question: "Where does the junk go?",
    answer:
      "First stop: Donation centers. Second stop: Recycling plants. Last resort: The landfill. We aim for 80% diversion.",
  },
  {
    question: "Same-day service?",
    answer:
      "If you call before noon, we can usually get to you the same day. Rocky is fast like that!",
  },
];

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-comic rounded-[var(--radius-comic)] bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-headline text-lg pr-4">{question}</span>
        <ChevronDown
          className={cn(
            "w-6 h-6 shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          open ? "max-h-96 pb-5 md:pb-6" : "max-h-0"
        )}
      >
        <p className="px-5 md:px-6 text-dark-light leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <Section bg="cream">
      <Container className="max-w-3xl">
        <FadeIn>
          <h2 className="font-headline text-4xl md:text-5xl text-dark mb-12 text-center">
            The Deets
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
