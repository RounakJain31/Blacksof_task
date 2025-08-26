"use client";
import Image from "next/image";
import { useState } from "react";

const items = [
  { id: 1, title: "Combined Cycle Power Plant", img: "https://images.unsplash.com/photo-1565631804492-7762f76f936f?w=1200&q=60&auto=format&fit=crop" },
  { id: 2, title: "Urban Metro Expansion", img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=60&auto=format&fit=crop" },
  { id: 3, title: "Green Hydrogen Pilot", img: "https://images.unsplash.com/photo-1581093588401-16f8d973804c?w=1200&q=60&auto=format&fit=crop" },
  { id: 4, title: "Deep‑water Container Terminal", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=60&auto=format&fit=crop" }
];

export function Projects() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Selected projects</h2>
        <p className="section-subtitle">A snapshot of complex, multi‑stakeholder projects we’ve led.</p>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((p) => (
            <button
              key={p.id}
              onMouseEnter={() => setActive(p.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(p.id)}
              onBlur={() => setActive(null)}
              className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <p className="font-semibold">{p.title}</p>
                <p className="text-xs text-gray-600 mt-1">View details</p>
              </div>
              <div aria-hidden className={"absolute inset-0 bg-black/30 transition-opacity " + (active === p.id ? "opacity-100" : "opacity-0")} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
