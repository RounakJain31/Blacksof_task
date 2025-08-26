import { Factory, Building2, Bolt, Ship } from "lucide-react";

const industries = [
  { icon: Factory, title: "Industrial", desc: "Process plants, refineries, and manufacturing facilities." },
  { icon: Bolt, title: "Energy", desc: "Power generation, transmission and renewable integration." },
  { icon: Building2, title: "Civil & Urban", desc: "Transit, bridges, water and urban infrastructure." },
  { icon: Ship, title: "Logistics", desc: "Ports, terminals and heavy logistics EPC." },
];

export function Industries() {
  return (
    <section id="industries" className="section bg-gray-50">
      <div className="container">
        <h2 className="section-title">Industries we serve</h2>
        <p className="section-subtitle">
          Deep domain expertise across complex, regulation‑heavy sectors.
        </p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <Icon className="size-8" aria-hidden />
              <p className="mt-4 font-semibold">{title}</p>
              <p className="mt-2 text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
