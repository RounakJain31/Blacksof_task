export function ContactCTA() {
  return (
    <section id="contact" className="section bg-gray-50">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="section-title">Have a project in mind?</h2>
          <p className="section-subtitle">Tell us a bit about your timeline and scope—we’ll get back within 2 business days.</p>
        </div>
        <form className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm" onSubmit={(e) => e.preventDefault()} aria-label="Contact form">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium" htmlFor="name">Name</label>
              <input id="name" name="name" required className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-600" />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-600" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium" htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={4} className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-600"></textarea>
            </div>
          </div>
          <button className="btn-primary mt-4" type="submit">Send message</button>
        </form>
      </div>
    </section>
  );
}
