/**
 * OPTIC KART — Complete Product Catalog Data
 * All 16 products mapped to real images in /img
 * Categories: sunglasses | optical | lenses
 */

const STORE_CONFIG = {
  brandName: "OPTIC KART",
  tagline: "THE VISION KART",
  whatsappNumber: "923308522457",
  phoneDisplay: "+92 330 8522457",
  instagramUrl: "https://www.instagram.com/theoptickart/",
  instagramHandle: "@theoptickart",
  email: "support@theoptickart.pk",
  currency: "PKR",
  freeShippingThreshold: 3500,
  standardShippingFee: 250,
  promoCodes: {
    OPTIC10: { discountPercent: 10, label: "10% Welcome Discount" },
    VISION15: { discountPercent: 15, label: "15% Special Launch Offer" }
  }
};

const PRODUCTS = [
  // ===================== SUNGLASSES (6) =====================
  {
    id: "lacoste-square-gold-trim",
    sku: "OK-SUN-001",
    name: "Lacoste Heritage Square Sunglasses",
    shortName: "Lacoste Square",
    category: "sunglasses",
    categoryLabel: "Sunglasses",
    price: 3450,
    compareAtPrice: 4500,
    badge: "Bestseller",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 14,
    featured: true,
    shortDescription: "Oversized square violet-smoke gradient sunglasses with refined metallic gold trim and protective leather case.",
    description: "Elevate everyday glare protection with the Lacoste Heritage Square Sunglasses. Crafted with a feather-light gold-tone metallic rim and UV400 smoke-violet gradient lenses, this pair balances effortless poolside elegance with all-day driving clarity. Ships complete with the signature branded outer box and snap-button leather pouch.",
    images: [
      { src: "img/product1.jpeg", colorName: "Violet Smoke / Gold", hex: "#54404E" }
    ],
    specs: {
      "Frame Material": "Polished Alloy & Acetate Tips",
      "Lens Protection": "UV400 Gradient Tint",
      "Frame Shape": "Oversized Square",
      "Bridge / Fit": "Universal Medium–Wide Fit",
      "Included in Box": "Branded Hard Box, Leather Case & Microfiber Cloth"
    },
    highlights: [
      "100% UVA & UVB (UV400) sun protection",
      "Scratch-resistant violet-smoke gradient lenses",
      "Lightweight metallic bridge for zero nose fatigue",
      "Includes branded gift box & sleek black leather case"
    ]
  },
  {
    id: "fendi-geometric-metal",
    sku: "OK-SUN-002",
    name: "Fendi Inspired Geometric Dark Sunglasses",
    shortName: "Fendi Geometric",
    category: "sunglasses",
    categoryLabel: "Sunglasses",
    price: 3650,
    compareAtPrice: 4800,
    badge: "Luxury Pick",
    rating: 4.8,
    stockStatus: "In Stock",
    stockCount: 11,
    featured: true,
    shortDescription: "Architectural soft-square dark charcoal sunglasses with metallic silver-gold rim and signature yellow gift box.",
    description: "Designed for bold statement styling, these Fendi-inspired geometric sunglasses feature deep charcoal UV-blocking lenses set inside a precision-cut metallic frame. Comfortable enough for long commutes yet striking enough for weekend outings, delivered in a vibrant collector's box with an embossed brown leather pouch.",
    images: [
      { src: "img/product2.jpeg", colorName: "Charcoal Dark / Gold", hex: "#2A2D34" }
    ],
    specs: {
      "Frame Material": "Stainless Metal Rim",
      "Lens Protection": "UV400 Anti-Glare Dark Tint",
      "Frame Shape": "Geometric Soft Square",
      "Bridge / Fit": "Standard Unisex Fit",
      "Included in Box": "Signature Yellow Box, Embossed Brown Pouch & Cloth"
    },
    highlights: [
      "High-definition dark charcoal lenses reduce harsh sunlight",
      "Modern geometric silhouette suits oval, round, and heart faces",
      "Reinforced metal hinges for lasting durability",
      "Complete gift-ready packaging with embossed leather pouch"
    ]
  },
  {
    id: "cartier-polarized-aviator",
    sku: "OK-SUN-003",
    name: "Cartier Style Polarized Pilot Aviator",
    shortName: "Cartier Aviator",
    category: "sunglasses",
    categoryLabel: "Sunglasses",
    price: 3950,
    compareAtPrice: 5200,
    badge: "Polarized",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 9,
    featured: true,
    shortDescription: "Classic double-bridge polarized jet-black aviators presented in an iconic red box and matching red leather case.",
    description: "Timeless executive authority meets superior optical clarity. Our Cartier Style Pilot Aviators are equipped with true polarized lenses that cut blinding road and water reflections, paired with a slim double-bridge frame. Packaged in a rich crimson hard box with a matching red leather snap case.",
    images: [
      { src: "img/product3.jpeg", colorName: "Jet Black Polarized", hex: "#141414" }
    ],
    specs: {
      "Frame Material": "Brushed Metal Alloy",
      "Lens Protection": "Polarized UV400 Protection",
      "Frame Shape": "Classic Teardrop Aviator",
      "Bridge / Fit": "Double Bridge, Medium–Large Fit",
      "Included in Box": "Crimson Branded Box, Red Leather Case & Cloth"
    },
    highlights: [
      "True polarized lens coating eliminates road & dashboard glare",
      "Iconic double-bridge aviator silhouette",
      "Ultra-comfortable nose pads for extended driving",
      "Delivered in luxury red presentation box & leather pouch"
    ]
  },
  {
    id: "rayban-matte-black-wayfarer",
    sku: "OK-SUN-004",
    name: "Ray-Ban Style Matte Polarized Wayfarer",
    shortName: "Matte Wayfarer",
    category: "sunglasses",
    categoryLabel: "Sunglasses",
    price: 2950,
    compareAtPrice: 3900,
    badge: "Polarized",
    rating: 4.8,
    stockStatus: "In Stock",
    stockCount: 18,
    featured: true,
    shortDescription: "Iconic matte-black square acetate polarized sunglasses with UV400 lenses and classic black case.",
    description: "The world's most versatile frame, refined in a velvety matte-black finish. Built from durable lightweight acetate with polarized dark-grey lenses, these Wayfarers go effortlessly from campus lectures to highway drives while keeping your eyes shielded from 100% UV rays.",
    images: [
      { src: "img/product4.jpeg", colorName: "Matte Obsidian Black", hex: "#1F2227" }
    ],
    specs: {
      "Frame Material": "Matte-Finish Acetate",
      "Lens Protection": "Polarized UV400",
      "Frame Shape": "Classic Square Wayfarer",
      "Bridge / Fit": "Keyhole Comfort Fit (Unisex)",
      "Included in Box": "Silver Box, Classic Black Leather Pouch & Cloth"
    },
    highlights: [
      "Smudge-resistant matte black frame finish",
      "Polarized lenses ideal for bright Pakistani summers",
      "Sturdy 5-barrel inspired hinge feel",
      "Universally flattering unisex fit"
    ]
  },
  {
    id: "rayban-retro-round-double-bridge",
    sku: "OK-SUN-005",
    name: "Retro Round Double-Bridge Sunglasses",
    shortName: "Retro Round",
    category: "sunglasses",
    categoryLabel: "Sunglasses",
    price: 3150,
    compareAtPrice: 4100,
    badge: "Vintage Edit",
    rating: 4.7,
    stockStatus: "In Stock",
    stockCount: 10,
    featured: false,
    shortDescription: "Warm brown gradient round lenses framed in antique-gold metal with an architectural double brow bar.",
    description: "Channel vintage Riviera charm with our Retro Round Double-Bridge Sunglasses. Featuring warm espresso-brown gradient lenses that enhance contrast on sunny days and a slender antique-gold brow bar, this pair adds instant character to both casual and formal outfits.",
    images: [
      { src: "img/product5.jpeg", colorName: "Espresso Brown / Antique Gold", hex: "#6B4423" }
    ],
    specs: {
      "Frame Material": "Antique Gold Metal & Side Rim",
      "Lens Protection": "UV400 Brown Gradient",
      "Frame Shape": "Retro Round Double-Bridge",
      "Bridge / Fit": "Adjustable Nose Pads, Unisex",
      "Included in Box": "Silver Box, Black Leather Pouch & Microfiber Cloth"
    },
    highlights: [
      "Warm brown gradient tint enhances visual contrast",
      "Distinctive double-bridge vintage metal detailing",
      "Lightweight build with ergonomic temple tips",
      "Includes hard box and protective leather pouch"
    ]
  },
  {
    id: "boss-matte-navy-navigator",
    sku: "OK-SUN-006",
    name: "Hugo Boss Style Polarized Navigator",
    shortName: "Boss Navigator",
    category: "sunglasses",
    categoryLabel: "Sunglasses",
    price: 3550,
    compareAtPrice: 4600,
    badge: "Polarized",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 12,
    featured: true,
    shortDescription: "Sharp rectangular matte navy-slate polarized sunglasses with sculpted temples and cream hard case.",
    description: "Tailored for clean masculine minimalism. The Boss Style Polarized Navigator features crisp rectangular lines in a matte slate-navy finish paired with glare-cutting polarized dark lenses. Delivered inside a sleek ivory box with a matching cream snap-clasp case.",
    images: [
      { src: "img/product6.jpeg", colorName: "Matte Navy Slate", hex: "#212B38" }
    ],
    specs: {
      "Frame Material": "Soft-Touch Matte TR90 / Acetate",
      "Lens Protection": "Polarized UV400",
      "Frame Shape": "Rectangular Navigator",
      "Bridge / Fit": "Medium–Wide Fit",
      "Included in Box": "Ivory Box, Cream Leatherette Case & Cloth"
    },
    highlights: [
      "Polarized anti-reflective coating for crystal-clear vision",
      "Bold rectangular flat-top brow line",
      "Soft-touch matte finish prevents slipping",
      "Includes signature ivory box & cream hard case"
    ]
  },

  // ===================== OPTICAL FRAMES (6 — MULTI-IMAGE SLIDER) =====================
  {
    id: "porsche-design-aviator-optical",
    sku: "OK-OPT-007",
    name: "Porsche Design Style Aviator Optical Frame",
    shortName: "Porsche Aviator Frame",
    category: "optical",
    categoryLabel: "Optical Frames",
    price: 2850,
    compareAtPrice: 3600,
    badge: "4 Colors",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 22,
    featured: true,
    shortDescription: "Executive double-bridge square aviator optical frame available in 4 distinct finishes — ready for prescription or blue-cut lenses.",
    description: "Engineered with motorsport-inspired precision, the Porsche Design Style Aviator Optical Frame pairs a sculpted front silhouette with sleek striped temples and a slim top bar. Available in four curated colorways — Tortoise Brown, Translucent Navy, Matte Jet Black, and Smoke Grey — and fully compatible with prescription or anti-blue-light lenses.",
    images: [
      { src: "img/product7img1.jpeg", colorName: "Amber Tortoise Brown", hex: "#5C3317" },
      { src: "img/product7img2.jpeg", colorName: "Translucent Navy Blue", hex: "#1B3B6F" },
      { src: "img/product7img3.jpeg", colorName: "Matte Jet Black", hex: "#1C1C1C" },
      { src: "img/product7img4.jpeg", colorName: "Smoke Translucent Grey", hex: "#5E6368" }
    ],
    specs: {
      "Frame Material": "Lightweight TR90 & Metal Bridge",
      "Lens Compatibility": "Zero Power, Blue-Cut & Prescription Ready",
      "Frame Shape": "Square Double-Bridge Aviator",
      "Weight": "Ultra-light 19g (Frame only)",
      "Included in Box": "Optic Kart Protective Case & Cleaning Cloth"
    },
    highlights: [
      "Available in 4 curated colors (use slider or swatches to preview)",
      "Double-bridge executive architecture for sharp everyday style",
      "Supports single-vision prescription & screen blue-cut lenses",
      "Integrated comfort nose bridge for 12+ hour wear"
    ]
  },
  {
    id: "minimalist-geometric-metal-optical",
    sku: "OK-OPT-008",
    name: "Atelier Oversized Geometric Optical Frame",
    shortName: "Atelier Geometric",
    category: "optical",
    categoryLabel: "Optical Frames",
    price: 2650,
    compareAtPrice: 3400,
    badge: "3 Colors",
    rating: 4.8,
    stockStatus: "In Stock",
    stockCount: 19,
    featured: true,
    shortDescription: "Ultra-slim Korean-inspired oversized geometric wire optical frame in Champagne Gold, Matte Black, and Gold-Black Rim.",
    description: "Featherlight and effortlessly chic, the Atelier Oversized Geometric Optical Frame softens angular features while keeping a barely-there feel on your face. Crafted from hypoallergenic stainless metal with silicone nose pads and clear ergonomic temple tips, it is our top pick for students, designers, and long screen sessions.",
    images: [
      { src: "img/product8img1.jpeg", colorName: "Champagne Gold", hex: "#D4AF6A" },
      { src: "img/product8img2.jpeg", colorName: "Matte Black & Silver", hex: "#202224" },
      { src: "img/product8img3.jpeg", colorName: "Gold & Black Rim", hex: "#8B7542" }
    ],
    specs: {
      "Frame Material": "Hypoallergenic Stainless Steel Alloy",
      "Lens Compatibility": "Blue-Light Filter & High-Index Prescription Ready",
      "Frame Shape": "Oversized Soft Square Geometric",
      "Nose Pads": "Adjustable Soft Silicone Pads",
      "Included in Box": "Optic Kart Hard Case & Microfiber Cloth"
    },
    highlights: [
      "Ultra-thin luxury wire profile in 3 timeless finishes",
      "Adjustable cushioned nose pads prevent pressure marks",
      "Ideal for digital screen blue-cut lens upgrades",
      "Featherweight all-day comfort for study & office work"
    ]
  },
  {
    id: "crystal-clear-acetate-optical",
    sku: "OK-OPT-009",
    name: "Nordic Crystal Acetate Optical Frame",
    shortName: "Nordic Crystal",
    category: "optical",
    categoryLabel: "Optical Frames",
    price: 2450,
    compareAtPrice: 3200,
    badge: "4 Colors",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 25,
    featured: true,
    shortDescription: "Modern translucent acetate rectangular optical frames in 4 trending crystal finishes — Clear, Blush Pink, Smoke Grey & Two-Tone.",
    description: "Clean, luminous, and endlessly wearable. The Nordic Crystal Acetate Optical Frame brings contemporary minimalist fashion to everyday vision care. Choose from Crystal & Charcoal, Pure Ice Crystal, Soft Blush Pink, or Translucent Smoke Grey — each reinforced with a visible metallic core wire inside the temples.",
    images: [
      { src: "img/product9img1.jpeg", colorName: "Crystal & Charcoal", hex: "#9BA3AA" },
      { src: "img/product9img2.jpeg", colorName: "Pure Ice Crystal", hex: "#DCE3E8" },
      { src: "img/product9img3.jpeg", colorName: "Blush Crystal Pink", hex: "#E6C1C8" },
      { src: "img/product9img4.jpeg", colorName: "Translucent Smoke Grey", hex: "#6F7072" }
    ],
    specs: {
      "Frame Material": "High-Clarity Polished Acetate",
      "Lens Compatibility": "Zero Power, Blue-Cut & Prescription Ready",
      "Frame Shape": "Modern Rectangular",
      "Temple Core": "Reinforced Metal Core Hinges",
      "Included in Box": "Optic Kart Protective Case & Cleaning Cloth"
    },
    highlights: [
      "4 trending transparent acetate shades to match every vibe",
      "Durable metal-core temples maintain frame alignment",
      "One-piece sculpted nose bridge for clean comfort",
      "Great for blue-light screen protection or daily prescription"
    ]
  },
  {
    id: "louis-quatorze-classic-round-optical",
    sku: "OK-OPT-010",
    name: "Seoul Classic Round Wire Optical Frame",
    shortName: "Seoul Classic Round",
    category: "optical",
    categoryLabel: "Optical Frames",
    price: 2750,
    compareAtPrice: 3500,
    badge: "4 Colors",
    rating: 4.8,
    stockStatus: "In Stock",
    stockCount: 20,
    featured: false,
    shortDescription: "Delicate Korean-styled classic round metal optical frame with signature hinge detailing in 4 elegant color combinations.",
    description: "Inspired by Seoul boutique eyewear, this Classic Round Wire Optical Frame blends intellectual charm with fine jewelry-like craftsmanship. Accentuated with decorative side-hinge medallions and slim balanced temples, it comes in Gold & Black Enamel, Rose Gold Blush, Matte Jet Black, and Rose Gold & Noir Rim.",
    images: [
      { src: "img/product10img1.jpeg", colorName: "Gold & Black Enamel", hex: "#B99A5B" },
      { src: "img/product10img2.jpeg", colorName: "Rose Gold Blush", hex: "#D9A89C" },
      { src: "img/product10img3.jpeg", colorName: "Matte Jet Black", hex: "#1B1B1B" },
      { src: "img/product10img4.jpeg", colorName: "Rose Gold & Black Rim", hex: "#B8847B" }
    ],
    specs: {
      "Frame Material": "Fine Enamel-Coated Alloy",
      "Lens Compatibility": "Prescription & Blue-Light Filter Ready",
      "Frame Shape": "Classic Full Round",
      "Weight": "16g Featherlight Frame",
      "Included in Box": "Optic Kart Case & Microfiber Cloth"
    },
    highlights: [
      "4 boutique finishes including Rose Gold & Enamel Black",
      "Signature sculpted hinge accents for luxury detail",
      "Softens square and angular jawlines effortlessly",
      "Ready for custom prescription or zero-power blue-cut lenses"
    ]
  },
  {
    id: "crown-panto-metallic-optical",
    sku: "OK-OPT-011",
    name: "Crown Panto Metallic Optical Frame",
    shortName: "Crown Panto Frame",
    category: "optical",
    categoryLabel: "Optical Frames",
    price: 2790,
    compareAtPrice: 3550,
    badge: "3 Colors",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 16,
    featured: true,
    shortDescription: "Signature flat-top Crown Panto geometric frame crafted in ultra-light metal — Gold-Black, Matte Onyx, and Metallic Lavender.",
    description: "A modern twist on vintage French eyewear, our Crown Panto Metallic Optical Frame pairs a crisp flat-cut top rim with gently rounded lower curves. Available in Champagne Gold-Black, Matte Onyx Black, and statement Metallic Lavender, it delivers unmistakable boutique personality.",
    images: [
      { src: "img/product11img1.jpeg", colorName: "Gold & Black Crown", hex: "#C2A462" },
      { src: "img/product11img2.jpeg", colorName: "Matte Onyx Black", hex: "#1E1F22" },
      { src: "img/product11img3.jpeg", colorName: "Metallic Lavender", hex: "#9B7FA0" }
    ],
    specs: {
      "Frame Material": "Lightweight Titanium-Feel Metal Alloy",
      "Lens Compatibility": "Blue-Cut, Photochromic & Prescription Ready",
      "Frame Shape": "Crown Panto / Hexagonal Round",
      "Nose Pads": "Adjustable Cushioned Nose Pads",
      "Included in Box": "Optic Kart Hard Case & Cleaning Cloth"
    },
    highlights: [
      "Trending Crown Panto silhouette flatters almost every face shape",
      "Includes rare Metallic Lavender edition alongside Gold & Onyx",
      "Slender ergonomic arms curve comfortably behind ears",
      "Built for everyday study, office, and screen protection"
    ]
  },
  {
    id: "noir-vintage-round-optical",
    sku: "OK-OPT-012",
    name: "Signature Minimalist Metal Optical Collection",
    shortName: "Signature Metal Frame",
    category: "optical",
    categoryLabel: "Optical Frames",
    price: 2690,
    compareAtPrice: 3450,
    badge: "4 Colors",
    rating: 4.8,
    stockStatus: "In Stock",
    stockCount: 17,
    featured: false,
    shortDescription: "Refined slimline metal optical frame collection featuring Matte Noir, Champagne Gold Rim, Rose Gold Noir, and Pure Gold.",
    description: "Understated sophistication for every wardrobe. Our Signature Minimalist Metal Collection combines crisp enamel rim outlining with whisper-thin sculpted temples and soft nose pads. Explore all four versatile metallic editions using the gallery slider below.",
    images: [
      { src: "img/product12img1.jpeg", colorName: "Matte Noir Black", hex: "#191B1E" },
      { src: "img/product12img2.jpeg", colorName: "Champagne Gold Rim", hex: "#D1B579" },
      { src: "img/product12img3.jpeg", colorName: "Rose Gold & Noir", hex: "#D29B8E" },
      { src: "img/product12img4.jpeg", colorName: "Pure Champagne Gold", hex: "#DEC792" }
    ],
    specs: {
      "Frame Material": "Anti-Corrosion Lightweight Metal",
      "Lens Compatibility": "Zero Power, Blue-Cut & Prescription Ready",
      "Frame Shape": "Soft Round & Crown Hybrid",
      "Finish": "Electroplated Satin & Enamel Rim",
      "Included in Box": "Optic Kart Hard Case & Microfiber Cloth"
    },
    highlights: [
      "4 luxury metallic finishes in one signature collection",
      "Sweat-resistant electroplated finish built for humid weather",
      "Ultra-light nose bridge prevents sliding",
      "Pair with Blue-Cut lenses for effortless screen comfort"
    ]
  },

  // ===================== CONTACT LENSES (4) =====================
  {
    id: "dahab-soft-contact-lenses",
    sku: "OK-LNS-013",
    name: "Dahab Luxury Soft Contact Lenses",
    shortName: "Dahab Lenses",
    category: "lenses",
    categoryLabel: "Contact Lenses",
    price: 2800,
    compareAtPrice: 3400,
    badge: "Original Brand",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 24,
    featured: true,
    shortDescription: "Authentic Dahab Soft Contact Lenses featuring Lumirere Blue, Satin Gray & Mix #30 — breathable high-hydration daily & monthly comfort.",
    description: "Known across the Middle East and South Asia for luminous natural coverage even on dark brown eyes, Dahab Soft Contact Lenses deliver breathable hydration and rich multidimensional pigments. Select your preferred signature shade and receive sealed authentic packaging with a complimentary lens storage case.",
    images: [
      { src: "img/dahab lense.jpeg", colorName: "Lumirere Blue / Satin Gray Pack", hex: "#C5A059" }
    ],
    lensShades: ["Lumirere Blue #1", "Satin Gray", "Solitaire Hazel", "Mix #30 Assorted"],
    specs: {
      "Brand": "Dahab Official Soft Contact Lenses",
      "Water Content": "38% – 42% High-Hydration Polymacon",
      "Diameter / BC": "14.8mm | Base Curve 8.6mm",
      "Usage Duration": "Daily / Monthly Options (Up to 6 Months)",
      "Included in Box": "Sealed Authentic Dahab Pack + Free Lens Case"
    },
    highlights: [
      "Rich pigment coverage specially designed for dark eyes",
      "High oxygen permeability for comfortable wedding & event wear",
      "Available in Cosmetic (0.00) and Prescription Powers",
      "100% sealed authentic stock with hygiene guarantee"
    ]
  },
  {
    id: "optiano-see-clear-contact-lenses",
    sku: "OK-LNS-014",
    name: "Optiano See Clear & HD Soft Contact Lenses",
    shortName: "Optiano See Clear",
    category: "lenses",
    categoryLabel: "Contact Lenses",
    price: 2250,
    compareAtPrice: 2800,
    badge: "FDA & CE Certified",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 30,
    featured: true,
    shortDescription: "Korean-made Optiano See Clear & HD Blue-Tint soft contact lenses — crystal-sharp vision with UV blocking & all-day moisture.",
    description: "Engineered in Korea with FDA and CE quality certifications, the Optiano See Clear & HD Collection is crafted for everyday prescription wearers who refuse dry, irritated eyes. Features a subtle handling blue tint for effortless insertion and UV-blocking HD optics for crisp focus from morning to midnight.",
    images: [
      { src: "img/optiano lense.jpeg", colorName: "Clear HD (Subtle Handling Blue Tint)", hex: "#8AB7D9" }
    ],
    lensShades: ["See Clear Yearly Vial (Pair)", "Optiano HD 6-Lens Monthly Pack"],
    specs: {
      "Origin & Certification": "Made in Korea | FDA & CE Certified",
      "Water Content": "42% Moisture Lock Polyhema",
      "UV Protection": "Built-in UV Blocking Layer",
      "Power Range": "0.00 to -8.00 (Mention power at checkout)",
      "Included in Box": "Sterile Sealed Vials / Blister Pack + Free Case"
    },
    highlights: [
      "Made in Korea — FDA & CE safety certified",
      "Subtle visibility blue tint makes handling effortless",
      "HD aspheric optics deliver sharp night-driving clarity",
      "Ideal for daily university, office, and active wear"
    ]
  },
  {
    id: "bella-glam-4shade-lenses",
    sku: "OK-LNS-015",
    name: "Aura Glam Natural Colored Lenses (4 Shades)",
    shortName: "Aura Glam Lenses",
    category: "lenses",
    categoryLabel: "Contact Lenses",
    price: 1950,
    compareAtPrice: 2500,
    badge: "4 Shades",
    rating: 4.8,
    stockStatus: "In Stock",
    stockCount: 28,
    featured: true,
    shortDescription: "Luminous multi-tone colored lenses with subtle sunburst iris blending — Hazel Gray, Emerald Green, Honey Amber & Ice Blue.",
    description: "Transform your gaze naturally with the Aura Glam Colored Lens Collection. Each shade is printed using micro-dot sunburst technology that blends seamlessly over dark irises without harsh edges. Swipe through the 4 real-eye previews or tap a shade swatch below to choose your favorite tone.",
    images: [
      { src: "img/lense1img1.jpeg", colorName: "Sunburst Hazel Gray", hex: "#8E8B7A" },
      { src: "img/lense1img2.jpeg", colorName: "Emerald Forest Green", hex: "#4D8A5A" },
      { src: "img/lense1img4.jpeg", colorName: "Warm Honey Amber", hex: "#C9B06A" },
      { src: "img/lense1img5.jpeg", colorName: "Glacier Ice Blue", hex: "#76A8BE" }
    ],
    specs: {
      "Lens Type": "Soft Multi-Tone Colored Contact Lenses",
      "Water Content": "40% Breathable Hydrogel",
      "Diameter / BC": "14.5mm | Base Curve 8.6mm",
      "Wear Cycle": "Up to 6 Months with Proper Solution Care",
      "Included in Box": "1 Pair Sealed Lenses + Free Travel Kit Case"
    },
    highlights: [
      "4 stunning real-eye shades — preview all in the gallery slider",
      "Natural starburst iris pattern blends smoothly on dark brown eyes",
      "Feather-soft edges prevent eyelid friction",
      "Includes complimentary Optic Kart lens case"
    ]
  },
  {
    id: "velvet-mist-collection-lenses",
    sku: "OK-LNS-016",
    name: "Velvet Mist Soft-Ring Lenses (4 Shades)",
    shortName: "Velvet Mist Lenses",
    category: "lenses",
    categoryLabel: "Contact Lenses",
    price: 2100,
    compareAtPrice: 2700,
    badge: "4 Shades",
    rating: 4.9,
    stockStatus: "In Stock",
    stockCount: 21,
    featured: false,
    shortDescription: "Ultra-natural soft limbal-ring colored lenses in Ocean Aqua, Slate Charcoal, Silver Mist, and Olive Hazel.",
    description: "Designed for an authentic, 'born-with-it' eye glow, the Velvet Mist Collection pairs ultra-fine pigment stippling with a delicate defining ring. Whether you love icy Silver Mist or earthy Olive Hazel, every pair stays hydrated and comfortable for up to 10 hours of continuous wear.",
    images: [
      { src: "img/lense2img1.jpeg", colorName: "Ocean Aqua Blue", hex: "#4E8397" },
      { src: "img/lense2img3.jpeg", colorName: "Slate Charcoal Gray", hex: "#636B78" },
      { src: "img/lense2img4.jpeg", colorName: "Silver Mist Pearl", hex: "#98A0A8" },
      { src: "img/lense2img5.jpeg", colorName: "Olive Hazel Green", hex: "#7C8267" }
    ],
    specs: {
      "Lens Type": "Soft-Ring Natural Colored Contact Lenses",
      "Water Content": "42% High-Comfort Hydrogel",
      "Diameter / BC": "14.2mm Natural Fit | Base Curve 8.6mm",
      "Wear Cycle": "6-Month Replacement Schedule",
      "Included in Box": "1 Pair Sterile Lenses + Complimentary Lens Case"
    },
    highlights: [
      "4 soft, ultra-realistic everyday shades",
      "14.2mm natural diameter avoids an artificial oversized look",
      "Subtle limbal ring adds depth and sparkle",
      "Breathable hydrogel keeps eyes fresh for events & daily wear"
    ]
  }
];

const LENS_UPGRADES = {
  optical: [
    { id: "frame-only", label: "Frame Only (Demo Lenses)", extraPrice: 0 },
    { id: "blue-cut", label: "Zero-Power Blue-Cut Anti-Glare (+PKR 1,200)", extraPrice: 1200 },
    { id: "single-vision", label: "Single Vision Prescription + Anti-Glare (+PKR 1,800)", extraPrice: 1800 }
  ],
  lenses: [
    { id: "zero-power", label: "0.00 Cosmetic / Plano (No Power)", extraPrice: 0 },
    { id: "with-power", label: "With Eye Power (-0.50 to -6.00) (+PKR 350)", extraPrice: 350 }
  ],
  sunglasses: [
    { id: "standard-uv", label: "Original UV400 / Polarized Sun Lenses (Included)", extraPrice: 0 }
  ]
};

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
}

function formatPKR(amount) {
  return "PKR " + Number(amount).toLocaleString("en-PK");
}

