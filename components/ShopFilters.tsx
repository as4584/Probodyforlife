"use client";

import { useState } from "react";
import { ProductCategory, ProductGoal } from "@/lib/products";

interface ShopFiltersProps {
  activeCategory: ProductCategory | "all";
  activeGoals: ProductGoal[];
  onCategoryChange: (cat: ProductCategory | "all") => void;
  onGoalToggle: (goal: ProductGoal) => void;
  t: {
    all: string;
    protein: string;
    preworkout: string;
    fatburner: string;
    recovery: string;
    equipment: string;
    accessories: string;
    filters: string;
    goal: string;
    goals: Record<string, string>;
  };
}

const CATEGORY_TABS: { key: ProductCategory | "all"; tKey: string }[] = [
  { key: "all", tKey: "all" },
  { key: "protein", tKey: "protein" },
  { key: "preworkout", tKey: "preworkout" },
  { key: "fatburner", tKey: "fatburner" },
  { key: "recovery", tKey: "recovery" },
  { key: "equipment", tKey: "equipment" },
  { key: "accessories", tKey: "accessories" },
];

const GOAL_KEYS: { key: ProductGoal; tKey: string }[] = [
  { key: "muscle", tKey: "muscle" },
  { key: "fat", tKey: "fat" },
  { key: "performance", tKey: "performance" },
  { key: "recovery", tKey: "recovery" },
  { key: "health", tKey: "health" },
];

export default function ShopFilters({
  activeCategory,
  activeGoals,
  onCategoryChange,
  onGoalToggle,
  t,
}: ShopFiltersProps) {
  const [goalOpen, setGoalOpen] = useState(true);

  const categoryLabel = (key: string) => {
    const map: Record<string, string> = {
      all: t.all,
      protein: t.protein,
      preworkout: t.preworkout,
      fatburner: t.fatburner,
      recovery: t.recovery,
      equipment: t.equipment,
      accessories: t.accessories,
    };
    return map[key] ?? key;
  };

  return (
    <div className="w-full">
      {/* Horizontal category tabs — matches TL layout */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORY_TABS.map(({ key }) => (
          <button
            key={key}
            onClick={() => onCategoryChange(key)}
            className={`flex-shrink-0 px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase transition-all border ${
              activeCategory === key
                ? "bg-white text-black border-white"
                : "bg-transparent text-gray-400 border-white/20 hover:text-white hover:border-white/50"
            }`}
          >
            {categoryLabel(key)}
          </button>
        ))}
      </div>

      {/* Goal filter accordion */}
      <div className="mt-4">
        <button
          onClick={() => setGoalOpen(!goalOpen)}
          className="flex items-center justify-between w-full py-3 border-b border-white/10"
        >
          <span className="text-white text-xs font-black tracking-[0.15em] uppercase">
            {t.goal}
          </span>
          <span className="text-gray-400 text-sm">{goalOpen ? "−" : "+"}</span>
        </button>

        {goalOpen && (
          <div className="py-3 space-y-2">
            {GOAL_KEYS.map(({ key, tKey }) => (
              <label key={key} className="flex items-center gap-3 cursor-pointer group">
                <span
                  onClick={() => onGoalToggle(key)}
                  className={`w-4 h-4 border flex items-center justify-center flex-shrink-0 transition-all ${
                    activeGoals.includes(key)
                      ? "bg-[#c9a84c] border-[#c9a84c]"
                      : "border-white/30 group-hover:border-white/60"
                  }`}
                >
                  {activeGoals.includes(key) && (
                    <span className="text-black text-[8px] font-black">✓</span>
                  )}
                </span>
                <span
                  onClick={() => onGoalToggle(key)}
                  className={`text-xs tracking-wide ${
                    activeGoals.includes(key) ? "text-white font-semibold" : "text-gray-400"
                  }`}
                >
                  {t.goals[tKey]}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
