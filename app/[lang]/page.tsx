import Image from "next/image";
import Link from "next/link";
import { getT } from "@/lib/i18n";
import TrustBar from "@/components/TrustBar";
import ProductCard from "@/components/ProductCard";
import ChatWidget from "@/components/ChatWidget";
import OpenChatButton from "@/components/OpenChatButton";
import { PRODUCTS } from "@/lib/products";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params;
  const t = getT(lang);

  const featured = PRODUCTS.filter((p) => p.badge === "bestseller").slice(0, 4);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/competition3.jpg"
            alt="William Zamot — Pro Body For Life"
            fill
            priority
            className="object-cover object-top"
          />
          {/* Dark overlay: heavy left for text, fade right to show athlete */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="max-w-2xl">
            {/* Brand name — primary heading */}
            <h1 className="text-5xl md:text-8xl font-black text-white uppercase leading-none tracking-tighter mb-4">
              PROBODYFORLIFE
            </h1>

            {/* Tagline */}
            <p className="text-[#c9a84c] text-sm font-black tracking-[0.25em] uppercase mb-4">
              {t.hero.title}
            </p>

            {/* Subtitle */}
            <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-lg">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href={`/${lang}/shop`}
                className="bg-white text-black text-sm font-black tracking-[0.15em] uppercase px-8 py-4 hover:bg-[#c9a84c] hover:text-white transition-all duration-200"
              >
                {t.hero.cta_shop}
              </Link>
              <OpenChatButton label={t.hero.cta_ai} />
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 mt-12">
              {[
                { n: "35+", l: lang === "es" ? "Años" : "Years" },
                { n: "2", l: lang === "es" ? "Países" : "Countries" },
                { n: "500+", l: lang === "es" ? "Atletas" : "Athletes" },
              ].map(({ n, l }) => (
                <div key={n} className="text-center">
                  <p className="text-white text-2xl font-black">{n}</p>
                  <p className="text-gray-500 text-xs tracking-widest uppercase">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-8 bg-white/30" />
          <span className="text-gray-600 text-[10px] tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────────────────────── */}
      <TrustBar trust={t.trust} />

      {/* ── FEATURED PRODUCTS ────────────────────────────────────────────── */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-2">
                {lang === "es" ? "Más Vendidos" : "Best Sellers"}
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
                {lang === "es" ? "NUESTRA SELECCIÓN" : "OUR STOCK SELECTION"}
              </h2>
            </div>
            <Link
              href={`/${lang}/shop`}
              className="hidden md:inline-flex text-xs font-bold tracking-[0.15em] uppercase text-[#c9a84c] hover:text-white transition-colors"
            >
              {lang === "es" ? "Ver Todo →" : "Shop All →"}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                ctaLabel={t.shop.cta}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href={`/${lang}/shop`}
              className="inline-block border border-white/30 hover:border-white text-white text-sm font-black tracking-[0.15em] uppercase px-10 py-4 hover:bg-white hover:text-black transition-all"
            >
              {lang === "es" ? "VER TODOS LOS PRODUCTOS" : "SHOP ALL PRODUCTS"}
            </Link>
          </div>
        </div>
      </section>

      {/* ── AI FINDER CTA ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d0d0d] border-y border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-4">
            AI Powered
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            {lang === "es" ? "ENCUENTRA TU STACK IDEAL" : "FIND YOUR PERFECT STACK"}
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            {lang === "es"
              ? "Responde 5 preguntas rápidas. Tu plan personalizado listo en menos de 60 segundos."
              : "Answer 5 quick questions. Your personalized supplement plan ready in under 60 seconds."}
          </p>
          <p className="text-xs text-gray-600 tracking-widest uppercase mb-2">
            {lang === "es" ? "Recomendado por" : "Powered by"} 35+ {lang === "es" ? "años de experiencia" : "years of expertise"}
          </p>
        </div>
      </section>

      {/* ── TRAINING CTA ──────────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/competition1.jpg"
            alt="William Zamot"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-xl">
            <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-4">
              {lang === "es" ? "Entrenamiento Personal" : "Personal Training"}
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-6">
              {lang === "es"
                ? "ENTRENA CON UN CAMPEÓN"
                : "TRAIN WITH A CHAMPION"}
            </h2>
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              {lang === "es"
                ? "William Zamot tiene 35+ años de experiencia como culturista competitivo y entrenador. Sus protocolos funcionan porque los ha vivido."
                : "William Zamot brings 35+ years of competitive bodybuilding and coaching. His protocols work because he's lived them."}
            </p>
            <Link
              href={`/${lang}/training`}
              className="inline-block bg-white text-black text-sm font-black tracking-[0.15em] uppercase px-8 py-4 hover:bg-[#c9a84c] hover:text-white transition-all"
            >
              {lang === "es" ? "VER PROGRAMAS" : "VIEW PROGRAMS"}
            </Link>
          </div>
        </div>
      </section>

      {/* AI Chat Widget */}
      <ChatWidget lang={lang} t={t.chat} />
    </>
  );
}
