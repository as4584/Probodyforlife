import { getT } from "@/lib/i18n";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const t = getT(lang);

  return (
    <>
      <section className="py-24 bg-[#0d0d0d] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-4">
            Pro Body For Life
          </p>
          <h1 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
            {t.contact.title}
          </h1>
        </div>
      </section>

      <section className="py-20 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* USA WhatsApp */}
            <a
              href="https://wa.me/15512215644"
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-white/15 hover:border-[#c9a84c] bg-[#111] p-8 transition-all"
            >
              <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.2em] uppercase mb-2">
                {t.contact.usa}
              </p>
              <p className="text-white font-bold text-lg mb-1">+1 551-221-5644</p>
              <p className="text-gray-600 text-xs tracking-wide">WhatsApp</p>
            </a>

            {/* Colombia WhatsApp */}
            <a
              href="https://wa.me/573118403056"
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-white/15 hover:border-[#c9a84c] bg-[#111] p-8 transition-all"
            >
              <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.2em] uppercase mb-2">
                {t.contact.colombia}
              </p>
              <p className="text-white font-bold text-lg mb-1">+57 311-840-3056</p>
              <p className="text-gray-600 text-xs tracking-wide">WhatsApp</p>
            </a>

            {/* Email */}
            <a
              href="mailto:sales@pb4l.co"
              className="group block border border-white/15 hover:border-[#c9a84c] bg-[#111] p-8 transition-all"
            >
              <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.2em] uppercase mb-2">
                {t.contact.email}
              </p>
              <p className="text-white font-bold text-lg mb-1">sales@pb4l.co</p>
              <p className="text-gray-600 text-xs tracking-wide">
                {lang === "es" ? "Correo directo" : "Direct email"}
              </p>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/pb4l.co"
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-white/15 hover:border-[#c9a84c] bg-[#111] p-8 transition-all"
            >
              <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.2em] uppercase mb-2">
                Instagram
              </p>
              <p className="text-white font-bold text-lg mb-1">@pb4l.co</p>
              <p className="text-gray-600 text-xs tracking-wide">
                {lang === "es" ? "Síguenos" : "Follow us"}
              </p>
            </a>
          </div>

          {/* Hours / note */}
          <div className="mt-16 border-t border-white/10 pt-12 text-center">
            <p className="text-gray-500 text-sm max-w-xl mx-auto">
              {lang === "es"
                ? "Respondemos todos los mensajes de WhatsApp. Para consultas de pedidos, escríbenos directamente y nuestro equipo te asesorará."
                : "We respond to all WhatsApp messages. For order inquiries, message us directly and our team will guide you."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
