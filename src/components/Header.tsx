"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { href: "#industries", label: "Industries" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#partners", label: "Partners" },
  { href: "#contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header role="banner" className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" aria-label="Go to home" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Supreme Group logo" width={120} height={32} priority />
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-gray-700 hover:text-black focus:outline-none focus:ring-2 focus:ring-brand-600 rounded-md px-1 py-1">
              {n.label}
            </a>
          ))}
          <Link href="#contact" className="btn-primary text-sm">Get in touch</Link>
        </nav>

        
        <button
          className="md:hidden inline-flex items-center justify-center rounded-xl p-2 border border-gray-200"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-200">
          <div className="container py-3 flex flex-col gap-3">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium text-gray-700 hover:text-black" onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
