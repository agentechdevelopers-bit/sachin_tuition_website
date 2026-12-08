"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: "Home", href: "/" },
    { name: "About & Faculty", href: "/about" },
    { name: "Courses & Timings", href: "/courses" },
    { name: "Results & Reviews", href: "/results" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="bg-brand-navy text-white text-xs py-2 px-4 flex justify-between items-center">
        <span className="hidden sm:inline">📍 {siteConfig.address}</span>
        <span>📞 Call: <a href={`tel:${siteConfig.phone}`} className="font-bold">{siteConfig.phone}</a></span>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-brand-navy text-brand-yellow h-10 w-10 flex items-center justify-center rounded-xl font-bold text-xl">S</div>
          <span className="font-heading font-extrabold text-brand-navy text-xl hidden sm:block">SACHIN TUITION</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-bold text-gray-600">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-brand-red transition-colors">
              {link.name}
            </Link>
          ))}
        </nav>

        <a href={`https://wa.me/${siteConfig.whatsapp}`} className="hidden md:flex bg-brand-yellow text-brand-navy px-5 py-2.5 rounded-xl font-bold text-sm hover:-translate-y-0.5 transition-transform shadow-lg shadow-brand-yellow/30">
          WhatsApp Us
        </a>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-navy" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 flex flex-col p-4 shadow-xl">
          {links.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="py-3 px-4 border-b border-gray-50 text-gray-700 font-bold">
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
