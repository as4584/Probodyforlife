import Image from "next/image";
import { getT } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const t = getT(lang);
  const ab = t.about;

  const competitionImages = [
    "/images/competition1.jpg",
    "/images/competition2.jpg",
    "/images/competition3.jpg",
    "/images/hero.jpg",
  ];

  return (
    <>
      {/* ── HEADER ───────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-4">
            Pro Body For Life
          </p>
          <h1 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-4">
            {ab.title}
          </h1>
          <p className="text-2xl text-gray-400 font-light">{ab.subtitle}</p>
        </div>
      </section>

      {/* ── STORY ────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-gray-300 text-lg leading-8">{ab.story}</p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/10">
                {ab.stats.map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="text-4xl font-black text-white">{value}</p>
                    <p className="text-gray-600 text-xs tracking-widest uppercase mt-2">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature image */}
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/competition1.jpg"
                alt="William Zamot"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 border border-[#c9a84c]/20" />
              {/* Corner accent */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#c9a84c]" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#c9a84c]" />
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d0d0d] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-3">
              Career
            </p>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">
              {ab.gallery_title}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {competitionImages.map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden group">
                <Image
                  src={src}
                  alt={`Competition ${i + 1}`}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <blockquote className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
            &ldquo;{lang === "es"
              ? "No vendemos productos. Vendemos protocolos que funcionan — los mismos que usé para competir durante 35 años."
              : "We don't sell products. We sell protocols that work — the same ones I used to compete for 35 years."}&rdquo;
          </blockquote>
          <p className="text-[#c9a84c] text-sm font-bold tracking-widest uppercase mt-6">
            — William Zamot, Pro Body For Life
          </p>
        </div>
      </section>
    </>
  );
}
