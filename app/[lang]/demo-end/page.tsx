import Link from "next/link";
import { getT } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function DemoEndPage({ params }: PageProps) {
  const { lang } = await params;
  const t = getT(lang);
  const d = t.demo_end;

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-[#080808] px-6">
      <div className="max-w-2xl w-full text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 border border-[#c9a84c]/50 px-5 py-2 mb-10">
          <div className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full" />
          <span className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase">
            {d.badge}
          </span>
          <div className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full" />
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight mb-6">
          {d.title}
        </h1>
        <p className="text-gray-400 text-lg mb-12">{d.subtitle}</p>

        {/* Feature checklist */}
        <ul className="text-left space-y-4 mb-12 max-w-md mx-auto">
          {d.points.map((point) => (
            <li key={point} className="flex items-start gap-4">
              <span className="text-[#c9a84c] text-sm mt-0.5 flex-shrink-0">✦</span>
              <span className="text-gray-300 text-sm">{point}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="https://wa.me/15512215644?text=Hi%20William!%20I%20just%20saw%20the%20demo.%20I%27d%20like%20to%20talk%20about%20launching%20the%20full%20version."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#c9a84c] hover:bg-[#e0bf70] text-black text-sm font-black tracking-[0.15em] uppercase px-10 py-4 transition-all"
        >
          {d.cta} →
        </a>

        <div className="mt-8">
          <Link
            href={`/${lang}`}
            className="text-gray-600 hover:text-gray-400 text-xs tracking-widest uppercase transition-colors"
          >
            {lang === "es" ? "← Volver al inicio" : "← Back to home"}
          </Link>
        </div>
      </div>
    </section>
  );
}
