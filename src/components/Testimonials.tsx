"use client";
import { useId } from "react";

const testimonials = [
  { quote: "Their schedule discipline and commissioning expertise were pivotal to a successful grid sync.", author: "VP, Generation Utility" },
  { quote: "A partner that navigates complexity with clarity. Contracts, permits, and vendors—handled.", author: "COO, Logistics Operator" },
  { quote: "We saw measurable cost savings through their procurement strategies.", author: "Head of Projects, Industrial" }
];


export function Testimonials() {
  const quoteId = useId();
  return (
    <section id="testimonials" className="section bg-gray-50">
      <div className="container">
        <h2 className="section-title">What clients say</h2>
        <p className="section-subtitle">We build long‑term partnerships grounded in delivery.</p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <blockquote aria-describedby={quoteId} className="text-gray-800">
                “{t.quote}”
              </blockquote>
              <figcaption id={quoteId} className="mt-4 text-sm text-gray-600">
                — {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
