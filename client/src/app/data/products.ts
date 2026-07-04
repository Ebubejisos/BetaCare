export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  categoryLabel: string;
  image: string;
  images: string[];
  badge?: "Best Seller" | "New" | "Sale";
  inStock: boolean;
  stockCount: number;
  shortDescription: string;
  description: string;
  usage: string;
  ingredients: string;
  dosage: string;
  rating: number;
  reviewCount: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  gradient: string;
  iconBg: string;
  count: number;
}

const PILLS_IMG = "https://images.unsplash.com/photo-1670850757896-e1b6c3e311ea?w=400&q=80";
const SUPPLEMENTS_IMG = "https://images.unsplash.com/photo-1528272252360-5efd274e36fb?w=400&q=80";
const BOTTLE_IMG = "https://images.unsplash.com/photo-1559087316-6b27308e53f6?w=400&q=80";
const SHELF_IMG = "https://images.unsplash.com/photo-1642055514517-7b52288890ec?w=400&q=80";
const PHARMACIST_IMG = "https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=400&q=80";

export const HERO_IMG = "https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=1200&q=80";
export const PHARMACIST_COUNSELING_IMG = "https://images.unsplash.com/photo-1576091358783-a212ec293ff3?w=600&q=80";

export const categories: Category[] = [
  {
    id: "pain-relief",
    name: "Pain Relief",
    description: "Tablets, gels & patches",
    gradient: "from-red-500 to-orange-400",
    iconBg: "bg-red-100",
    count: 48,
  },
  {
    id: "vitamins",
    name: "Vitamins & Supplements",
    description: "Daily health essentials",
    gradient: "from-emerald-500 to-teal-400",
    iconBg: "bg-emerald-100",
    count: 120,
  },
  {
    id: "baby-care",
    name: "Baby Care",
    description: "Gentle care for little ones",
    gradient: "from-pink-400 to-rose-300",
    iconBg: "bg-pink-100",
    count: 64,
  },
  {
    id: "skin-care",
    name: "Skin Care",
    description: "Moisturisers & sunscreen",
    gradient: "from-purple-500 to-violet-400",
    iconBg: "bg-purple-100",
    count: 86,
  },
  {
    id: "personal-care",
    name: "Personal Care",
    description: "Daily hygiene essentials",
    gradient: "from-blue-500 to-cyan-400",
    iconBg: "bg-blue-100",
    count: 95,
  },
  {
    id: "first-aid",
    name: "First Aid",
    description: "Bandages, kits & antiseptics",
    gradient: "from-amber-500 to-orange-400",
    iconBg: "bg-amber-100",
    count: 37,
  },
];

export const products: Product[] = [
  {
    id: "paracetamol-500",
    name: "Paracetamol 500mg Tablets",
    price: 4.99,
    category: "pain-relief",
    categoryLabel: "Pain Relief",
    image: PILLS_IMG,
    images: [PILLS_IMG, SHELF_IMG, PHARMACIST_IMG],
    badge: "Best Seller",
    inStock: true,
    stockCount: 200,
    shortDescription: "Fast-acting relief for headaches, mild to moderate pain and fever.",
    description:
      "Paracetamol 500mg tablets provide effective relief from mild to moderate pain including headaches, toothache, period pain, and cold & flu symptoms. Suitable for adults and children aged 12 years and over. Each pack contains 32 tablets.",
    usage:
      "Adults and children aged 12 years and over: Take 1–2 tablets every 4–6 hours as needed. Do not take more than 8 tablets in 24 hours. Always take the lowest effective dose. Not suitable for children under 12.",
    ingredients:
      "Each tablet contains: Paracetamol BP 500mg. Excipients: Maize starch, potassium sorbate, purified talc, stearic acid.",
    dosage: "1–2 tablets every 4–6 hours",
    rating: 4.8,
    reviewCount: 1243,
  },
  {
    id: "ibuprofen-400",
    name: "Ibuprofen 400mg Tablets",
    price: 5.49,
    originalPrice: 7.99,
    category: "pain-relief",
    categoryLabel: "Pain Relief",
    image: PILLS_IMG,
    images: [PILLS_IMG, SHELF_IMG],
    badge: "Sale",
    inStock: true,
    stockCount: 175,
    shortDescription: "Anti-inflammatory pain relief for muscle aches and joint pain.",
    description:
      "Ibuprofen 400mg tablets are a non-steroidal anti-inflammatory drug (NSAID) providing effective relief from pain, inflammation and fever. Helps with muscular aches, dental pain, period pain, and rheumatic conditions.",
    usage:
      "Adults and children aged 12+: Take 1 tablet 3 times a day with or after food. Max 3 tablets in 24 hours. Not recommended for children under 12.",
    ingredients:
      "Each tablet contains: Ibuprofen BP 400mg. Excipients: Calcium carbonate, croscarmellose sodium, hypromellose, magnesium stearate.",
    dosage: "1 tablet 3 times daily",
    rating: 4.7,
    reviewCount: 892,
  },
  {
    id: "pholcodine-linctus",
    name: "Pholcodine Linctus 200ml",
    price: 6.99,
    category: "pain-relief",
    categoryLabel: "Pain Relief",
    image: BOTTLE_IMG,
    images: [BOTTLE_IMG, PHARMACIST_IMG],
    inStock: true,
    stockCount: 65,
    shortDescription: "Soothing cough linctus for dry, irritating coughs.",
    description:
      "Pholcodine Linctus BP 0.1% provides relief from dry, irritating coughs. The soothing formulation suppresses the cough reflex for lasting comfort. Suitable for adults and children over 6 years.",
    usage:
      "Adults and children over 12: Take 10ml 3–4 times daily. Children 6–12: Take 5ml 3–4 times daily. Do not use in children under 6.",
    ingredients:
      "Pholcodine 0.1% w/v, citric acid, sodium citrate, benzoic acid, sucrose, caramel, lemon flavour, purified water.",
    dosage: "10ml 3–4 times daily (adults)",
    rating: 4.4,
    reviewCount: 342,
  },
  {
    id: "vitamin-c-1000",
    name: "Vitamin C 1000mg Effervescent",
    price: 8.99,
    category: "vitamins",
    categoryLabel: "Vitamins & Supplements",
    image: BOTTLE_IMG,
    images: [BOTTLE_IMG, SUPPLEMENTS_IMG],
    badge: "New",
    inStock: true,
    stockCount: 85,
    shortDescription: "High-strength Vitamin C with zinc for immune support.",
    description:
      "High-strength Vitamin C 1000mg effervescent tablets with added Zinc. Supports normal immune function, reduces tiredness and fatigue, and contributes to normal collagen formation. Pleasant orange flavour. 20 tablets per tube.",
    usage:
      "Adults: Dissolve 1 tablet in a glass of water (200ml) daily, preferably with a meal. Do not exceed the recommended dose.",
    ingredients:
      "Vitamin C (ascorbic acid) 1000mg, Zinc gluconate 10mg. Excipients: Sodium bicarbonate, citric acid, sorbitol, natural orange flavour.",
    dosage: "1 tablet daily dissolved in water",
    rating: 4.9,
    reviewCount: 567,
  },
  {
    id: "omega-3-1000",
    name: "Omega-3 Fish Oil 1000mg",
    price: 12.99,
    category: "vitamins",
    categoryLabel: "Vitamins & Supplements",
    image: SUPPLEMENTS_IMG,
    images: [SUPPLEMENTS_IMG, BOTTLE_IMG],
    badge: "Best Seller",
    inStock: true,
    stockCount: 112,
    shortDescription: "Pure Omega-3 fish oil for heart and brain health.",
    description:
      "High-quality Omega-3 fish oil capsules providing EPA and DHA fatty acids essential for heart, brain, and eye health. Sourced from responsibly caught fish. Each softgel provides 300mg of total Omega-3 fatty acids.",
    usage: "Adults: Take 1–3 capsules daily with food. Do not exceed the recommended dose.",
    ingredients:
      "Fish Oil 1000mg (providing EPA 180mg, DHA 120mg), Gelatin capsule shell, Glycerol, Antioxidant (E306).",
    dosage: "1–3 capsules daily with food",
    rating: 4.6,
    reviewCount: 445,
  },
  {
    id: "vitamin-d3-4000",
    name: "Vitamin D3 4000IU Softgels",
    price: 9.99,
    category: "vitamins",
    categoryLabel: "Vitamins & Supplements",
    image: BOTTLE_IMG,
    images: [BOTTLE_IMG, SUPPLEMENTS_IMG],
    inStock: true,
    stockCount: 95,
    shortDescription: "High-strength Vitamin D3 for bone, muscle, and immune health.",
    description:
      "High-strength Vitamin D3 4000IU softgels support bone health, muscle function, and normal immune function. D3 is the body's preferred form and is more effectively absorbed than D2. 90 softgels per bottle.",
    usage:
      "Adults: Take 1 softgel daily with a meal. Not recommended for children under 12 without medical advice.",
    ingredients:
      "Vitamin D3 (Cholecalciferol) 100µg (4000IU) in sunflower oil. Capsule shell: Gelatin, Glycerol, Water.",
    dosage: "1 softgel daily",
    rating: 4.7,
    reviewCount: 321,
  },
  {
    id: "zinc-magnesium",
    name: "Zinc & Magnesium Complex",
    price: 14.99,
    category: "vitamins",
    categoryLabel: "Vitamins & Supplements",
    image: SUPPLEMENTS_IMG,
    images: [SUPPLEMENTS_IMG, BOTTLE_IMG],
    badge: "New",
    inStock: true,
    stockCount: 60,
    shortDescription: "Advanced zinc and magnesium formula for sleep and recovery.",
    description:
      "ZMA formula providing Zinc, Magnesium, and Vitamin B6. Zinc supports normal immune function and protein synthesis. Magnesium contributes to normal muscle function and reduction of tiredness and fatigue.",
    usage:
      "Adults: Take 3 capsules daily before bedtime on an empty stomach. Do not exceed the recommended dose.",
    ingredients:
      "Zinc bisglycinate 30mg, Magnesium bisglycinate 450mg, Vitamin B6 10.5mg. Capsule shell: HPMC.",
    dosage: "3 capsules before bedtime",
    rating: 4.5,
    reviewCount: 189,
  },
  {
    id: "baby-wipes",
    name: "WaterWipes Baby Wipes 60pk",
    price: 5.99,
    originalPrice: 7.49,
    category: "baby-care",
    categoryLabel: "Baby Care",
    image: SHELF_IMG,
    images: [SHELF_IMG, PHARMACIST_IMG],
    badge: "Best Seller",
    inStock: true,
    stockCount: 200,
    shortDescription: "99.9% water wipes, gentle enough for newborn skin.",
    description:
      "WaterWipes are made with 99.9% water and a drop of fruit extract, making them the world's purest baby wipes. Safe for newborn skin, even premature skin. Clinically tested and dermatologist approved. 60 wipes per pack.",
    usage:
      "Use to gently clean baby's delicate skin during nappy changes. Remove wipe and use immediately. Do not flush.",
    ingredients: "Water (Aqua) 99.9%, Fruit Extract (Citrus Grandis).",
    dosage: "N/A",
    rating: 4.9,
    reviewCount: 2341,
  },
  {
    id: "baby-powder",
    name: "Johnson's Baby Powder 200g",
    price: 4.49,
    category: "baby-care",
    categoryLabel: "Baby Care",
    image: SHELF_IMG,
    images: [SHELF_IMG, PHARMACIST_IMG],
    inStock: true,
    stockCount: 85,
    shortDescription: "Gentle, silky-smooth powder for delicate baby skin.",
    description:
      "Johnson's Baby Powder with the classic No More Tears formula. Gently absorbs moisture to help keep baby's skin dry and comfortable. Clinically proven mild and gentle. Dermatologist tested.",
    usage:
      "Apply a small amount to hands and gently smooth onto baby's skin after bath. Keep away from baby's face.",
    ingredients: "Talc, Fragrance (Parfum), Zinc Stearate.",
    dosage: "N/A",
    rating: 4.6,
    reviewCount: 876,
  },
  {
    id: "neutrogena-hydro",
    name: "Neutrogena Hydro Boost Gel",
    price: 16.99,
    category: "skin-care",
    categoryLabel: "Skin Care",
    image: BOTTLE_IMG,
    images: [BOTTLE_IMG, SHELF_IMG],
    badge: "Best Seller",
    inStock: true,
    stockCount: 48,
    shortDescription: "Hyaluronic acid gel-cream for intense 24h hydration.",
    description:
      "Neutrogena Hydro Boost Water Gel moisturiser with hyaluronic acid. This oil-free, non-comedogenic gel-cream absorbs quickly and continuously releases hydration. Clinically tested, suitable for sensitive skin.",
    usage:
      "Apply to clean skin in the morning and/or evening. Can be used under SPF or makeup. Suitable for all skin types.",
    ingredients:
      "Aqua, Dimethicone, Glycerin, Phenoxyethanol, Dimethicone/Vinyl Dimethicone Crosspolymer, Hyaluronic Acid, Citric Acid.",
    dosage: "N/A",
    rating: 4.8,
    reviewCount: 1567,
  },
  {
    id: "la-roche-spf50",
    name: "La Roche-Posay Anthelios SPF50+",
    price: 18.99,
    category: "skin-care",
    categoryLabel: "Skin Care",
    image: BOTTLE_IMG,
    images: [BOTTLE_IMG, SHELF_IMG],
    badge: "New",
    inStock: true,
    stockCount: 35,
    shortDescription: "Ultra-light SPF50+ sunscreen for daily face protection.",
    description:
      "La Roche-Posay Anthelios Ultra-Light Fluid SPF50+ provides broad-spectrum UVA/UVB protection. Ultra-light, non-greasy formula absorbs instantly without leaving a white cast. Water-resistant, suitable for sensitive skin.",
    usage:
      "Apply generously 15 minutes before sun exposure. Reapply every 2 hours. Avoid contact with eyes. For external use only.",
    ingredients:
      "Aqua, C12-15 Alkyl Benzoate, Isopropyl Isostearate, Octocrylene, Butyl Methoxydibenzoylmethane, Thermal Spring Water.",
    dosage: "N/A",
    rating: 4.7,
    reviewCount: 723,
  },
  {
    id: "dettol-sanitizer",
    name: "Dettol Hand Sanitizer 250ml",
    price: 2.99,
    category: "personal-care",
    categoryLabel: "Personal Care",
    image: BOTTLE_IMG,
    images: [BOTTLE_IMG, PHARMACIST_IMG],
    inStock: true,
    stockCount: 300,
    shortDescription: "Kills 99.9% of bacteria and viruses. No water needed.",
    description:
      "Dettol Hand Sanitizer gel kills 99.9% of bacteria and viruses when used as directed, including cold and flu viruses. The non-sticky, fast-drying formula cares for your skin while keeping your hands clean.",
    usage:
      "Apply a coin-sized amount to the palm of one hand. Rub hands together until dry. No rinsing required. Use as needed.",
    ingredients: "Ethanol 70% v/v, Aqua, Glycerol, Hydrogen Peroxide.",
    dosage: "N/A",
    rating: 4.5,
    reviewCount: 3421,
  },
  {
    id: "colgate-total",
    name: "Colgate Total Advanced Whitening",
    price: 3.99,
    category: "personal-care",
    categoryLabel: "Personal Care",
    image: SHELF_IMG,
    images: [SHELF_IMG, PHARMACIST_IMG],
    inStock: true,
    stockCount: 150,
    shortDescription: "12-hour antibacterial protection for a healthy mouth.",
    description:
      "Colgate Total Advanced Whitening toothpaste provides 12-hour antibacterial protection for your whole mouth. Fights bacteria on teeth, tongue, cheeks and gums. Provides long-lasting cavity and whitening protection.",
    usage:
      "Brush teeth thoroughly at least twice a day, preferably after meals. Apply a pea-sized amount. Spit out after brushing; do not swallow.",
    ingredients:
      "Sodium Fluoride 0.32% (1450ppm F), Sorbitol, Water, Hydrated Silica, Glycerin, Sodium Lauryl Sulfate.",
    dosage: "N/A",
    rating: 4.6,
    reviewCount: 987,
  },
  {
    id: "listerine-mouthwash",
    name: "Listerine Cool Mint 500ml",
    price: 5.99,
    category: "personal-care",
    categoryLabel: "Personal Care",
    image: BOTTLE_IMG,
    images: [BOTTLE_IMG, SHELF_IMG],
    inStock: true,
    stockCount: 120,
    shortDescription: "Kills up to 99.9% of germs for a healthy mouth.",
    description:
      "Listerine Cool Mint antiseptic mouthwash kills up to 99.9% of germs that brushing misses. Clinically proven to help prevent plaque build-up and gum disease. Provides up to 12 hours of protection.",
    usage:
      "Adults and children 12+: Use 20ml undiluted twice daily after brushing. Swish for 30 seconds, then spit out. Do not swallow.",
    ingredients:
      "Water, Sorbitol Solution, Alcohol 21.6%, Poloxamer 407, Benzoic Acid, Eucalyptol, Menthol, Methyl Salicylate, Thymol.",
    dosage: "20ml twice daily",
    rating: 4.6,
    reviewCount: 764,
  },
  {
    id: "first-aid-kit",
    name: "Complete First Aid Kit 100pc",
    price: 24.99,
    category: "first-aid",
    categoryLabel: "First Aid",
    image: SHELF_IMG,
    images: [SHELF_IMG, PHARMACIST_IMG],
    badge: "Best Seller",
    inStock: true,
    stockCount: 42,
    shortDescription: "100-piece comprehensive first aid kit for home and travel.",
    description:
      "A comprehensive 100-piece first aid kit suitable for home, office, and travel. Includes plasters in assorted sizes, bandages, sterile dressings, antiseptic wipes, scissors, tweezers, and a full colour first aid guide.",
    usage:
      "Store in a cool, dry place. Check contents regularly and replace any used or expired items. Keep out of reach of children.",
    ingredients: "See kit contents list inside packaging.",
    dosage: "N/A",
    rating: 4.8,
    reviewCount: 654,
  },
  {
    id: "elastoplast-plasters",
    name: "Elastoplast Assorted Plasters 40pk",
    price: 3.49,
    category: "first-aid",
    categoryLabel: "First Aid",
    image: PHARMACIST_IMG,
    images: [PHARMACIST_IMG, SHELF_IMG],
    inStock: true,
    stockCount: 200,
    shortDescription: "Flexible, waterproof plasters in three assorted sizes.",
    description:
      "Elastoplast assorted plasters in flexible, waterproof design. 40 plasters in 3 sizes. The soft pad absorbs wound fluid and the comfortable material conforms to your body's movements for all-day wear.",
    usage:
      "Clean and dry the wound. Remove protective strips and apply the pad directly on the wound. Change the plaster regularly. Do not use on deep or infected wounds.",
    ingredients: "Absorbent wound pad, hypoallergenic adhesive, flexible carrier material.",
    dosage: "N/A",
    rating: 4.5,
    reviewCount: 1123,
  },
];

export const featuredProducts = [
  ...products.filter((p) => p.badge === "Best Seller").slice(0, 4),
  ...products.filter((p) => p.badge === "New").slice(0, 2),
  ...products.filter((p) => !p.badge).slice(0, 2),
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductsByCategory = (categoryId: string) =>
  categoryId === "all" ? products : products.filter((p) => p.category === categoryId);
export const getRelatedProducts = (product: Product, limit = 4) =>
  products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
