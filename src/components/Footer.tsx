import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        <div>
          <h3 className="font-heading font-extrabold text-2xl mb-4 text-brand-yellow">SACHIN TUITION</h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">"{siteConfig.tagline}"</p>
          <p className="text-gray-300 text-sm">Providing premium tuition in Gajularamaram and Secunderabad for School, Intermediate, Degree, and Engineering levels.</p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><Link href="/about" className="hover:text-brand-yellow">About & Faculty</Link></li>
            <li><Link href="/courses" className="hover:text-brand-yellow">Courses & Timings</Link></li>
            <li><Link href="/results" className="hover:text-brand-yellow">Student Achievements</Link></li>
            <li><Link href="/contact" className="hover:text-brand-yellow">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-4">Contact Us</h4>
          <p className="text-gray-300 text-sm mb-2">📍 {siteConfig.address}</p>
          <p className="text-gray-300 text-sm mb-2">📞 <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></p>
          <a href={`https://wa.me/${siteConfig.whatsapp}`} className="inline-block mt-4 bg-brand-yellow text-brand-navy px-6 py-2 rounded-lg font-bold text-sm">
            Message on WhatsApp
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 border-t border-white/10 pt-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Sachin Tuition. All rights reserved. Best tuition in Gajularamaram.
      </div>
    </footer>
  );
}
