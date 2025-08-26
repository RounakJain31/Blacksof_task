"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="section pt-10 md:pt-16">
      <div className="container grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Building tomorrow’s infrastructure, today.
          </motion.h1>
          <p className="mt-4 text-gray-600 max-w-xl">
            Supreme Group delivers end‑to‑end EPC solutions across energy, industrial and public sectors—on time, on budget.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="#contact" className="btn-primary">Start a project</Link>
            <Link href="#projects" className="btn-outline">View projects</Link>
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg ring-1 ring-black/5">
          <Image src="/hero.jpg" alt="Infrastructure project" fill className="object-cover" priority />
        </motion.div>
      </div>
    </section>
  );
}
