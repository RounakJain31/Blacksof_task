import Image from "next/image";

const partners = ["/logo.svg","/logo.svg","/logo.svg","/logo.svg","/logo.svg","/logo.svg"];

export function Partners() {
  return (
    <section id="partners" className="section">
      <div className="container">
        <h2 className="section-title">Trusted by leaders</h2>
        <p className="section-subtitle">OEMs, utilities and public agencies collaborate with us.</p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {partners.map((src, i) => (
            <div key={i} className="flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-6">
              <Image src={src} alt={`Partner ${i+1}`} width={120} height={32} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
