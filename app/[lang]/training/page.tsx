import Image from "next/image";
import { getT } from "@/lib/i18n";
import ChatWidget from "@/components/ChatWidget";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function TrainingPage({ params }: PageProps) {
  const { lang } = await params;
  const t = getT(lang);
  const tr = t.training;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden bg-black">
        <div className="absolute inset-0">
          <Image
            src="/images/competition2.jpg"
            alt="William Zamot Training"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-4">
            {tr.title}
          </p>
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight leading-none mb-4">
            {tr.subtitle.split(".")[0].trim()}
          </h1>
          <p className="text-gray-300 text-lg mt-2">{tr.subtitle}</p>
        </div>
      </section>

      {/* ── BIO ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <div className="relative aspect-[3/4] max-w-sm mx-auto lg:mx-0">
              <Image
                src="/images/competition3.jpg"
                alt="William Zamot"
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 border border-[#c9a84c]/30" />
            </div>

            {/* Text */}
            <div>
              <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-4">
                {lang === "es" ? "Tu Entrenador" : "Your Coach"}
              </p>
              <h2 className="text-4xl font-black text-white uppercase tracking-tight mb-2">
                {tr.bio_title}
              </h2>
              <p className="text-gray-500 text-sm tracking-wide mb-6">
                {tr.bio_subtitle}
              </p>
              <p className="text-gray-300 text-base leading-relaxed mb-8">
                {tr.bio_text}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {[
                  { n: "35+", l: lang === "es" ? "Años" : "Years" },
                  { n: "2", l: lang === "es" ? "Países" : "Countries" },
                  { n: "500+", l: lang === "es" ? "Atletas" : "Athletes" },
                ].map(({ n, l }) => (
                  <div key={n} className="text-center">
                    <p className="text-3xl font-black text-white">{n}</p>
                    <p className="text-gray-600 text-xs tracking-widest uppercase mt-1">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d0d0d] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-3">
              {lang === "es" ? "Elige tu nivel" : "Choose your level"}
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              {tr.packages_title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tr.packages.map((pkg, i) => (
              <div
                key={pkg.name}
                className={`relative flex flex-col border p-8 ${
                  i === 1
                    ? "border-[#c9a84c] bg-[#c9a84c]/5"
                    : "border-white/15 bg-[#111]"
                }`}
              >
                {/* Tag */}
                <span
                  className={`absolute top-0 right-6 -translate-y-1/2 text-[10px] font-black tracking-[0.15em] uppercase px-3 py-1 ${
                    i === 1 ? "bg-[#c9a84c] text-black" : "bg-white text-black"
                  }`}
                >
                  {pkg.tag}
                </span>

                <h3 className="text-white font-black text-xl uppercase tracking-wide mb-3">
                  {pkg.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">
                  {pkg.desc}
                </p>

                <a
                  href={`https://wa.me/15512215644?text=${encodeURIComponent(
                    `Hi! I'm interested in the ${pkg.name} training package.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block text-center text-xs font-black tracking-[0.15em] uppercase py-4 transition-all ${
                    i === 1
                      ? "bg-[#c9a84c] text-black hover:bg-[#e0bf70]"
                      : "border border-white/30 text-white hover:bg-white hover:text-black"
                  }`}
                >
                  {tr.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Chat Widget */}
      <ChatWidget lang={lang} t={t.chat} />
    </>
  );
}
