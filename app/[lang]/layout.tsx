import { getT } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params;
  const t = getT(lang);

  return (
    <div className="flex flex-col min-h-screen bg-[#080808]">
      <Navbar lang={lang} nav={t.nav} />
      <main className="flex-1 pt-16">{children}</main>
      <Footer lang={lang} footer={t.footer} nav={t.nav} />
    </div>
  );
}
