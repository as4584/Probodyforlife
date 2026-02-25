export type ProductCategory =
  | "protein"
  | "preworkout"
  | "fatburner"
  | "recovery"
  | "equipment"
  | "accessories"
  | "support";

export type ProductGoal =
  | "muscle"
  | "fat"
  | "performance"
  | "recovery"
  | "health";

export interface Product {
  id: string;
  name: string;
  description: string;
  price?: string;
  salePrice?: string;
  category: ProductCategory;
  goals: ProductGoal[];
  badge?: "sale" | "new" | "bestseller";
  whatsappText: string;
}

export const PRODUCTS: Product[] = [
  // ── PROTEIN ──────────────────────────────────────────────────────────
  {
    id: "carnivor-beef-protein",
    name: "CARNIVOR Beef Protein Isolate 2lb",
    description:
      "High amino acid density, lactose-free beef protein isolate. Supports lean mass and strength gains.",
    price: "$44.99",
    category: "protein",
    goals: ["muscle", "recovery"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in CARNIVOR Beef Protein Isolate 2lb.",
  },
  {
    id: "carnivor-mass",
    name: "CARNIVOR MASS",
    description:
      "Beef protein-based mass gainer for serious size and strength. High-calorie, clean formula.",
    price: "$64.95",
    category: "protein",
    goals: ["muscle"],
    whatsappText: "Hi! I'm interested in CARNIVOR MASS.",
  },
  {
    id: "carnivor-shred",
    name: "CARNIVOR SHRED",
    description:
      "Lean protein with fat-burning support. Build muscle while cutting — no compromise.",
    price: "$34.99",
    category: "protein",
    goals: ["fat", "muscle"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in CARNIVOR SHRED.",
  },
  {
    id: "carnivor-vitamint",
    name: "Carnivor VitaminT",
    description:
      "Beef protein with testosterone-support vitamins. For men focused on strength and vitality.",
    price: "$44.99",
    category: "protein",
    goals: ["muscle", "health"],
    whatsappText: "Hi! I'm interested in Carnivor VitaminT.",
  },
  {
    id: "carnivor-coffee",
    name: "CARNIVOR COFFEE",
    description:
      "High-protein energizing instant coffee. 20g protein per serving. Morning fuel, built different.",
    price: "$54.99",
    category: "protein",
    goals: ["muscle", "performance"],
    badge: "new",
    whatsappText: "Hi! I'm interested in CARNIVOR COFFEE.",
  },
  {
    id: "whey-protein-plus",
    name: "WHEY PROTEIN+ 2lb",
    description:
      "Premium whey protein blend for everyday muscle building and recovery support.",
    price: "$34.99",
    category: "protein",
    goals: ["muscle", "recovery"],
    whatsappText: "Hi! I'm interested in WHEY PROTEIN+ 2lb.",
  },
  {
    id: "probolic-sr",
    name: "PROBOLIC-SR",
    description:
      "Sustained-release multi-protein blend. Keep muscles fed through the night.",
    price: "$64.99",
    category: "protein",
    goals: ["muscle", "recovery"],
    whatsappText: "Hi! I'm interested in PROBOLIC-SR.",
  },
  {
    id: "up-your-mass",
    name: "UP YOUR MASS",
    description:
      "Serious mass gainer with complex carbs and multi-protein matrix. Bulk with purpose.",
    price: "$54.99",
    category: "protein",
    goals: ["muscle"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in UP YOUR MASS.",
  },

  // ── PRE-WORKOUT ───────────────────────────────────────────────────────
  {
    id: "anadrox-mhp",
    name: "ANADROX MHP",
    description:
      "Nitric oxide amplifier and pre-workout. Extreme pumps and sustained energy.",
    price: "$34.99",
    category: "preworkout",
    goals: ["performance", "muscle"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in ANADROX MHP.",
  },
  {
    id: "anadrox",
    name: "ANADROX",
    description:
      "Advanced thermogenic pre-workout. Amplify strength, burn fat, maximize performance.",
    price: "$45.95",
    category: "preworkout",
    goals: ["performance", "fat"],
    whatsappText: "Hi! I'm interested in ANADROX.",
  },
  {
    id: "hyper-crush",
    name: "HYPER CRUSH",
    description:
      "High-stimulant pre-workout for advanced athletes. Intense focus and explosive energy.",
    price: "$34.99",
    salePrice: "$44.95",
    category: "preworkout",
    goals: ["performance"],
    badge: "sale",
    whatsappText: "Hi! I'm interested in HYPER CRUSH.",
  },
  {
    id: "dark-matter",
    name: "DARK MATTER",
    description:
      "Post-workout recovery accelerator with fast-acting carbs and creatine blend.",
    price: "$54.95",
    category: "preworkout",
    goals: ["muscle", "recovery"],
    whatsappText: "Hi! I'm interested in DARK MATTER.",
  },

  // ── FAT BURNER ────────────────────────────────────────────────────────
  {
    id: "l-carnitin-liquid",
    name: "L-CARNITIN LIQUID",
    description:
      "Liquid L-Carnitine for rapid fat metabolism and clean energy conversion. No stimulants.",
    price: "$24.99",
    category: "fatburner",
    goals: ["fat", "performance"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in L-CARNITIN LIQUID.",
  },
  {
    id: "xtreme-cap",
    name: "XTREME CAP",
    description:
      "Thermogenic fat burner capsule formula. Boosts metabolism and suppresses appetite.",
    price: "$44.99",
    category: "fatburner",
    goals: ["fat"],
    whatsappText: "Hi! I'm interested in XTREME CAP.",
  },
  {
    id: "quema-lonja-gel",
    name: "QUEMA LONJA GEL",
    description:
      "Topical fat-burning gel. Apply directly to stubborn areas for targeted results.",
    price: "$39.99",
    category: "fatburner",
    goals: ["fat"],
    badge: "new",
    whatsappText: "Hi! I'm interested in QUEMA LONJA GEL.",
  },
  {
    id: "te-divina",
    name: "TE DIVINA",
    description:
      "Herbal detox and slimming tea. Natural cleanse to support weight management.",
    price: "$14.99",
    salePrice: "$25.00",
    category: "fatburner",
    goals: ["fat", "health"],
    badge: "sale",
    whatsappText: "Hi! I'm interested in TE DIVINA.",
  },
  {
    id: "xpel-herbal",
    name: "XPEL HERBAL DIURETIC",
    description:
      "Natural herbal diuretic. Eliminate excess water for a leaner, sharper look.",
    price: "$24.95",
    category: "fatburner",
    goals: ["fat"],
    whatsappText: "Hi! I'm interested in XPEL HERBAL DIURETIC.",
  },

  // ── RECOVERY ──────────────────────────────────────────────────────────
  {
    id: "eaa-strong",
    name: "EAA STRONG",
    description:
      "Full spectrum essential amino acids. Fuel muscle protein synthesis and recovery.",
    price: "$34.95",
    category: "recovery",
    goals: ["muscle", "recovery"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in EAA STRONG.",
  },
  {
    id: "eaa-strong-energy",
    name: "EAA STRONG + ENERGY",
    description:
      "EAAs with an added energy complex. Train harder, recover faster, every session.",
    price: "$39.95",
    salePrice: "$44.95",
    category: "recovery",
    goals: ["muscle", "performance", "recovery"],
    badge: "sale",
    whatsappText: "Hi! I'm interested in EAA STRONG + ENERGY.",
  },
  {
    id: "mhp-glutamine-sr",
    name: "MHP GLUTAMINE-SR",
    description:
      "Sustained-release glutamine for enhanced recovery and gut health support.",
    price: "$34.95",
    salePrice: "$44.95",
    category: "recovery",
    goals: ["recovery", "health"],
    badge: "sale",
    whatsappText: "Hi! I'm interested in MHP GLUTAMINE-SR.",
  },
  {
    id: "amino-decanate",
    name: "AMINO DECANATE",
    description:
      "20 amino acids in a full-spectrum formula. Complete recovery and anti-catabolism support.",
    price: "$34.95",
    category: "recovery",
    goals: ["muscle", "recovery"],
    whatsappText: "Hi! I'm interested in AMINO DECANATE.",
  },
  {
    id: "5g-creatina",
    name: "5G DE CREATINA",
    description:
      "Pure 5g creatine monohydrate per serving. Proven strength and power increases.",
    price: "$34.95",
    salePrice: "$44.95",
    category: "recovery",
    goals: ["muscle", "performance"],
    badge: "sale",
    whatsappText: "Hi! I'm interested in 5G DE CREATINA.",
  },

  // ── SUPPORT / WELLNESS ────────────────────────────────────────────────
  {
    id: "secretagogue-one",
    name: "SECRETAGOGUE ONE",
    description:
      "Natural GH secretagogue stack. Supports lean mass, recovery and hormonal balance.",
    price: "$59.99",
    category: "support",
    goals: ["muscle", "recovery"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in SECRETAGOGUE ONE.",
  },
  {
    id: "maca-peruana",
    name: "MACA PERUANA",
    description:
      "Premium Peruvian Maca root for natural energy, libido and hormonal support.",
    price: "$44.95",
    category: "support",
    goals: ["health", "performance"],
    whatsappText: "Hi! I'm interested in MACA PERUANA.",
  },
  {
    id: "meromacho",
    name: "MEROMACHO",
    description:
      "Natural testosterone and vitality support formula for active men.",
    price: "$59.99",
    category: "support",
    goals: ["muscle", "health"],
    whatsappText: "Hi! I'm interested in MEROMACHO.",
  },
  {
    id: "vitafer-l",
    name: "VITAFER-L",
    description:
      "Iron and B-complex nutritive tonic. Supports energy, recovery and immune function.",
    price: "$54.99",
    category: "support",
    goals: ["health", "recovery"],
    whatsappText: "Hi! I'm interested in VITAFER-L.",
  },
  {
    id: "activite-sport",
    name: "ACTIVITE SPORT",
    description:
      "Multivitamin engineered for athletes. Full micronutrient profile for peak performance.",
    price: "$24.99",
    category: "support",
    goals: ["health", "performance"],
    whatsappText: "Hi! I'm interested in ACTIVITE SPORT.",
  },
  {
    id: "bedoyecta",
    name: "BEDOYECTA",
    description:
      "Vitamin B complex injection-alternative. Energy, nerve function and metabolism support.",
    price: "$34.99",
    category: "support",
    goals: ["health", "performance"],
    whatsappText: "Hi! I'm interested in BEDOYECTA.",
  },

  // ── EQUIPMENT ─────────────────────────────────────────────────────────
  {
    id: "olympic-bar",
    name: "OLYMPIC BAR",
    description:
      "Professional-grade Olympic barbell. Built for serious lifters and home gyms.",
    price: "$199.99",
    salePrice: "$259.95",
    category: "equipment",
    goals: ["muscle", "performance"],
    badge: "sale",
    whatsappText: "Hi! I'm interested in the Olympic Bar.",
  },
  {
    id: "barra-olimpica-z",
    name: "BARRA OLIMPICA Z",
    description:
      "EZ curl / Z-bar for tricep and bicep isolation. Ergonomic grip for joint safety.",
    price: "$149.95",
    category: "equipment",
    goals: ["muscle"],
    whatsappText: "Hi! I'm interested in the Barra Olimpica Z.",
  },
  {
    id: "rubber-dumbbell",
    name: "RUBBER DUMBBELL PAIR",
    description:
      "Premium rubber-coated dumbbells. For home or commercial use.",
    price: "From $20.50",
    category: "equipment",
    goals: ["muscle", "performance"],
    whatsappText: "Hi! I'm interested in Rubber Dumbbell Pairs.",
  },
  {
    id: "banco-de-pesas",
    name: "BANCO DE PESAS",
    description:
      "Adjustable weight bench. Incline, flat and decline positions for full chest development.",
    price: "$149.99",
    salePrice: "$199.95",
    category: "equipment",
    goals: ["muscle"],
    badge: "sale",
    whatsappText: "Hi! I'm interested in the Banco de Pesas.",
  },
  {
    id: "rack-mancuernas",
    name: "RACK DE MANCUERNAS",
    description:
      "Heavy-duty dumbbell rack. Keeps your training space organized and professional.",
    price: "$149.99",
    category: "equipment",
    goals: ["muscle"],
    whatsappText: "Hi! I'm interested in the Rack de Mancuernas.",
  },
  {
    id: "rubber-plate",
    name: "RUBBER PLATE 45",
    description:
      "Competition-spec rubber bumper plates. Silent drops, floor-safe design.",
    price: "$49.99",
    category: "equipment",
    goals: ["muscle", "performance"],
    whatsappText: "Hi! I'm interested in Rubber Plate 45.",
  },
  {
    id: "fitnessmat",
    name: "FITNESSMAT",
    description:
      "High-density exercise mat. Yoga, stretching, floor work and core training.",
    price: "$45.00",
    category: "equipment",
    goals: ["health", "recovery"],
    whatsappText: "Hi! I'm interested in the FitnessMAT.",
  },

  // ── ACCESSORIES ───────────────────────────────────────────────────────
  {
    id: "sporting-belt",
    name: "SPORTING BELT",
    description:
      "Professional powerlifting belt. Maximum lumbar support for heavy compound lifts.",
    price: "$64.99",
    category: "accessories",
    goals: ["muscle", "performance"],
    badge: "bestseller",
    whatsappText: "Hi! I'm interested in the Sporting Belt.",
  },
  {
    id: "custom-belt",
    name: "CUSTOM BELT",
    description:
      "Personalized powerlifting belt with custom name or design. Train in your identity.",
    price: "$175.00",
    category: "accessories",
    goals: ["muscle", "performance"],
    badge: "new",
    whatsappText: "Hi! I'm interested in a Custom Belt.",
  },
  {
    id: "gym-backpack",
    name: "GYM BACKPACK",
    description:
      "Spacious gym backpack with dedicated compartments for gear, shoes and supplements.",
    price: "$85.00",
    category: "accessories",
    goals: ["health"],
    whatsappText: "Hi! I'm interested in the Gym Backpack.",
  },
  {
    id: "travel-backpack",
    name: "TRAVEL BACKPACK",
    description:
      "Multi-purpose travel & gym backpack. Built for athletes who never stop moving.",
    price: "$65.00",
    category: "accessories",
    goals: ["health"],
    whatsappText: "Hi! I'm interested in the Travel Backpack.",
  },
  {
    id: "ankle-weights",
    name: "ANKLE WEIGHTS",
    description:
      "Adjustable ankle/wrist weights for resistance training and rehab exercises.",
    price: "$24.99",
    category: "accessories",
    goals: ["muscle", "recovery"],
    whatsappText: "Hi! I'm interested in Ankle/Wrist Weights.",
  },
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  protein: "Protein",
  preworkout: "Pre-Workout",
  fatburner: "Fat Burner",
  recovery: "Recovery",
  equipment: "Equipment",
  accessories: "Accessories",
  support: "Support",
};

export const CATEGORY_GRADIENT: Record<ProductCategory, string> = {
  protein: "from-[#1a1a2e] to-[#16213e]",
  preworkout: "from-[#1a0a0a] to-[#2d0a0a]",
  fatburner: "from-[#1a1a0a] to-[#2a2000]",
  recovery: "from-[#0a1a0a] to-[#001a10]",
  equipment: "from-[#0d0d0d] to-[#1a1a1a]",
  accessories: "from-[#1a0a1a] to-[#0d0010]",
  support: "from-[#0a0d1a] to-[#0a1020]",
};
