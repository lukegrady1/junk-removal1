"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/Button";

const inputClasses =
  "w-full px-5 py-3 bg-white border-3 border-dark rounded-[var(--radius-comic)] font-body focus:outline-none focus:ring-2 focus:ring-green focus:border-green";

const services = [
  "Residential Hauling",
  "Commercial Cleanup",
  "Electronic Waste",
  "Estate Cleanouts",
  "Just a bunch of random junk",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Form submitted:", data);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <p className="font-headline text-2xl text-dark">
          Thanks! Rocky will be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block font-bold text-dark mb-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="John Raccoon"
          required
          className={inputClasses}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block font-bold text-dark mb-1">
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="512-000-0000"
          className={inputClasses}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block font-bold text-dark mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="rocky@trashpandas.com"
          required
          className={inputClasses}
        />
      </div>

      {/* Service Needed */}
      <div>
        <label htmlFor="service" className="block font-bold text-dark mb-1">
          Service Needed
        </label>
        <div className="relative">
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className={`${inputClasses} appearance-none pr-12`}
          >
            <option value="" disabled>
              Select a service...
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {/* Custom chevron */}
          <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
            <svg
              className="w-5 h-5 text-dark"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block font-bold text-dark mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us what we're hauling away..."
          className={inputClasses}
        />
      </div>

      <Button type="submit" variant="primary" className="w-full">
        Junk be gone
      </Button>
    </form>
  );
}
