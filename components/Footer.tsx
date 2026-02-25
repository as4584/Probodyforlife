import Link from "next/link";
import Image from "next/image";

interface FooterProps {
  lang: string;
  footer: { tagline: string; rights: string };
  nav: { shop: string; training: string; about: string; contact: string };
}

export default function Footer({ lang, footer, nav }: FooterProps) {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Image
              src="/images/logo.webp"
              alt="Pro Body For Life"
              width={100}
              height={66}
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {footer.tagline}
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/pb4l.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors text-xs tracking-widest uppercase"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors text-xs tracking-widest uppercase"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-white text-xs font-bold tracking-[0.15em] uppercase mb-4">
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { href: `/${lang}/shop`, label: nav.shop },
                { href: `/${lang}/training`, label: nav.training },
                { href: `/${lang}/about`, label: nav.about },
                { href: `/${lang}/contact`, label: nav.contact },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white text-xs font-bold tracking-[0.15em] uppercase mb-4">
              Contact
            </p>
            <div className="space-y-3 text-sm text-gray-400">
              <div>
                <p className="text-[#c9a84c] text-xs font-bold uppercase tracking-widest mb-1">
                  USA
                </p>
                <a
                  href="https://wa.me/15512215644"
                  className="hover:text-white transition-colors"
                >
                  +1 551-221-5644
                </a>
              </div>
              <div>
                <p className="text-[#c9a84c] text-xs font-bold uppercase tracking-widest mb-1">
                  Colombia
                </p>
                <a
                  href="https://wa.me/573118403056"
                  className="hover:text-white transition-colors"
                >
                  +57 311-840-3056
                </a>
              </div>
              <div>
                <p className="text-[#c9a84c] text-xs font-bold uppercase tracking-widest mb-1">
                  Email
                </p>
                <a
                  href="mailto:sales@pb4l.co"
                  className="hover:text-white transition-colors"
                >
                  sales@pb4l.co
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">{footer.rights}</p>
          <div className="flex gap-6">
            <a
              href="https://www.probodyforlife.com/privacy-policy"
              className="text-gray-600 hover:text-gray-400 text-xs transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.probodyforlife.com/terms-and-conditions"
              className="text-gray-600 hover:text-gray-400 text-xs transition-colors"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
