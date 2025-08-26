export function Stats() {
  const stats = [
    { k: "20+", v: "Years in EPC" },
    { k: "150+", v: "Projects delivered" },
    { k: "12", v: "Countries served" },
    { k: "98%", v: "On‑time delivery" }
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="rounded-3xl bg-gradient-to-r from-brand-600 to-brand-800 text-white p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(s => (
              <div key={s.v} className="text-center md:text-left">
                <p className="text-4xl font-semibold">{s.k}</p>
                <p className="mt-1 text-sm/relaxed text-white/80">{s.v}</p>
              </div>
            ))}
            
          </div>
        </div>
      </div>
    </section>
  );
}
