"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Accueil", href: "/" },
    { name: "Qui suis-je", href: "/qui-suis-je" },
    { name: "Formations", href: "/formations" },
    { name: "Méthodologie", href: "/methodologie" },
    { name: "Nos valeurs", href: "/valeurs" },
    { name: "Témoignages", href: "/temoignages" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header 
      className={`text-white sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-[#1b1e3f]/95 backdrop-blur-lg shadow-2xl shadow-black/20" 
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
            <Image
              src="/LOGO sans fond FOND BLEU SVG.svg"
              alt="Serge Formation Logo"
              width={180}
              height={67}
              className="h-14 w-auto"
              priority
            />
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex lg:gap-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-semibold text-white/90 hover:text-primary-light rounded-lg hover:bg-white/5 transition-all duration-200 relative group"
              >
                {item.name}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-primary-light to-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"></span>
              </Link>
            ))}
          </div>

          {/* CTA Button Desktop */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-primary-light to-primary text-[#1b1e3f] px-6 py-2.5 rounded-lg font-bold text-sm hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              Contactez-moi
            </Link>
          </div>

          {/* Bouton Menu Mobile */}
          <button
            className="lg:hidden p-2 text-primary-light hover:bg-primary/10 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-96 pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 bg-[#252952]/90 backdrop-blur-lg rounded-xl p-4 mt-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-3 text-sm font-semibold text-white/90 hover:bg-primary/20 hover:text-primary-light rounded-lg transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 bg-gradient-to-r from-primary-light to-primary text-[#1b1e3f] px-4 py-3 rounded-lg font-bold text-sm text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Contactez-moi
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
