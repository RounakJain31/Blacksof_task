import dynamic from "next/dynamic";
import { Hero } from "@/components/Hero";
import { Industries } from "@/components/Industries";
import { Stats } from "@/components/Stats";
import { Partners } from "@/components/Partners";
import { ContactCTA } from "@/components/ContactCTA";

const Projects = dynamic(() => import("@/components/Projects").then(m => m.Projects), { ssr: false });
const Testimonials = dynamic(() => import("@/components/Testimonials").then(m => m.Testimonials), { ssr: false });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Industries />
      <Stats />
      <Projects />
      <Testimonials />
      <Partners />
      <ContactCTA />
    </>
  );
}
