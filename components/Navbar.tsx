"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

interface NavbarProps {
  lang: string;
  nav: {
    home: string;
    shop: string;
    training: string;
    about: string;
    contact: string;
  };
}

export default function Navbar({ lang, nav }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const otherLang = lang === "en" ? "es" : "en";
  const otherPath = pathname.replace(`/${lang}`, `/${otherLang}`);

  const links = [
    { href: `/${lang}`, label: nav.home },
    { href: `/${lang}/shop`, label: nav.shop },
    { href: `/${lang}/training`, label: nav.training },
    { href: `/${lang}/about`, label: nav.about },
    { href: `/${lang}/contact`, label: nav.contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href={`/${lang}`} className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Pro Body For Life"
            width={190}
            height={160}
            className="h-20 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-xs font-bold tracking-[0.15em] uppercase text-gray-300 hover:text-white transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Lang toggle + WhatsApp */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href={otherPath}
            className="text-xs font-bold tracking-widest uppercase text-[#c9a84c] hover:text-[#e0bf70] transition-colors border border-[#c9a84c]/40 rounded px-3 py-1"
          >
            {otherLang.toUpperCase()}
          </Link>
          <a
            href="https://wa.me/15512215644"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black text-xs font-bold tracking-wider uppercase px-4 py-2 rounded hover:bg-[#c9a84c] hover:text-white transition-all"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1">
            <span className={`block h-0.5 bg-white transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block h-0.5 bg-white transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-white transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-sm font-bold tracking-widest uppercase text-gray-300 hover:text-white"
            >
              {label}
            </Link>
          ))}
          <div className="flex items-center gap-4 pt-2 border-t border-white/10">
            <Link
              href={otherPath}
              onClick={() => setOpen(false)}
              className="text-xs font-bold tracking-widest uppercase text-[#c9a84c]"
            >
              {otherLang.toUpperCase()}
            </Link>
            <a
              href="https://wa.me/15512215644"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black text-xs font-bold tracking-wider uppercase px-4 py-2 rounded"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
