import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="container py-10 grid md:grid-cols-3 gap-8">
        <div>
          <p className="font-semibold">Supreme Group</p>
          <p className="mt-2 text-sm text-gray-600 max-w-sm">
            Engineering, Procurement and Construction partners for ambitious infrastructure.
          </p>
        </div>
        <div>
          
          <p className="font-semibold">Company</p>
          <ul className="mt-2 space-y-2 text-sm">
            <li><Link href="#projects" className="hover:underline">Projects</Link></li>
            <li><Link href="#industries" className="hover:underline">Industries</Link></li>
            <li><Link href="#partners" className="hover:underline">Partners</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a href="mailto:hello@supreme-group.com" className="hover:underline">hello@supreme-group.com</a></li>
            <li><a href="tel:+910000000000" className="hover:underline">+91 00000 00000</a></li>
            <li><Link href="#contact" className="hover:underline">Get in touch</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200">
        <div className="container py-6 text-xs text-gray-500 flex flex-col md:flex-row gap-3 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Supreme Group. All rights reserved.</p>
          <p>
            <a className="hover:underline" href="#">Privacy</a> · <a className="hover:underline" href="#">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
