import { Product, PRODUCTS } from "./products";

export interface IntakeAnswers {
  goal?: string;
  frequency?: string;
  experience?: string;
  challenge?: string;
  supplements?: string;
  timeline?: string;
  trainer?: string;
  budget?: string;
}

export interface StackRecommendation {
  name: string;
  products: Product[];
  rationale: string;
  trainerSuggested: boolean;
}

const STACK_NAMES: Record<string, Record<string, string>> = {
  fat: {
    Elite: "Elite Shred Protocol",
    Performance: "Performance Fat Loss Stack",
    Essential: "Foundation Cutting Stack",
  },
  muscle: {
    Elite: "Elite Mass Builder",
    Performance: "Performance Muscle Stack",
    Essential: "Foundation Muscle Stack",
  },
  performance: {
    Elite: "Elite Performance Protocol",
    Performance: "Performance Athlete Stack",
    Essential: "Foundation Performance Stack",
  },
  recovery: {
    Elite: "Elite Recovery System",
    Performance: "Performance Recovery Stack",
    Essential: "Foundation Recovery Stack",
  },
  health: {
    Elite: "Elite Wellness Protocol",
    Performance: "Performance Wellness Stack",
    Essential: "Foundation Health Stack",
  },
};

function normalizeGoal(goal: string): string {
  const g = goal.toLowerCase();
  if (g.includes("fat") || g.includes("grasa") || g.includes("perder")) return "fat";
  if (g.includes("muscle") || g.includes("músculo") || g.includes("ganar") || g.includes("mass")) return "muscle";
  if (g.includes("performance") || g.includes("rendimiento")) return "performance";
  if (g.includes("recovery") || g.includes("recuperación")) return "recovery";
  return "health";
}

function normalizeBudget(budget?: string): "Essential" | "Performance" | "Elite" {
  if (!budget) return "Performance";
  const b = budget.toLowerCase();
  if (b.includes("elite") || b.includes("élite")) return "Elite";
  if (b.includes("performance") || b.includes("rendimiento")) return "Performance";
  return "Essential";
}

export function buildRecommendation(answers: IntakeAnswers): StackRecommendation {
  const goalKey = normalizeGoal(answers.goal ?? "health");
  const budget = normalizeBudget(answers.budget);
  const isAdvanced = answers.experience === "3+ years" || answers.experience === "3+ años" || answers.experience === "Competitive" || answers.experience === "Competitivo";
  const wantsTrainer = answers.trainer === "Yes" || answers.trainer === "Sí" || answers.trainer === "Maybe" || answers.trainer === "Tal vez";

  const stackName =
    STACK_NAMES[goalKey]?.[budget] ?? "Personalized Performance Stack";

  let products: Product[] = [];

  if (goalKey === "fat") {
    products = PRODUCTS.filter((p) => p.goals.includes("fat")).slice(0, budget === "Elite" ? 4 : budget === "Performance" ? 3 : 2);
    // Always add a recovery product for Elite
    if (budget === "Elite") {
      const recovery = PRODUCTS.find((p) => p.id === "eaa-strong");
      if (recovery && !products.find((p) => p.id === recovery.id)) products.push(recovery);
    }
  } else if (goalKey === "muscle") {
    const proteins = PRODUCTS.filter((p) => p.category === "protein" && p.goals.includes("muscle"));
    const preWorkouts = PRODUCTS.filter((p) => p.category === "preworkout");
    const recoveries = PRODUCTS.filter((p) => p.category === "recovery" && p.goals.includes("muscle"));

    products = [proteins[0], preWorkouts[0]].filter(Boolean);
    if (budget !== "Essential") products.push(recoveries[0]);
    if (budget === "Elite") {
      products.push(proteins[1] ?? proteins[0]);
      const support = PRODUCTS.find((p) => p.id === "secretagogue-one");
      if (support) products.push(support);
    }
  } else if (goalKey === "performance") {
    const pre = PRODUCTS.filter((p) => p.category === "preworkout");
    const rec = PRODUCTS.filter((p) => p.category === "recovery");
    const prot = PRODUCTS.filter((p) => p.category === "protein");

    products = [pre[0], prot[0], rec[0]].filter(Boolean);
    if (budget === "Elite") {
      products.push(pre[1] ?? pre[0]);
      const activite = PRODUCTS.find((p) => p.id === "activite-sport");
      if (activite) products.push(activite);
    }
  } else if (goalKey === "recovery") {
    products = PRODUCTS.filter((p) => p.category === "recovery").slice(0, budget === "Elite" ? 4 : budget === "Performance" ? 3 : 2);
  } else {
    // health
    products = PRODUCTS.filter((p) => p.goals.includes("health")).slice(0, 3);
    if (budget === "Elite") {
      const prot = PRODUCTS.find((p) => p.category === "protein");
      if (prot) products.push(prot);
    }
  }

  const rationale = buildRationale(goalKey, budget, isAdvanced);

  return {
    name: stackName,
    products: products.filter(Boolean).slice(0, 5),
    rationale,
    trainerSuggested: wantsTrainer || budget === "Elite",
  };
}

function buildRationale(goal: string, budget: string, advanced: boolean): string {
  const rationales: Record<string, string> = {
    fat: "Based on your goal, this cutting protocol accelerates fat metabolism through L-Carnitine lipolysis support and thermogenic activation — the same approach used by competitive bodybuilders during prep phases.",
    muscle: "This stack is built around maximizing protein synthesis and anabolic recovery. The beef protein isolate provides concentrated amino acid density without the bloat of standard whey formulas.",
    performance: "Your protocol targets explosive output, sustained energy, and rapid recovery — the three pillars of elite athletic performance used by professionals training with Pro Body For Life.",
    recovery: "Recovery is where results are made. This stack accelerates muscle repair, reduces soreness, and prepares your body for the next session at champion speed.",
    health: "A foundation protocol for overall wellness, energy, and longevity — built on the same quality standards used by competitive athletes.",
  };
  return rationales[goal] ?? rationales["health"];
}

export function getConversionScore(answers: IntakeAnswers): number {
  let score = 0;
  if (answers.goal) score += 1;
  if (answers.budget === "Elite" || answers.budget === "Élite") score += 3;
  else if (answers.budget === "Performance" || answers.budget === "Rendimiento") score += 2;
  else if (answers.budget) score += 1;
  if (answers.trainer === "Yes" || answers.trainer === "Sí") score += 2;
  return score;
}
