"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { PRODUCTS, ProductCategory, ProductGoal } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ShopFilters from "@/components/ShopFilters";
import { getT } from "@/lib/i18n";

export default function ShopPage() {
  const { lang } = useParams<{ lang: string }>();
  const t = getT(lang);

  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">("all");
  const [activeGoals, setActiveGoals] = useState<ProductGoal[]>([]);

  function toggleGoal(goal: ProductGoal) {
    setActiveGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  }

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (activeGoals.length > 0) {
      list = list.filter((p) => activeGoals.some((g) => p.goals.includes(g)));
    }
    return list;
  }, [activeCategory, activeGoals]);

  return (
    <div className="min-h-screen bg-[#080808]">
      {/* Page header — matches TL "Shop All Supplements" */}
      <div className="bg-[#0d0d0d] border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#c9a84c] text-[10px] font-black tracking-[0.3em] uppercase mb-2">
            Pro Body For Life
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            {t.shop.title}
          </h1>
          <p className="text-gray-500 text-sm mt-3 max-w-xl">
            {lang === "es"
              ? "Suplementación deportiva de élite. Fuentes de calidad profesional. Más de 35 años respaldando atletas en USA y Colombia."
              : "Elite sports supplementation. Professional quality sourcing. 35+ years backing athletes across the USA and Colombia."}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filters (desktop) */}
          <aside className="lg:w-56 flex-shrink-0">
            <ShopFilters
              activeCategory={activeCategory}
              activeGoals={activeGoals}
              onCategoryChange={setActiveCategory}
              onGoalToggle={toggleGoal}
              t={t.shop}
            />
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {/* Result count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-500 text-xs tracking-wide">
                {filtered.length} {lang === "es" ? "productos" : "products"}
              </p>
              {(activeGoals.length > 0 || activeCategory !== "all") && (
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setActiveGoals([]);
                  }}
                  className="text-xs text-[#c9a84c] hover:text-white transition-colors tracking-wide"
                >
                  {lang === "es" ? "Limpiar filtros ×" : "Clear filters ×"}
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="text-gray-600 text-lg mb-2">
                  {lang === "es" ? "Sin resultados" : "No products found"}
                </p>
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setActiveGoals([]);
                  }}
                  className="text-[#c9a84c] text-sm hover:text-white mt-2"
                >
                  {lang === "es" ? "Ver todos" : "View all"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    ctaLabel={t.shop.cta}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom trust section — like TL's review bar */}
      <div className="border-t border-white/10 bg-[#0d0d0d] py-12 mt-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: "◆", text: lang === "es" ? "35+ Años de Experiencia" : "35+ Years Experience" },
            { icon: "◆", text: lang === "es" ? "USA y Colombia" : "USA & Colombia" },
            { icon: "◆", text: lang === "es" ? "Fuentes de Élite" : "Elite Sourcing" },
            { icon: "◆", text: lang === "es" ? "Probado por Atletas" : "Athlete Proven" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex flex-col items-center gap-2">
              <span className="text-[#c9a84c] text-sm">{icon}</span>
              <span className="text-gray-300 text-xs font-bold tracking-[0.12em] uppercase">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
