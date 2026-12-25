/**
 * NexusStore - Modern E-Commerce Platform JavaScript
 * Full-featured client-side store logic with persistent Cart, Wishlist,
 * Dynamic Filtering, Variant Selectors, Coupon Engine, Quick View, and Simulated Checkout.
 * Developed by Bhuvi Rathore
 */

// ==========================================
// 1. PRODUCT CATALOG DATA (WITH ALL IPHONE VARIANTS)
// ==========================================
const COLOR_HEX_MAP = {
  'Space Black': '#1e2022',
  'Silver': '#d1d5db',
  'Cosmic Orange': '#e86a2c',
  'Deep Blue': '#283655',
  'Sky Blue': '#bfdbfe',
  'Light Gold': '#e5d3b3',
  'Cloud White': '#f8fafc',
  'Lavender': '#d8b4fe',
  'Mist Blue': '#93c5fd',
  'Sage': '#a3b899',
  'White': '#f8fafc',
  'Black': '#18181b',
  'Black Titanium': '#27272a',
  'Desert Titanium': '#c9ad93',
  'Natural Titanium': '#a8a29e',
  'White Titanium': '#f1f5f9',
  'Pink': '#f472b6',
  'Ultramarine': '#6366f1',
  'Teal': '#5eead4',
  'Blue Titanium': '#334155',
  'Blue': '#60a5fa',
  'Green': '#86efac',
  'Yellow': '#fde047',
  'Midnight': '#1e293b',
  'Starlight': '#f5f5f4',
  'Purple': '#c4b5fd',
  '(PRODUCT)RED': '#dc2626',
  'Midnight Blue': '#1e3a8a',
  'Classic White': '#f8fafc',
  'Silver Metallic': '#cbd5e1',
  'Carbon Black': '#18181b',
  'Silver Grey': '#94a3b8',
  'Shell White': '#f8fafc',
  'Silver Aluminum': '#cbd5e1',
  'Jet Black': '#111827',
  'Rose Gold': '#e0b09e',
  'Graphite Black': '#27272a',
  'Pale Grey': '#e2e8f0',
  'Titanium Silverblue': '#8ea4c2',
  'Titanium Black': '#1c1e22',
  'Titanium Gray': '#8b8d91',
  'Titanium Violet': '#6b5b7b',
  'Icyblue': '#c7dcf0',
  'Navy': '#1e293b',
  'Mint': '#9be0c8',
  'Silver Shadow': '#a8b0bc',
  'Awesome Iceblue': '#cbe4f9',
  'Awesome Navy': '#232f46',
  'Awesome Lilac': '#d4c1ec',
  'Apricot Crush': '#f4a27e',
  'Raisin Black': '#242126',
  'Jazzy Green': '#76c893',
  'Groovy Violet': '#7c62b8',
  'Ash Black': '#1f2328',
  'Denim Black': '#1e2430',
  'Light Green': '#a8e6cf',
  'Cobalt Violet': '#5b4b8a',
  'Burgundy Titanium': '#6d2e3d',
  'Deep Purple': '#584472',
  'Champagne Gold': '#e6d3b3',
  'Obsidian': '#1f2326',
  'Porcelain': '#f4f1ea',
  'Hazel': '#7b847a',
  'Rose Quartz': '#e8b9c2',
  'Desert Silver': '#d8dce3',
  'Space Grey': '#4b5563',
  'Pearl White': '#f8f7f4',
  'Marble White': '#edeae4',
  'Granite Black': '#202226',
  'Cosmos Black': '#16191e',
  'Rose Red': '#b91c3b',
  'Titanium Blue': '#416694',
  'Meteor Grey': '#64748b',
  'Phoenix Gold': '#d9b571',
  'Midnight Ocean': '#1b365d',
  'Arctic Dawn': '#e7eef6',
  'Black Eclipse': '#17191c',
  'Nebula Noir': '#1e2229',
  'Astral Trail': '#c8cfd9',
  'Mercurial Silver': '#c9d0d8',
  'Marble Sand': '#e3d5c1',
  'Silver Chrome': '#cdd3db',
  'Liquid Silver': '#dce1e8',
  'Spectre Blue': '#4b6c9e',
  'Titan Black': '#1c1d21',
  'Summit White': '#f8fafc',
  'Indigo Wash': '#2f4b7c',
  'Pitch Black': '#16181c',
  'Blush Pink': '#e5b9be',
  'Vienna Roast': '#4a2c18',
  'Natural Gold': '#d9b571',
  'Himalayan Pink': '#f3b8c0',
  'Amber Gold': '#d97706',
  'Clear Matte': '#e2e8f0',
  'Amber Glass': '#b46924',
  'Ultra Light': '#f1f5f9',
  'Matte White': '#f8fafc',
  'Cherry Red': '#b91c1c',
  'Matte Black': '#1f2328',
  'Nickel Gold': '#d4af37',
  'Natural Willow': '#e6cfa3',
  'Aqua Blue': '#0ea5e9',
  'Eclipse Gray': '#334155',
  'Platinum Silver': '#d1d5db',
  'Nightfall Black': '#18181b',
  'Sandstone White': '#eae6df'
};

const PRODUCTS = [
  // --- LAPTOPS ---
  {
    id: 'p1',
    name: 'MacBook Pro 16" M3 Max',
    category: 'laptops',
    categoryLabel: 'Laptops',
    image: 'assets/products/macbook-pro-16-m3-max.webp',
    price: 329900,
    oldPrice: 349900,
    tag: 'tag-popular',
    tagText: 'Bestseller',
    icon: 'fa-laptop',
    rating: 4.9,
    reviews: 142,
    storages: ['1TB SSD', '2TB SSD', '4TB SSD'],
    storagePrices: { '1TB SSD': 0, '2TB SSD': 40000, '4TB SSD': 100000 },
    colors: ['Space Black', 'Silver'],
    colorImages: {
      'Space Black': 'assets/products/macbook-pro-16-m3-max.webp',
      'Silver': 'assets/products/colors/macbook-pro-silver.png'
    },
    description: 'Apple M3 Max chip with 14-core/16-core CPU, 36GB Unified Memory, 1TB SSD, and 16.2" Liquid Retina XDR display with ProMotion 120Hz.',
    warranty: '1-Year Apple Limited Warranty + 90-Day Support',
    specs: [
      'Apple M3 Max 14/16-Core CPU & 30/40-Core GPU',
      '36GB Unified Memory + 1TB Fast NVMe SSD',
      '16.2" Liquid Retina XDR (1600 nits peak)',
      'Up to 22 Hours Battery Life & MagSafe 3'
    ]
  },
  {
    id: 'lap_rog_g16',
    name: 'ASUS ROG Zephyrus G16 OLED',
    category: 'laptops',
    categoryLabel: 'Laptops',
    image: 'assets/products/laptop-rog-zephyrus.jpg',
    price: 189990,
    oldPrice: 209990,
    tag: 'tag-new',
    tagText: 'OLED Gaming',
    icon: 'fa-laptop',
    rating: 4.8,
    reviews: 84,
    warranty: '2-Year ASUS ROG On-Site Warranty',
    storages: ['16GB / 1TB SSD', '32GB / 2TB SSD'],
    storagePrices: { '16GB / 1TB SSD': 0, '32GB / 2TB SSD': 32000 },
    colors: ['Eclipse Gray'],
    colorImages: {
      'Eclipse Gray': 'assets/products/laptop-rog-zephyrus.jpg'
    },
    description: 'Ultra-slim CNC aluminum gaming & creator laptop featuring a 240Hz ROG Nebula OLED display, Intel Core Ultra 9 processor, and RTX 4070 graphics.',
    specs: [
      '16" 2.5K 240Hz ROG Nebula OLED Display',
      'Intel Core Ultra 9 + NVIDIA RTX 4070 GPU',
      'Slash Lighting CNC Aluminum Chassis (1.85kg)',
      'Tri-Fan Cooling with Liquid Metal Thermal Compound'
    ]
  },
  {
    id: 'lap_dell_xps15',
    name: 'Dell XPS 15 OLED',
    category: 'laptops',
    categoryLabel: 'Laptops',
    image: 'assets/products/laptop-dell-xps15.jpg',
    price: 164990,
    oldPrice: 184990,
    tag: 'tag-popular',
    tagText: 'Creator Pick',
    icon: 'fa-laptop',
    rating: 4.7,
    reviews: 112,
    warranty: '1-Year Dell Premium Support',
    storages: ['16GB / 512GB SSD', '32GB / 1TB SSD'],
    storagePrices: { '16GB / 512GB SSD': 0, '32GB / 1TB SSD': 25000 },
    colors: ['Platinum Silver'],
    colorImages: {
      'Platinum Silver': 'assets/products/laptop-dell-xps15.jpg'
    },
    description: 'Precision-crafted 15.6-inch 3.5K InfinityEdge OLED touchscreen laptop paired with a woven carbon-fiber palm rest and quad studio speakers.',
    specs: [
      '15.6" 3.5K InfinityEdge OLED Anti-Reflective Touch',
      'Intel Core i7 H-Series + 32GB DDR5 Support',
      'CNC Machined Aluminum & Carbon-Fiber Deck',
      'Dual Thunderbolt 4 Ports & SD Card Reader'
    ]
  },
  {
    id: 'lap_thinkpad_x1',
    name: 'Lenovo ThinkPad X1 Carbon Gen 12',
    category: 'laptops',
    categoryLabel: 'Laptops',
    image: 'assets/products/laptop-thinkpad-x1.jpg',
    price: 149990,
    oldPrice: 169990,
    tag: 'tag-deal',
    tagText: 'Business Pro',
    icon: 'fa-laptop',
    rating: 4.9,
    reviews: 96,
    warranty: '3-Year Lenovo Premier Warranty',
    storages: ['16GB / 512GB SSD', '32GB / 1TB SSD'],
    storagePrices: { '16GB / 512GB SSD': 0, '32GB / 1TB SSD': 22000 },
    colors: ['Carbon Black'],
    colorImages: {
      'Carbon Black': 'assets/products/laptop-thinkpad-x1.jpg'
    },
    description: 'Featherlight 1.09kg MIL-STD-810H business flagship engineered with recycled carbon fiber, legendary tactile keyboard, and dual Thunderbolt 4.',
    specs: [
      '14" 2.8K 120Hz OLED Anti-Glare Display',
      'MIL-STD-810H Certified Carbon Weave Chassis',
      'Dolby Voice AI Mic Array & FHD IR Privacy Camera',
      'Rapid Charge (0–80% in 60 Mins) Ultrabook'
    ]
  },
  {
    id: 'lap_hp_spectre',
    name: 'HP Spectre x360 14 OLED',
    category: 'laptops',
    categoryLabel: 'Laptops',
    image: 'assets/products/laptop-hp-spectre.jpg',
    price: 142990,
    oldPrice: 158990,
    tag: 'tag-new',
    tagText: '2-in-1 Convertible',
    icon: 'fa-laptop',
    rating: 4.8,
    reviews: 69,
    warranty: '1-Year HP On-Site Care Warranty',
    storages: ['16GB / 1TB SSD', '32GB / 2TB SSD'],
    storagePrices: { '16GB / 1TB SSD': 0, '32GB / 2TB SSD': 24000 },
    colors: ['Nightfall Black'],
    colorImages: {
      'Nightfall Black': 'assets/products/laptop-hp-spectre.jpg'
    },
    description: 'Gem-cut convertible 2-in-1 laptop featuring a 360-degree hinge, 9MP AI privacy camera, haptic ForcePad, and vivid 2.8K IMAX Enhanced OLED screen.',
    specs: [
      '14" 2.8K 120Hz OLED Touchscreen (360° Hinge)',
      'Intel Evo Core Ultra 7 + Intel Arc Graphics',
      'HP Rechargeable Tilt Pen Compatible',
      'Poly Studio Tuned Quad Speakers & Wi-Fi 7'
    ]
  },

  // --- ALL IPHONE VARIANTS (SMARTPHONES) ---
  // --- NEXT-GEN IPHONE 18 SERIES ---
  {
    id: 'p2_18promax',
    name: 'iPhone 18 Pro Max',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-18-pro-max.jpg',
    price: 159900,
    oldPrice: null,
    tag: 'tag-new',
    tagText: '2026 Flagship',
    icon: 'fa-mobile-screen',
    rating: 5.0,
    reviews: 64,
    storages: ['256GB', '512GB', '1TB', '2TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000, '2TB': 80000 },
    colors: ['Burgundy Titanium', 'Space Black', 'Natural Titanium'],
    colorImages: {
      'Burgundy Titanium': 'assets/products/iphone-18-pro-max.jpg',
      'Space Black': 'assets/products/colors/iphone-18-pro-max-space-black.jpg',
      'Natural Titanium': 'assets/products/colors/iphone-18-pro-max-natural-titanium.jpg'
    },
    description: 'Flagship iPhone 18 Pro Max powered by the 2nm A20 Pro chip, featuring a 6.9-inch 120Hz ProMotion display, variable-aperture 48MP Fusion camera system, and precision Titanium build.',
    specs: [
      'A20 Pro 2nm Chip with Next-Gen Neural Engine',
      '6.9" 120Hz ProMotion Super Retina XDR Display',
      'Variable-Aperture Triple 48MP Fusion Camera',
      'C2 5G Modem & Aerospace-Grade Titanium Frame'
    ]
  },
  {
    id: 'p2_18pro',
    name: 'iPhone 18 Pro',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-18-pro.jpg',
    price: 144900,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'Pro Flagship',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 52,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Deep Purple', 'Burgundy Titanium', 'Silver'],
    colorImages: {
      'Deep Purple': 'assets/products/iphone-18-pro.jpg',
      'Burgundy Titanium': 'assets/products/colors/iphone-18-pro-burgundy.jpg',
      'Silver': 'assets/products/colors/iphone-18-pro-silver.jpg'
    },
    description: 'Compact Pro powerhouse featuring a 6.3-inch 120Hz ProMotion display, A20 Pro silicon, variable-aperture 48MP main sensor, and multi-spectral pro imaging.',
    specs: [
      'A20 Pro 2nm Chip with Apple Intelligence',
      '6.3" ProMotion 1-120Hz Always-On OLED',
      '48MP Variable-Aperture Triple Pro Camera',
      'Solid-State Action & Camera Control Buttons'
    ]
  },
  {
    id: 'p2_18air',
    name: 'iPhone 18 Air (Ultra-Slim)',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-18-air.jpg',
    price: 124900,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'Ultra-Slim',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 48,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Champagne Gold', 'Sky Blue', 'Cloud White', 'Space Black'],
    colorImages: {
      'Champagne Gold': 'assets/products/iphone-18-air.jpg',
      'Sky Blue': 'assets/products/colors/iphone-18-air-sky-blue.jpg',
      'Cloud White': 'assets/products/colors/iphone-18-air-cloud-white.jpg',
      'Space Black': 'assets/products/colors/iphone-18-air-space-black.jpg'
    },
    description: 'Featherweight 5.5mm Titanium iPhone 18 Air featuring a 6.5-inch 120Hz ProMotion display, A20 chip, high-density silicon-carbon battery, and 48MP Fusion camera bar.',
    specs: [
      '5.5mm Ultra-Slim Titanium Chassis',
      '6.5" 120Hz ProMotion Super Retina XDR Display',
      'A20 Chip with On-Device Apple Intelligence',
      '48MP Fusion Main Camera & High-Density Battery'
    ]
  },
  {
    id: 'p2_18',
    name: 'iPhone 18',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-18.jpg',
    price: 89900,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'New Release',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 76,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 20000 },
    colors: ['Teal', 'Lavender', 'Midnight', 'Starlight'],
    colorImages: {
      'Teal': 'assets/products/iphone-18.jpg',
      'Lavender': 'assets/products/colors/iphone-18-lavender.jpg',
      'Midnight': 'assets/products/colors/iphone-18-midnight.jpg',
      'Starlight': 'assets/products/colors/iphone-18-starlight.jpg'
    },
    description: 'The latest standard iPhone 18 with a 6.3-inch 120Hz ProMotion display, next-gen A20 chip, 256GB base storage, C2 5G modem, and Dual 48MP Fusion camera system.',
    specs: [
      '6.3" Super Retina XDR with 120Hz ProMotion',
      'A20 Chip with Next-Gen Neural Engine',
      'Dual 48MP Fusion Camera System',
      '256GB Base Storage & All-Day Battery Life'
    ]
  },

  // --- NEXT-GEN IPHONE 17 SERIES ---
  {
    id: 'p2_17promax',
    name: 'iPhone 17 Pro Max',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-17-pro-max.jpg',
    price: 149900,
    oldPrice: null,
    tag: 'tag-new',
    tagText: '2026 Flagship',
    icon: 'fa-mobile-screen',
    rating: 5.0,
    reviews: 110,
    storages: ['256GB', '512GB', '1TB', '2TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000, '2TB': 80000 },
    colors: ['Cosmic Orange', 'Deep Blue', 'Silver'],
    colorImages: {
      'Cosmic Orange': 'assets/products/iphone-17-pro-max.jpg',
      'Deep Blue': 'assets/products/iphone-17-pro.jpg',
      'Silver': 'assets/products/colors/iphone-17-pro-silver.png'
    },
    description: 'Flagship iPhone 17 Pro Max powered by the A19 Pro processor with vapor chamber cooling, triple 48MP Fusion cameras with telephoto zoom, and 6.9-inch Super Retina XDR display.',
    specs: [
      'A19 Pro Chip with Vapor Chamber Thermal Design',
      '6.9" 120Hz ProMotion Super Retina XDR Display',
      'Triple 48MP Fusion Camera System',
      'Ceramic Shield 2 Front & Unibody Build'
    ]
  },
  {
    id: 'p2_17pro',
    name: 'iPhone 17 Pro',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-17-pro.jpg',
    price: 134900,
    oldPrice: null,
    tag: 'tag-popular',
    tagText: 'Pro Flagship',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 95,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Deep Blue', 'Cosmic Orange', 'Silver'],
    colorImages: {
      'Deep Blue': 'assets/products/iphone-17-pro.jpg',
      'Cosmic Orange': 'assets/products/iphone-17-pro-max.jpg',
      'Silver': 'assets/products/colors/iphone-17-pro-silver.png'
    },
    description: 'Compact Pro powerhouse featuring a 6.3-inch 120Hz ProMotion display, A19 Pro silicon, vapor chamber cooling, and triple 48MP Fusion pro camera system.',
    specs: [
      'A19 Pro Chip with Apple Intelligence',
      '6.3" ProMotion 1-120Hz Always-On OLED',
      '48MP Pro Fusion Triple Camera System',
      'Camera Control & Action Button'
    ]
  },
  {
    id: 'p2_17air',
    name: 'iPhone 17 Air (Ultra-Slim)',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-17-air.jpg',
    price: 119900,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'Ultra-Slim',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 140,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Sky Blue', 'Light Gold', 'Cloud White', 'Space Black'],
    colorImages: {
      'Sky Blue': 'assets/products/iphone-17-air.jpg',
      'Light Gold': 'assets/products/colors/iphone-17-air-light-gold.png',
      'Cloud White': 'assets/products/colors/iphone-17-air-cloud-white.png',
      'Space Black': 'assets/products/colors/iphone-17-air-space-black.png'
    },
    description: 'The thinnest iPhone ever engineered with a titanium frame, 6.5-inch ProMotion display, A19 Pro performance, and 48MP Fusion camera.',
    specs: [
      'Ultra-Thin Titanium Chassis',
      '6.5" 120Hz ProMotion Super Retina XDR Display',
      'A19 Pro Chip with Apple Intelligence',
      '48MP Fusion Main Camera & Center Stage Front'
    ]
  },
  {
    id: 'p2_17',
    name: 'iPhone 17',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-17.jpg',
    price: 82900,
    oldPrice: null,
    tag: 'tag-popular',
    tagText: '120Hz Base',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 210,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 20000 },
    colors: ['Lavender', 'Mist Blue', 'Black'],
    colorImages: {
      'Lavender': 'assets/products/iphone-17.jpg',
      'Mist Blue': 'assets/products/colors/iphone-17-mist-blue.png',
      'Black': 'assets/products/colors/iphone-17-black.png'
    },
    description: 'The standard iPhone redefined with a 6.3-inch 120Hz ProMotion display, A19 chip, 256GB base storage, and Dual 48MP Fusion camera system.',
    specs: [
      '6.3" Super Retina XDR with 120Hz ProMotion',
      'A19 Chip with Next-Gen Neural Engine',
      'Dual 48MP Fusion Camera System',
      '256GB Base Storage & Fast USB-C Charging'
    ]
  },

  // --- IPHONE 16 SERIES ---
  {
    id: 'p2_16promax',
    name: 'iPhone 16 Pro Max',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-16-pro-max.jpg',
    price: 134900,
    oldPrice: 144900,
    tag: 'tag-deal',
    tagText: '₹10K OFF',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 320,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Black Titanium', 'Desert Titanium', 'Natural Titanium', 'White Titanium'],
    colorImages: {
      'Black Titanium': 'assets/products/iphone-16-pro-max.jpg',
      'Desert Titanium': 'assets/products/colors/iphone-16-pro-desert.png',
      'Natural Titanium': 'assets/products/iphone-15-pro-max.jpg',
      'White Titanium': 'assets/products/iphone-16-pro.jpg'
    },
    description: 'Grade 5 Titanium flagship with tactile Camera Control, 48MP Fusion camera with 5x Telephoto zoom, and A18 Pro 3nm chip.',
    specs: [
      'A18 Pro Bionic 3nm Chip with 6-core GPU',
      '6.9" Super Retina XDR with ProMotion 120Hz',
      '48MP Fusion + 48MP Ultra-Wide + 5x Telephoto',
      'Tactile Camera Control & Action Button'
    ]
  },
  {
    id: 'p2_16pro',
    name: 'iPhone 16 Pro',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-16-pro.jpg',
    price: 109900,
    oldPrice: 119900,
    tag: 'tag-popular',
    tagText: 'Pro Power',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 245,
    storages: ['128GB', '256GB', '512GB', '1TB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000, '1TB': 50000 },
    colors: ['White Titanium', 'Desert Titanium', 'Natural Titanium', 'Black Titanium'],
    colorImages: {
      'White Titanium': 'assets/products/iphone-16-pro.jpg',
      'Desert Titanium': 'assets/products/colors/iphone-16-pro-desert.png',
      'Natural Titanium': 'assets/products/iphone-15-pro-max.jpg',
      'Black Titanium': 'assets/products/iphone-16-pro-max.jpg'
    },
    description: 'Pro performance in a 6.3-inch titanium form factor. Features the A18 Pro processor, 48MP Fusion camera system, and 4K 120fps Dolby Vision.',
    specs: [
      'A18 Pro 3nm Processor with Apple Intelligence',
      '6.3" Always-On Super Retina XDR Display',
      '48MP Fusion Camera with Studio-Quality Mics',
      'USB-C with USB 3 Speeds (Up to 10Gbps)'
    ]
  },
  {
    id: 'p2_16plus',
    name: 'iPhone 16 Plus',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-16-plus.jpg',
    price: 79900,
    oldPrice: 89900,
    tag: 'tag-new',
    tagText: 'Big Screen',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 180,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Pink', 'Ultramarine', 'Teal'],
    colorImages: {
      'Pink': 'assets/products/iphone-16-plus.jpg',
      'Ultramarine': 'assets/products/iphone-16.jpg',
      'Teal': 'assets/products/colors/iphone-16-teal.png'
    },
    description: 'Expansive 6.7-inch display powered by the A18 chip, Camera Control, 48MP Fusion 2-in-1 camera, and all-day battery endurance.',
    specs: [
      '6.7" Super Retina XDR with Ceramic Shield',
      'A18 3nm Processor with Apple Intelligence',
      '48MP 2-in-1 Fusion Camera with 2x Telephoto',
      'Up to 27 Hours Video Playback Battery'
    ]
  },
  {
    id: 'p2_16',
    name: 'iPhone 16',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-16.jpg',
    price: 69900,
    oldPrice: 79900,
    tag: 'tag-popular',
    tagText: 'Latest Base',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 412,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Ultramarine', 'Teal', 'Pink'],
    colorImages: {
      'Ultramarine': 'assets/products/iphone-16.jpg',
      'Teal': 'assets/products/colors/iphone-16-teal.png',
      'Pink': 'assets/products/iphone-16-plus.jpg'
    },
    description: 'Built for Apple Intelligence. Includes the Action Button, Camera Control, 48MP Fusion camera system, and color-infused glass back.',
    specs: [
      '6.1" Super Retina XDR with 2000 nits peak',
      'A18 Chip with 16-Core Neural Engine',
      'Spatial Photos & Video Capture',
      'Action Button for customizable shortcuts'
    ]
  },
  {
    id: 'p2_15promax',
    name: 'iPhone 15 Pro Max',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-15-pro-max.jpg',
    price: 129900,
    oldPrice: 159900,
    tag: 'tag-deal',
    tagText: '₹30K OFF',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 580,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Natural Titanium', 'Blue Titanium', 'Black Titanium', 'White Titanium'],
    colorImages: {
      'Natural Titanium': 'assets/products/iphone-15-pro-max.jpg',
      'Blue Titanium': 'assets/products/colors/iphone-15-pro-max-blue.png',
      'Black Titanium': 'assets/products/colors/iphone-15-pro-max-black.png',
      'White Titanium': 'assets/products/colors/iphone-15-pro-max-white.png'
    },
    description: 'Forged in aerospace titanium with the A17 Pro chip, customizable Action button, and 5x optical telephoto camera.',
    specs: [
      'A17 Pro 3nm Chip with hardware Ray Tracing',
      'Lightweight Aerospace-Grade Titanium Frame',
      '48MP Main Camera + 5x Telephoto Zoom',
      'USB-C with USB 3 Speeds (Up to 10Gbps)'
    ]
  },
  {
    id: 'p2_15',
    name: 'iPhone 15 (Dynamic Island)',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-15.jpg',
    price: 59990,
    oldPrice: 79900,
    tag: 'tag-deal',
    tagText: '25% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 620,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Pink', 'Blue', 'Green', 'Yellow', 'Black'],
    colorImages: {
      'Pink': 'assets/products/iphone-15.jpg',
      'Blue': 'assets/products/colors/iphone-15-blue.png',
      'Green': 'assets/products/colors/iphone-15-green.png',
      'Yellow': 'assets/products/colors/iphone-15-yellow.png',
      'Black': 'assets/products/colors/iphone-15-black.png'
    },
    description: 'Features Dynamic Island, 48MP main camera with 2x Telephoto, color-infused glass back, and universal USB-C charging.',
    specs: [
      'Dynamic Island interactive alerts & activities',
      '48MP Main Camera with super-high resolution',
      'A16 Bionic Chip with 5-Core GPU',
      'Universal USB-C charging connector'
    ]
  },
  {
    id: 'p2_14',
    name: 'iPhone 14',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-14.jpg',
    price: 54990,
    oldPrice: 79900,
    tag: 'tag-deal',
    tagText: '31% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 790,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 10000 },
    colors: ['Midnight', 'Starlight', 'Blue', 'Purple', '(PRODUCT)RED'],
    colorImages: {
      'Midnight': 'assets/products/iphone-14.jpg',
      'Starlight': 'assets/products/colors/iphone-14-starlight.png',
      'Blue': 'assets/products/colors/iphone-14-blue.png',
      'Purple': 'assets/products/colors/iphone-14-purple.png',
      '(PRODUCT)RED': 'assets/products/colors/iphone-14-red.png'
    },
    description: 'Dual-camera system with Photonic Engine for low-light detail, A15 Bionic chip with 5-core GPU, Crash Detection safety, and all-day battery life.',
    specs: [
      '6.1" Super Retina XDR OLED Display',
      'A15 Bionic Chip with 5-core GPU',
      'Photonic Engine & Cinematic mode in 4K',
      'Vital safety: Crash Detection & Emergency SOS'
    ]
  },
  {
    id: 'p2_se',
    name: 'iPhone SE (3rd Gen)',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'assets/products/iphone-se-3rd-gen.jpg',
    price: 39900,
    oldPrice: 43900,
    tag: 'tag-deal',
    tagText: 'Budget King',
    icon: 'fa-mobile-screen',
    rating: 4.6,
    reviews: 350,
    storages: ['64GB', '128GB', '256GB'],
    storagePrices: { '64GB': 0, '128GB': 5000, '256GB': 15000 },
    colors: ['Starlight', 'Midnight', '(PRODUCT)RED'],
    colorImages: {
      'Starlight': 'assets/products/iphone-se-3rd-gen.jpg',
      'Midnight': 'assets/products/colors/iphone-se-midnight.png',
      '(PRODUCT)RED': 'assets/products/colors/iphone-se-red.png'
    },
    description: 'Iconic compact 4.7-inch design with Touch ID home button, powered by the A15 Bionic chip and 5G connectivity.',
    specs: [
      'Compact 4.7" Retina HD display',
      'A15 Bionic Chip (Same as iPhone 13/14)',
      'Touch ID Home Button for secure authentication',
      'IP67 Water Resistance & 5G Cellular'
    ]
  },

  // --- SAMSUNG GALAXY S26 SERIES (2026 FLAGSHIPS) ---
  {
    id: 's26_ultra',
    name: 'Samsung Galaxy S26 Ultra',
    category: 'phones',
    categoryLabel: 'Galaxy S26 Series',
    image: 'assets/products/galaxy-s26-ultra.jpg',
    price: 139999,
    oldPrice: null,
    tag: 'tag-new',
    tagText: '2026 Flagship',
    icon: 'fa-mobile-screen',
    rating: 5.0,
    reviews: 148,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 50000 },
    colors: ['Cobalt Violet', 'Titanium Black', 'Silver Shadow'],
    colorImages: {
      'Cobalt Violet': 'assets/products/galaxy-s26-ultra.jpg',
      'Titanium Black': 'assets/products/colors/galaxy-s26-ultra-titanium-black.jpg',
      'Silver Shadow': 'assets/products/colors/galaxy-s26-ultra-silver-shadow.jpg'
    },
    description: '2026 Ultimate Galaxy AI flagship powered by Snapdragon 8 Elite Gen 5, built-in S Pen, 6.9-inch 120Hz Dynamic AMOLED 2X display, 200MP Quad Camera, and 60W super-fast charging.',
    specs: [
      'Snapdragon 8 Elite Gen 5 + One UI 8.5',
      '200MP Main + 50MP Ultrawide + 50MP Periscope',
      '6.9" QHD+ 120Hz AMOLED 2X + S Pen',
      '5,000mAh Battery with 60W Fast Charging'
    ]
  },
  {
    id: 's26_plus',
    name: 'Samsung Galaxy S26+',
    category: 'phones',
    categoryLabel: 'Galaxy S26 Series',
    image: 'assets/products/galaxy-s26-plus.jpg',
    price: 119999,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'New S26+',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 94,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 20000 },
    colors: ['Cobalt Violet', 'Black', 'Blue', 'Silver Shadow'],
    colorImages: {
      'Cobalt Violet': 'assets/products/galaxy-s26-plus.jpg',
      'Black': 'assets/products/colors/galaxy-s26-plus-black.jpg',
      'Blue': 'assets/products/colors/galaxy-s26-plus-blue.jpg',
      'Silver Shadow': 'assets/products/colors/galaxy-s26-plus-silver-shadow.jpg'
    },
    description: 'Large-screen Galaxy S26+ featuring a 6.7-inch QHD+ 120Hz Dynamic AMOLED 2X display, 12GB RAM, 50MP ProVisual triple camera system, and 4,900mAh battery.',
    specs: [
      '6.7" QHD+ 120Hz Dynamic AMOLED 2X Display',
      '12GB RAM + One UI 8.5 Galaxy AI',
      '50MP Main + 12MP Ultrawide + 3x Telephoto',
      '4,900mAh Battery with 45W Fast Charging'
    ]
  },
  {
    id: 's26',
    name: 'Samsung Galaxy S26 5G',
    category: 'phones',
    categoryLabel: 'Galaxy S26 Series',
    image: 'assets/products/galaxy-s26.jpg',
    price: 87999,
    oldPrice: null,
    tag: 'tag-new',
    tagText: '2nm Flagship',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 112,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 20000 },
    colors: ['Blue', 'Purple', 'Black', 'White'],
    colorImages: {
      'Blue': 'assets/products/galaxy-s26.jpg',
      'Purple': 'assets/products/colors/galaxy-s26-purple.jpg',
      'Black': 'assets/products/colors/galaxy-s26-black.jpg',
      'White': 'assets/products/colors/galaxy-s26-white.jpg'
    },
    description: 'Sleek 6.3-inch flagship powered by the 2nm Exynos 2600 processor, 1–120Hz LTPO Dynamic AMOLED 2X display (2,600 nits), and 50MP OIS triple cameras.',
    specs: [
      '2nm Exynos 2600 Chipset + 12GB RAM',
      '6.3" 1–120Hz LTPO Dynamic AMOLED 2X',
      '50MP OIS + 12MP Ultrawide + 10MP 3x Zoom',
      'IP68 Water Resistance & One UI 8.5'
    ]
  },

  // --- SAMSUNG GALAXY SERIES (S, ULTRA, Z FOLD/FLIP, A, F, M) ---
  {
    id: 's25_ultra',
    name: 'Samsung Galaxy S25 Ultra',
    category: 'phones',
    categoryLabel: 'Galaxy S Ultra Series',
    image: 'assets/products/galaxy-s25-ultra.jpg',
    price: 129999,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'Galaxy AI Ultra',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 165,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 12000, '1TB': 36000 },
    colors: ['Titanium Silverblue', 'Titanium Black', 'Titanium Gray'],
    colorImages: {
      'Titanium Silverblue': 'assets/products/galaxy-s25-ultra.jpg',
      'Titanium Black': 'assets/products/colors/galaxy-s25-ultra-titanium-black.jpg',
      'Titanium Gray': 'assets/products/colors/galaxy-s25-ultra-titanium-gray.jpg'
    },
    description: 'Samsung flagship Ultra smartphone with Snapdragon 8 Elite for Galaxy, integrated S Pen, 200MP Quad Telephoto camera, and 6.9-inch QHD+ Dynamic AMOLED 2X display.',
    specs: [
      'Snapdragon 8 Elite + Galaxy AI Suite',
      '200MP Main + 50MP Ultrawide + 5x Periscope',
      'Built-in S Pen Stylus & Titanium Frame',
      '5,000mAh Battery with 45W Super Fast Charge'
    ]
  },
  {
    id: 's25',
    name: 'Samsung Galaxy S25 5G',
    category: 'phones',
    categoryLabel: 'Galaxy S Series',
    image: 'assets/products/galaxy-s25.jpg',
    price: 80999,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'New S Series',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 118,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 12000 },
    colors: ['Icyblue', 'Navy', 'Mint', 'Silver Shadow'],
    colorImages: {
      'Icyblue': 'assets/products/galaxy-s25.jpg',
      'Navy': 'assets/products/colors/galaxy-s25-navy.jpg',
      'Mint': 'assets/products/colors/galaxy-s25-mint.jpg',
      'Silver Shadow': 'assets/products/colors/galaxy-s25-silver-shadow.jpg'
    },
    description: 'Compact Galaxy S flagship featuring a 6.2-inch 120Hz LTPO AMOLED display, Snapdragon 8 Elite chip, 12GB RAM, and ProVisual triple camera engine.',
    specs: [
      '6.2" FHD+ 120Hz Dynamic AMOLED 2X',
      'Snapdragon 8 Elite + 12GB RAM',
      '50MP Triple OIS ProVisual Camera',
      'Armor Aluminum Frame & IP68 Rating'
    ]
  },
  {
    id: 's24_ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'phones',
    categoryLabel: 'Galaxy S Ultra Series',
    image: 'assets/products/galaxy-s24-ultra.jpg',
    price: 109999,
    oldPrice: 129999,
    tag: 'tag-deal',
    tagText: '15% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 410,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 10000 },
    colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet'],
    colorImages: {
      'Titanium Gray': 'assets/products/galaxy-s24-ultra.jpg',
      'Titanium Black': 'assets/products/colors/galaxy-s24-ultra-titanium-black.jpg',
      'Titanium Violet': 'assets/products/colors/galaxy-s24-ultra-titanium-violet.jpg'
    },
    description: 'Titanium S24 Ultra powerhouse with Gorilla Armor anti-reflective display, built-in S Pen, Circle to Search Galaxy AI, and 200MP Nightography zoom.',
    specs: [
      '6.8" QHD+ Gorilla Armor Anti-Reflective Display',
      '200MP Quad Camera with 5x Optical Telephoto',
      'Integrated S Pen & Titanium Chassis',
      '7 Years of OS & Security Updates'
    ]
  },
  {
    id: 's24_fe',
    name: 'Samsung Galaxy S24 FE',
    category: 'phones',
    categoryLabel: 'Galaxy S FE Series',
    image: 'assets/products/galaxy-s24-fe.jpg',
    price: 44999,
    oldPrice: 59999,
    tag: 'tag-deal',
    tagText: '25% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 235,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 6000 },
    colors: ['Blue', 'Graphite Black', 'Mint'],
    colorImages: {
      'Blue': 'assets/products/galaxy-s24-fe.jpg',
      'Graphite Black': 'assets/products/colors/galaxy-s24-fe-graphite-black.jpg',
      'Mint': 'assets/products/colors/galaxy-s24-fe-mint.jpg'
    },
    description: 'Accessible S-Series flagship experience with a 6.7-inch 120Hz Dynamic AMOLED 2X screen, Galaxy AI tools, and 3x Optical Telephoto camera.',
    specs: [
      '6.7" 120Hz Dynamic AMOLED 2X Display',
      'Exynos 2400e Deca-Core + Vapor Cooling',
      '50MP OIS + 3x Telephoto Camera System',
      'IP68 Water Resistance & Wireless Charging'
    ]
  },
  {
    id: 'z_fold6',
    name: 'Samsung Galaxy Z Fold6 5G',
    category: 'phones',
    categoryLabel: 'Galaxy Z Fold Series',
    image: 'assets/products/galaxy-z-fold6.jpg',
    price: 164999,
    oldPrice: 176999,
    tag: 'tag-popular',
    tagText: 'Foldable Flagship',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 145,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 12000, '1TB': 36000 },
    colors: ['Silver Shadow', 'Navy', 'Pink'],
    colorImages: {
      'Silver Shadow': 'assets/products/galaxy-z-fold6.jpg',
      'Navy': 'assets/products/colors/galaxy-z-fold6-navy.jpg',
      'Pink': 'assets/products/colors/galaxy-z-fold6-pink.jpg'
    },
    description: 'Ultra-thin Dual Rail Flex Hinge foldable unfolding into a 7.6-inch PC-like multitasking canvas powered by Snapdragon 8 Gen 3 and Galaxy AI.',
    specs: [
      '7.6" Inner QXGA+ + 6.3" Cover AMOLED 2X',
      'Snapdragon 8 Gen 3 + S Pen Fold Support',
      '50MP Pro-Grade Triple Camera System',
      'Dual-Rail Flex Hinge & IP48 Protection'
    ]
  },
  {
    id: 'z_flip6',
    name: 'Samsung Galaxy Z Flip6 5G',
    category: 'phones',
    categoryLabel: 'Galaxy Z Flip Series',
    image: 'assets/products/galaxy-z-flip6.jpg',
    price: 109999,
    oldPrice: 121999,
    tag: 'tag-deal',
    tagText: '10% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 192,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 12000 },
    colors: ['Mint', 'Yellow', 'Blue', 'Silver Shadow'],
    colorImages: {
      'Mint': 'assets/products/galaxy-z-flip6.jpg',
      'Yellow': 'assets/products/colors/galaxy-z-flip6-yellow.jpg',
      'Blue': 'assets/products/colors/galaxy-z-flip6-blue.jpg',
      'Silver Shadow': 'assets/products/colors/galaxy-z-flip6-silver-shadow.jpg'
    },
    description: 'Pocket-sized FlexCam foldable featuring a 3.4-inch Super AMOLED FlexWindow, upgraded 50MP sensor, Vapor Chamber cooling, and 4,000mAh battery.',
    specs: [
      '6.7" 120Hz Main + 3.4" FlexWindow Screen',
      '50MP Wide Camera with AI Auto Zoom',
      'Snapdragon 8 Gen 3 for Galaxy + 12GB RAM',
      'IP48 Water Resistance & FlexCam Mode'
    ]
  },
  {
    id: 'a55',
    name: 'Samsung Galaxy A55 5G',
    category: 'phones',
    categoryLabel: 'Galaxy A Series',
    image: 'assets/products/galaxy-a55.jpg',
    price: 38999,
    oldPrice: 42999,
    tag: 'tag-popular',
    tagText: 'Best A-Series',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 328,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 4000 },
    colors: ['Awesome Iceblue', 'Awesome Navy', 'Awesome Lilac'],
    colorImages: {
      'Awesome Iceblue': 'assets/products/galaxy-a55.jpg',
      'Awesome Navy': 'assets/products/colors/galaxy-a55-navy.jpg',
      'Awesome Lilac': 'assets/products/colors/galaxy-a55-lilac.jpg'
    },
    description: 'Premium brushed-metal frame A-series 5G phone with Gorilla Glass Victus+, Knox Vault hardware security, and 50MP OIS Nightography camera.',
    specs: [
      '6.6" FHD+ 120Hz Super AMOLED Display',
      'Metal Frame + Gorilla Glass Victus+',
      '50MP OIS + 12MP Ultrawide + 32MP Selfie',
      'IP67 Water & Dust Resistance + 5,000mAh'
    ]
  },
  {
    id: 'a35',
    name: 'Samsung Galaxy A35 5G',
    category: 'phones',
    categoryLabel: 'Galaxy A Series',
    image: 'assets/products/galaxy-a35.jpg',
    price: 27999,
    oldPrice: 33999,
    tag: 'tag-deal',
    tagText: '18% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.6,
    reviews: 274,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 3000 },
    colors: ['Awesome Lilac', 'Awesome Iceblue', 'Awesome Navy'],
    colorImages: {
      'Awesome Lilac': 'assets/products/galaxy-a35.jpg',
      'Awesome Iceblue': 'assets/products/colors/galaxy-a35-iceblue.jpg',
      'Awesome Navy': 'assets/products/colors/galaxy-a35-navy.jpg'
    },
    description: 'Sleek glass-back Galaxy A35 with Infinity-O 120Hz Super AMOLED display, 50MP OIS steady video, and 4 generations of Android OS upgrades.',
    specs: [
      '6.6" 120Hz Vision Booster AMOLED',
      'Exynos 1380 5G Octa-Core Processor',
      '50MP OIS Main Camera with VDIS Video',
      'IP67 Protection & Samsung Knox Security'
    ]
  },
  {
    id: 'f55',
    name: 'Samsung Galaxy F55 5G',
    category: 'phones',
    categoryLabel: 'Galaxy F Series',
    image: 'assets/products/galaxy-f55.jpg',
    price: 23999,
    oldPrice: 28999,
    tag: 'tag-new',
    tagText: 'Vegan Leather',
    icon: 'fa-mobile-screen',
    rating: 4.6,
    reviews: 185,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 3000 },
    colors: ['Apricot Crush', 'Raisin Black'],
    colorImages: {
      'Apricot Crush': 'assets/products/galaxy-f55.jpg',
      'Raisin Black': 'assets/products/colors/galaxy-f55-raisin-black.jpg'
    },
    description: 'Classy saddle-stitched vegan leather Galaxy F-Series smartphone featuring a 50MP selfie camera, Snapdragon 7 Gen 1 processor, and 45W super-fast charging.',
    specs: [
      'Vegan Leather Back with Saddle Stitching',
      '6.7" sAMOLED+ 120Hz Display (1000 nits)',
      '50MP OIS Rear + 50MP High-Res Selfie',
      '45W Super Fast Charging + Snapdragon 7 Gen 1'
    ]
  },
  {
    id: 'f15',
    name: 'Samsung Galaxy F15 5G',
    category: 'phones',
    categoryLabel: 'Galaxy F Series',
    image: 'assets/products/galaxy-f15.jpg',
    price: 12999,
    oldPrice: 16999,
    tag: 'tag-deal',
    tagText: '24% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.5,
    reviews: 520,
    storages: ['128GB'],
    storagePrices: { '128GB': 0 },
    colors: ['Groovy Violet', 'Jazzy Green', 'Ash Black'],
    colorImages: {
      'Groovy Violet': 'assets/products/galaxy-f15.jpg',
      'Jazzy Green': 'assets/products/colors/galaxy-f15-jazzy-green.jpg',
      'Ash Black': 'assets/products/colors/galaxy-f15-ash-black.jpg'
    },
    description: 'Value 5G champion featuring a massive 6,000mAh two-day battery, vibrant 90Hz sAMOLED screen, and 4 generations of OS updates.',
    specs: [
      '6.5" 90Hz Super AMOLED Display',
      'Massive 6,000mAh Battery (2-Day Backup)',
      'MediaTek Dimensity 6100+ 5G Chipset',
      '50MP Triple Camera & 4 OS Upgrades'
    ]
  },
  {
    id: 'm55',
    name: 'Samsung Galaxy M55 5G',
    category: 'phones',
    categoryLabel: 'Galaxy M Series',
    image: 'assets/products/galaxy-m55.jpg',
    price: 24999,
    oldPrice: 29999,
    tag: 'tag-popular',
    tagText: 'Monster M55',
    icon: 'fa-mobile-screen',
    rating: 4.6,
    reviews: 295,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 3000 },
    colors: ['Denim Black', 'Light Green'],
    colorImages: {
      'Denim Black': 'assets/products/galaxy-m55.jpg',
      'Light Green': 'assets/products/colors/galaxy-m55-light-green.jpg'
    },
    description: 'Slim 7.8mm Monster M-series smartphone powered by Snapdragon 7 Gen 1, 50MP Nightography OIS camera, Dual Recording, and 45W fast charging.',
    specs: [
      '6.7" Super AMOLED Plus 120Hz Display',
      'Snapdragon 7 Gen 1 + 45W Charging',
      '50MP OIS Main + 50MP Front Selfie Camera',
      'Ultra-Slim 7.8mm Body & Knox Vault'
    ]
  },

  // --- GOOGLE PIXEL SERIES ---
  {
    id: 'pixel_10_pro_xl',
    name: 'Google Pixel 10 Pro XL',
    category: 'phones',
    categoryLabel: 'Pixel Series',
    image: 'assets/products/pixel-10-pro-xl.jpg',
    price: 124999,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'Gemini AI Pro',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 88,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 15000, '1TB': 35000 },
    colors: ['Obsidian', 'Porcelain', 'Hazel'],
    colorImages: {
      'Obsidian': 'assets/products/pixel-10-pro-xl.jpg',
      'Porcelain': 'assets/products/colors/pixel-10-pro-xl-porcelain.jpg',
      'Hazel': 'assets/products/colors/pixel-10-pro-xl-hazel.jpg'
    },
    description: 'Google flagship Pixel 10 Pro XL powered by Tensor G5 (3nm), 6.8" Super Actua LTPO OLED display, 50MP triple Pro camera system with 30x Super Res Zoom, and 7 years of Pixel Drops.',
    specs: [
      'Google Tensor G5 3nm AI Processor',
      '6.8" Super Actua LTPO OLED (1-120Hz)',
      '50MP Main + 48MP Ultrawide + 48MP 5x Telephoto',
      '7 Years OS & Pixel Feature Drops'
    ]
  },
  {
    id: 'pixel_10_pro',
    name: 'Google Pixel 10 Pro',
    category: 'phones',
    categoryLabel: 'Pixel Series',
    image: 'assets/products/pixel-10-pro.jpg',
    price: 109999,
    oldPrice: null,
    tag: 'tag-popular',
    tagText: 'Compact Pro',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 74,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 15000 },
    colors: ['Rose Quartz', 'Obsidian', 'Porcelain'],
    colorImages: {
      'Rose Quartz': 'assets/products/pixel-10-pro.jpg',
      'Obsidian': 'assets/products/colors/pixel-10-pro-obsidian.jpg',
      'Porcelain': 'assets/products/colors/pixel-10-pro-porcelain.jpg'
    },
    description: 'Compact Pro Pixel flagship featuring a 6.3-inch Super Actua 120Hz display, Tensor G5 chip, 16GB RAM for Gemini Nano, and pro triple-lens camera visor.',
    specs: [
      '6.3" Super Actua OLED (3000 nits peak)',
      'Google Tensor G5 + 16GB AI RAM',
      'Pro Triple Camera Bar with 8K Video Boost',
      '45W Wired Fast Charge & Qi2 Wireless'
    ]
  },
  {
    id: 'pixel_10',
    name: 'Google Pixel 10 5G',
    category: 'phones',
    categoryLabel: 'Pixel Series',
    image: 'assets/products/pixel-10.jpg',
    price: 79999,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'New Pixel 10',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 96,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 10000 },
    colors: ['Ultramarine', 'Obsidian', 'Sage'],
    colorImages: {
      'Ultramarine': 'assets/products/pixel-10.jpg',
      'Obsidian': 'assets/products/colors/pixel-10-obsidian.jpg',
      'Sage': 'assets/products/colors/pixel-10-sage.jpg'
    },
    description: 'Vibrant Google Pixel 10 with 6.3-inch Actua 120Hz display, Tensor G5 silicon, Gemini Live assistant, and clean Android photography without bloatware.',
    specs: [
      '6.3" Actua OLED 120Hz Display',
      'Tensor G5 with On-Device Gemini AI',
      'Dual 50MP + 48MP Macro Focus Camera',
      'IP68 Water Resistance & Gorilla Glass Victus 2'
    ]
  },

  // --- OPPO SERIES ---
  {
    id: 'oppo_find_x9_pro',
    name: 'Oppo Find X9 Pro 5G',
    category: 'phones',
    categoryLabel: 'Oppo Find Series',
    image: 'assets/products/oppo-find-x9-pro.jpg',
    price: 99999,
    oldPrice: 109999,
    tag: 'tag-new',
    tagText: 'Hasselblad Flagship',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 61,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 10000 },
    colors: ['Desert Silver', 'Space Black'],
    colorImages: {
      'Desert Silver': 'assets/products/oppo-find-x9-pro.jpg',
      'Space Black': 'assets/products/colors/oppo-find-x9-pro-space-black.jpg'
    },
    description: 'Oppo ultra-flagship Find X9 Pro co-engineered with Hasselblad, packing quad 50MP periscope cameras, Dimensity flagship silicon, and 80W SuperVOOC charging.',
    specs: [
      'Hasselblad Master Camera System (Dual Periscope)',
      '6.78" 2K Micro-Curved LTPO AMOLED 120Hz',
      '80W SuperVOOC + 50W AirVOOC Charging',
      'IP68/IP69 Dust & Water Resistance'
    ]
  },
  {
    id: 'oppo_reno_14_pro',
    name: 'Oppo Reno 14 Pro 5G',
    category: 'phones',
    categoryLabel: 'Oppo Reno Series',
    image: 'assets/products/oppo-reno-14-pro.jpg',
    price: 49999,
    oldPrice: 54999,
    tag: 'tag-popular',
    tagText: 'Portrait Expert',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 112,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 5000 },
    colors: ['Pearl White', 'Space Grey'],
    colorImages: {
      'Pearl White': 'assets/products/oppo-reno-14-pro.jpg',
      'Space Grey': 'assets/products/colors/oppo-reno-14-pro-space-grey.jpg'
    },
    description: 'Ultra-sleek Oppo Reno 14 Pro featuring AI Studio Portrait photography, 50MP 3.5x telephoto portrait lens, shimmer sculpted glass back, and 6,200mAh silicon battery.',
    specs: [
      'Triple 50MP AI Portrait + 3.5x Telephoto',
      '6.83" 1.5K 120Hz OLED Aerospace Design',
      '6,200mAh Battery + 80W SuperVOOC Charge',
      'ColorOS AI Eraser & Livephoto Studio'
    ]
  },
  {
    id: 'oppo_f29_pro',
    name: 'Oppo F29 Pro+ 5G',
    category: 'phones',
    categoryLabel: 'Oppo F Series',
    image: 'assets/products/oppo-f29-pro.jpg',
    price: 29999,
    oldPrice: 34999,
    tag: 'tag-deal',
    tagText: '360° Armour',
    icon: 'fa-mobile-screen',
    rating: 4.6,
    reviews: 145,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 2500 },
    colors: ['Marble White', 'Granite Black'],
    colorImages: {
      'Marble White': 'assets/products/oppo-f29-pro.jpg',
      'Granite Black': 'assets/products/colors/oppo-f29-pro-granite-black.jpg'
    },
    description: 'Built like armor with IP69 waterproof rating, military-grade 360-degree drop resistance, 6,000mAh battery, and crisp 120Hz Quad-Curved AMOLED display.',
    specs: [
      'IP66 / IP68 / IP69 Waterproof Armour Body',
      '6.7" 120Hz Quad-Curved AMOLED Display',
      '6,000mAh Long-Life Battery + 80W SuperVOOC',
      '300% Network Signal Boost Antenna'
    ]
  },

  // --- VIVO SERIES ---
  {
    id: 'vivo_x200_pro',
    name: 'Vivo X200 Pro 5G',
    category: 'phones',
    categoryLabel: 'Vivo X Series',
    image: 'assets/products/vivo-x200-pro.jpg',
    price: 94999,
    oldPrice: 101999,
    tag: 'tag-new',
    tagText: 'ZEISS 200MP',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 104,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 7000 },
    colors: ['Titanium Gray', 'Cosmos Black'],
    colorImages: {
      'Titanium Gray': 'assets/products/vivo-x200-pro.jpg',
      'Cosmos Black': 'assets/products/colors/vivo-x200-pro-cosmos-black.jpg'
    },
    description: 'Camera flagship co-engineered with ZEISS featuring a 200MP ZEISS APO Telephoto lens, V3+ imaging chip, Dimensity 9400, and massive 6,000mAh semi-solid battery.',
    specs: [
      '200MP ZEISS APO Telephoto + Sony LYT-818',
      'MediaTek Dimensity 9400 + V3+ Imaging Chip',
      '6.78" 8T LTPO ZEISS Master Color Display',
      '6,000mAh Battery + 90W FlashCharge'
    ]
  },
  {
    id: 'vivo_v50_pro',
    name: 'Vivo V50 Pro 5G',
    category: 'phones',
    categoryLabel: 'Vivo V Series',
    image: 'assets/products/vivo-v50-pro.jpg',
    price: 44999,
    oldPrice: 49999,
    tag: 'tag-popular',
    tagText: 'ZEISS Aura Light',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 129,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 5000 },
    colors: ['Rose Red', 'Titanium Blue'],
    colorImages: {
      'Rose Red': 'assets/products/vivo-v50-pro.jpg',
      'Titanium Blue': 'assets/products/colors/vivo-v50-pro-titanium-blue.jpg'
    },
    description: 'Wedding & Studio portrait specialist featuring ZEISS Multifocal Portrait lenses, Smart Aura Light ring flash, ultra-slim micro-curved screen, and 90W FlashCharge.',
    specs: [
      'ZEISS 50MP Triple Camera + Studio Aura Light',
      '6.77" 120Hz Micro-Curved AMOLED Display',
      '6,000mAh Ultra-Slim BlueVolt Battery',
      '90W FlashCharge & IP68/IP69 Rated'
    ]
  },
  {
    id: 'vivo_t4_ultra',
    name: 'Vivo T4 Ultra 5G',
    category: 'phones',
    categoryLabel: 'Vivo T Series',
    image: 'assets/products/vivo-t4-ultra.jpg',
    price: 34999,
    oldPrice: 39999,
    tag: 'tag-deal',
    tagText: 'Turbo 5G',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 162,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 3000 },
    colors: ['Meteor Grey', 'Phoenix Gold'],
    colorImages: {
      'Meteor Grey': 'assets/products/vivo-t4-ultra.jpg',
      'Phoenix Gold': 'assets/products/colors/vivo-t4-ultra-phoenix-gold.jpg'
    },
    description: 'High-performance Vivo T4 Ultra engineered for gaming and fast multitasking with Dimensity flagship-grade silicon, 120Hz 1.5K AMOLED, and 90W charging.',
    specs: [
      'Flagship-Class 4nm 5G Gaming Processor',
      '6.67" 1.5K 120Hz AMOLED (4500 nits peak)',
      '50MP OIS + 50MP Periscope Telephoto',
      '90W FlashCharge & Vapor Cooling Chamber'
    ]
  },

  // --- ONEPLUS SERIES ---
  {
    id: 'oneplus_13',
    name: 'OnePlus 13 5G',
    category: 'phones',
    categoryLabel: 'OnePlus Flagship',
    image: 'assets/products/oneplus-13.jpg',
    price: 69999,
    oldPrice: 74999,
    tag: 'tag-popular',
    tagText: 'Snapdragon 8 Elite',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 185,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 7000, '1TB': 17000 },
    colors: ['Midnight Ocean', 'Arctic Dawn', 'Black Eclipse'],
    colorImages: {
      'Midnight Ocean': 'assets/products/oneplus-13.jpg',
      'Arctic Dawn': 'assets/products/colors/oneplus-13-arctic-dawn.jpg',
      'Black Eclipse': 'assets/products/colors/oneplus-13-black-eclipse.jpg'
    },
    description: 'OnePlus 13 flagship powered by Snapdragon 8 Elite, 5th-Gen Hasselblad Camera for Mobile, 6,000mAh Silicon NanoStack battery, and DisplayMate A++ 2K ProXDR screen.',
    specs: [
      'Snapdragon 8 Elite 3nm Platform',
      '6.82" 2K 120Hz ProXDR Radiant Display',
      '50MP Triple Hasselblad Camera System',
      '6,000mAh Battery + 100W SUPERVOOC'
    ]
  },
  {
    id: 'oneplus_13r',
    name: 'OnePlus 13R 5G',
    category: 'phones',
    categoryLabel: 'OnePlus R Series',
    image: 'assets/products/oneplus-13r.jpg',
    price: 42999,
    oldPrice: 44999,
    tag: 'tag-deal',
    tagText: 'Value Flagship',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 214,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 7000 },
    colors: ['Nebula Noir', 'Astral Trail'],
    colorImages: {
      'Nebula Noir': 'assets/products/oneplus-13r.jpg',
      'Astral Trail': 'assets/products/colors/oneplus-13r-astral-trail.jpg'
    },
    description: 'All-day performance powerhouse featuring Snapdragon 8 Gen 3, 50MP 2x Telephoto camera, flat 1.5K LTPO AMOLED panel, and 6,000mAh battery.',
    specs: [
      'Qualcomm Snapdragon 8 Gen 3 Processor',
      '6.78" Flat 1.5K ProXDR LTPO 120Hz',
      '50MP Sony LYT-700 + 50MP 2x Telephoto',
      '6,000mAh Battery + 80W SUPERVOOC'
    ]
  },
  {
    id: 'oneplus_nord_5',
    name: 'OnePlus Nord 5 5G',
    category: 'phones',
    categoryLabel: 'OnePlus Nord Series',
    image: 'assets/products/oneplus-nord-5.jpg',
    price: 31999,
    oldPrice: 34999,
    tag: 'tag-new',
    tagText: 'Nord Bestseller',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 260,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 3000 },
    colors: ['Mercurial Silver', 'Marble Sand'],
    colorImages: {
      'Mercurial Silver': 'assets/products/oneplus-nord-5.jpg',
      'Marble Sand': 'assets/products/colors/oneplus-nord-5-marble-sand.jpg'
    },
    description: 'Nord series crowd favorite combining fast 5G silicon, OxygenOS fluidity, Sony LYT OIS camera, and 80W fast charging in an unibody matte finish.',
    specs: [
      '6.74" 1.5K 120Hz Fluid AMOLED Display',
      'Snapdragon 7+ / 8s Series 5G Performance',
      '50MP Sony OIS Main + 16MP Front Camera',
      '4 Years OS Updates + 6 Years Security'
    ]
  },

  // --- XIAOMI & REDMI SERIES ---
  {
    id: 'xiaomi_15_ultra',
    name: 'Xiaomi 15 Ultra 5G',
    category: 'phones',
    categoryLabel: 'Xiaomi Ultra Series',
    image: 'assets/products/xiaomi-15-ultra.jpg',
    price: 109999,
    oldPrice: 119999,
    tag: 'tag-new',
    tagText: 'Leica 200MP',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 78,
    storages: ['512GB', '1TB'],
    storagePrices: { '512GB': 0, '1TB': 12000 },
    colors: ['Silver Chrome', 'Black'],
    colorImages: {
      'Silver Chrome': 'assets/products/xiaomi-15-ultra.jpg',
      'Black': 'assets/products/colors/xiaomi-15-ultra-black.jpg'
    },
    description: 'Pinnacle mobile photography smartphone co-created with Leica featuring a 1-inch main sensor, 200MP Leica periscope telephoto, and Snapdragon 8 Elite.',
    specs: [
      'Leica 1-Inch Sensor + 200MP Periscope Zoom',
      'Snapdragon 8 Elite + Dual-Channel IceLoop',
      '6.73" WQHD+ All-Around Liquid AMOLED',
      '90W HyperCharge & 80W Wireless'
    ]
  },
  {
    id: 'xiaomi_15',
    name: 'Xiaomi 15 5G',
    category: 'phones',
    categoryLabel: 'Xiaomi Flagship',
    image: 'assets/products/xiaomi-15.jpg',
    price: 64999,
    oldPrice: 69999,
    tag: 'tag-popular',
    tagText: 'Compact Leica',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 118,
    storages: ['256GB', '512GB'],
    storagePrices: { '256GB': 0, '512GB': 7000 },
    colors: ['Liquid Silver', 'Green', 'Black'],
    colorImages: {
      'Liquid Silver': 'assets/products/xiaomi-15.jpg',
      'Green': 'assets/products/colors/xiaomi-15-green.jpg',
      'Black': 'assets/products/colors/xiaomi-15-black.jpg'
    },
    description: 'Palm-sized flagship packing Leica Summilux triple 50MP cameras, Snapdragon 8 Elite, ultra-thin 1.38mm bezels, and 90W HyperCharge.',
    specs: [
      '6.36" CrystalRes AMOLED 120Hz Display',
      'Snapdragon 8 Elite 3nm Platform',
      'Triple 50MP Leica Summilux Optics',
      '5,240mAh Silicon-Carbon Battery + 90W'
    ]
  },
  {
    id: 'redmi_note_14_pro_plus',
    name: 'Xiaomi Redmi Note 14 Pro+ 5G',
    category: 'phones',
    categoryLabel: 'Redmi Note Series',
    image: 'assets/products/redmi-note-14-pro-plus.jpg',
    price: 30999,
    oldPrice: 34999,
    tag: 'tag-deal',
    tagText: '90W Curved',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 340,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 2000, '512GB': 5000 },
    colors: ['Spectre Blue', 'Titan Black'],
    colorImages: {
      'Spectre Blue': 'assets/products/redmi-note-14-pro-plus.jpg',
      'Titan Black': 'assets/products/colors/redmi-note-14-pro-plus-titan-black.jpg'
    },
    description: 'India mid-range favorite with a 1.5K 120Hz curved AMOLED display, Gorilla Glass Victus 2 protection, IP68 water resistance, 50MP Light Fusion 800 camera, and 6,200mAh battery.',
    specs: [
      '6.67" 1.5K 120Hz Curved AMOLED Display',
      '6,200mAh Solid-State Electrolyte Battery + 90W',
      '50MP Light Fusion 800 OIS + 50MP Telephoto',
      'IP68 Water Resistance & Corning Victus 2'
    ]
  },

  // --- AUDIO, GAMING, ACCESSORIES ---
  {
    id: 'p3',
    name: 'Sony WH-1000XM5 Wireless',
    category: 'audio',
    categoryLabel: 'Audio & Sound',
    image: 'assets/products/sony-wh1000xm5.png',
    price: 26990,
    oldPrice: 34990,
    tag: 'tag-deal',
    tagText: '23% OFF',
    icon: 'fa-headphones',
    rating: 4.8,
    reviews: 310,
    colors: ['Black', 'Silver'],
    colorImages: {
      'Black': 'assets/products/sony-wh1000xm5.png',
      'Silver': 'assets/products/colors/sony-wh1000xm5-silver.png'
    },
    description: 'Industry-leading noise cancellation engineered with dual processors and 8 microphones. Hi-Res Audio wireless, Speak-to-Chat, and 30-hour battery life.',
    specs: [
      'Dual Processor QN1 & V1 Noise Cancelling',
      'Hi-Res Audio Wireless with LDAC Support',
      '30-Hour Battery with 3-Min Ultra Quick Charge',
      'Multipoint Connection (Switch seamlessly)'
    ]
  },
  {
    id: 'p4',
    name: 'PlayStation 5 Slim 1TB',
    category: 'gaming',
    categoryLabel: 'Gaming Consoles',
    image: 'assets/products/ps5-slim-digital.jpg',
    price: 44990,
    oldPrice: 49990,
    tag: 'tag-deal',
    tagText: 'Deal of the Day',
    icon: 'fa-gamepad',
    rating: 4.9,
    reviews: 540,
    storages: ['1TB Slim Digital', '1TB Slim Disc Edition'],
    storagePrices: { '1TB Slim Digital': 0, '1TB Slim Disc Edition': 10000 },
    storageImages: {
      '1TB Slim Digital': 'assets/products/ps5-slim-digital.jpg',
      '1TB Slim Disc Edition': 'assets/products/ps5-slim-1tb.webp'
    },
    colors: ['Classic White'],
    colorImages: {
      'Classic White': 'assets/products/ps5-slim-digital.jpg'
    },
    description: 'Harness the power of a custom AMD Zen 2 CPU, RDNA 2 GPU, and ultra-high speed 1TB SSD with Integrated I/O for lightning-fast loading.',
    specs: [
      'Custom 1TB Ultra-High Speed NVMe SSD',
      'Hardware Ray Tracing & 4K-120fps Gaming',
      'Tempest 3D AudioTech Sound Immersion',
      'DualSense Controller with Haptic Triggers'
    ]
  },
  {
    id: 'p5',
    name: 'Samsung 34" Odyssey OLED G8',
    category: 'gaming',
    categoryLabel: 'Gaming Monitors',
    image: 'assets/products/samsung-odyssey-oled-g8.jpg',
    price: 89999,
    oldPrice: 119999,
    tag: 'tag-popular',
    tagText: '25% OFF',
    icon: 'fa-desktop',
    rating: 4.7,
    reviews: 88,
    colors: ['Silver Metallic'],
    colorImages: {
      'Silver Metallic': 'assets/products/samsung-odyssey-oled-g8.jpg'
    },
    description: 'Neo Quantum Processor with vibrant QD-OLED curved panel, blistering 0.03ms response time, 175Hz refresh rate, and CoreSync ambient lighting.',
    specs: [
      '34" Curved UWQHD (3440 x 1440) QD-OLED',
      '175Hz Refresh Rate & 0.03ms (GtG) Response',
      'Neo Quantum Processor with DisplayHDR 400',
      'Built-in Gaming Hub & Samsung Smart TV'
    ]
  },
  {
    id: 'p6',
    name: 'Keychron Q1 Pro Wireless',
    category: 'accessories',
    categoryLabel: 'Mechanical Keyboards',
    image: 'assets/products/keychron-q1-pro.webp',
    price: 17999,
    oldPrice: 19999,
    tag: 'tag-new',
    tagText: 'Custom Mod',
    icon: 'fa-keyboard',
    rating: 4.9,
    reviews: 95,
    colors: ['Carbon Black'],
    colorImages: {
      'Carbon Black': 'assets/products/keychron-q1-pro.webp'
    },
    description: 'Full metal QMK/VIA wireless custom mechanical keyboard with double-gasket design, CNC aluminum body, rotary knob, and hot-swappable tactile switches.',
    specs: [
      'Full CNC 6063 Aluminum Body & Double-Gasket',
      'QMK & VIA Key Remapping Support',
      'Bluetooth 5.1 & Type-C Wired Dual Mode',
      'Hot-Swappable K Pro Banana Tactile Switches'
    ]
  },
  {
    id: 'p7',
    name: 'Apple Watch Series 10 GPS',
    category: 'accessories',
    categoryLabel: 'Wearables',
    image: 'assets/products/apple-watch-series-10.jpg',
    price: 46900,
    oldPrice: null,
    tag: 'tag-new',
    tagText: 'Series 10',
    icon: 'fa-stopwatch',
    rating: 4.8,
    reviews: 167,
    storages: ['42mm Case', '46mm Case'],
    storagePrices: { '42mm Case': 0, '46mm Case': 3000 },
    colors: ['Silver Aluminum', 'Jet Black', 'Rose Gold'],
    colorImages: {
      'Silver Aluminum': 'assets/products/apple-watch-series-10.jpg',
      'Jet Black': 'assets/products/colors/watch-series-10-black.png',
      'Rose Gold': 'assets/products/colors/watch-series-10-rose-gold.png'
    },
    description: 'Thinnest Apple Watch ever with the largest display to date. Features advanced health sensors for sleep apnea notification, ECG, and fast charging.',
    specs: [
      'Wide-Angle OLED Always-On Retina Display',
      'S10 SiP with 4-Core Neural Engine',
      'ECG App, Blood Oxygen & Sleep Apnea Alerts',
      'Water Resistant 50m with Depth & Water Temp'
    ]
  },
  {
    id: 'p8',
    name: 'Logitech MX Master 3S',
    category: 'accessories',
    categoryLabel: 'Ergonomic Mice',
    image: 'assets/products/logitech-mx-master-3s.webp',
    price: 8995,
    oldPrice: 10995,
    tag: 'tag-popular',
    tagText: 'Productivity King',
    icon: 'fa-computer-mouse',
    rating: 4.9,
    reviews: 420,
    colors: ['Graphite Black', 'Pale Grey'],
    colorImages: {
      'Graphite Black': 'assets/products/logitech-mx-master-3s.webp',
      'Pale Grey': 'assets/products/colors/logitech-mx-master-3s-grey.png'
    },
    description: 'Performance wireless ergonomic mouse with Quiet Clicks, 8,000 DPI track-on-glass sensor, and MagSpeed electromagnetic scroll wheel.',
    specs: [
      '8,000 DPI Sensor (Tracks on any surface)',
      'MagSpeed Scroll: 1,000 lines per second',
      '90% Less Click Noise with Quiet Clicks',
      'Flow Cross-Computer Multi-OS Control'
    ]
  },
  {
    id: 'aud_airpods_pro2',
    name: 'Apple AirPods Pro (2nd Gen USB-C)',
    category: 'audio',
    categoryLabel: 'Audio & Sound',
    image: 'assets/products/audio-airpods-pro2.jpg',
    price: 22900,
    oldPrice: 24900,
    tag: 'tag-popular',
    tagText: 'Pro ANC Audio',
    icon: 'fa-headphones',
    rating: 4.9,
    reviews: 615,
    warranty: '1-Year Apple Limited Warranty',
    storages: ['USB-C MagSafe Edition'],
    storagePrices: { 'USB-C MagSafe Edition': 0 },
    colors: ['Cloud White'],
    colorImages: {
      'Cloud White': 'assets/products/audio-airpods-pro2.jpg'
    },
    description: 'Powered by the Apple H2 chip for up to 2x Active Noise Cancellation, Adaptive Audio, Personalized Spatial Audio, and IP54 dust & water resistance.',
    specs: [
      'Apple H2 Headphone Chip + Precision U1 Case',
      'Up to 2x Active Noise Cancellation & Transparency',
      'MagSafe USB-C Case with Precision Finding Speaker',
      'Up to 30 Hours Total Listening Time'
    ]
  },
  {
    id: 'aud_bose_qc_ultra',
    name: 'Bose QuietComfort Ultra Headphones',
    category: 'audio',
    categoryLabel: 'Audio & Sound',
    image: 'assets/products/audio-bose-qc-ultra.jpg',
    price: 31900,
    oldPrice: 35900,
    tag: 'tag-deal',
    tagText: 'World-Class ANC',
    icon: 'fa-headphones',
    rating: 4.8,
    reviews: 194,
    warranty: '1-Year Bose India Warranty',
    storages: ['Wireless ANC Edition'],
    storagePrices: { 'Wireless ANC Edition': 0 },
    colors: ['Sandstone White'],
    colorImages: {
      'Sandstone White': 'assets/products/audio-bose-qc-ultra.jpg'
    },
    description: 'Breakthrough Bose Immersive Audio meets CustomTune acoustic calibration and plush protein-leather cushions for effortless all-day studio silence.',
    specs: [
      'CustomTune World-Class Noise Cancellation',
      'Bose Immersive Spatial Audio + Snapdragon Sound',
      'Up to 24 Hours Battery Life & Multipoint Bluetooth',
      'Foldable Aluminum Yoke with Luxe Carry Case'
    ]
  },
  {
    id: 'gam_switch_oled',
    name: 'Nintendo Switch OLED Model',
    category: 'gaming',
    categoryLabel: 'Gaming Consoles',
    image: 'assets/products/gaming-switch-oled.jpg',
    price: 31990,
    oldPrice: 34990,
    tag: 'tag-popular',
    tagText: 'Handheld Hit',
    icon: 'fa-gamepad',
    rating: 4.9,
    reviews: 410,
    warranty: '1-Year Console Replacement Warranty',
    storages: ['64GB Console', '64GB + 256GB Bundle'],
    storagePrices: { '64GB Console': 0, '64GB + 256GB Bundle': 3000 },
    colors: ['Classic White'],
    colorImages: {
      'Classic White': 'assets/products/gaming-switch-oled.jpg'
    },
    description: '7-inch vibrant OLED handheld & docked home gaming system featuring a wide adjustable stand, wired LAN dock, and detachable Joy-Con controllers.',
    specs: [
      '7.0-Inch Vibrant OLED Touchscreen Display',
      'Play Handheld, Tabletop, or Docked TV Modes',
      '64GB Internal Storage + Wired LAN Dock',
      'Up to 9 Hours Battery Life'
    ]
  },
  {
    id: 'gam_rog_ally_x',
    name: 'ASUS ROG Ally X Gaming Handheld',
    category: 'gaming',
    categoryLabel: 'Gaming Consoles',
    image: 'assets/products/gaming-rog-ally.jpg',
    price: 79990,
    oldPrice: 89990,
    tag: 'tag-new',
    tagText: '80Wh PC Handheld',
    icon: 'fa-gamepad',
    rating: 4.8,
    reviews: 73,
    warranty: '1-Year ASUS India Warranty',
    storages: ['24GB / 1TB NVMe', '24GB / 2TB NVMe'],
    storagePrices: { '24GB / 1TB NVMe': 0, '24GB / 2TB NVMe': 10000 },
    colors: ['Matte Black'],
    colorImages: {
      'Matte Black': 'assets/products/gaming-rog-ally.jpg'
    },
    description: 'Next-gen Windows 11 portable gaming powerhouse equipped with AMD Ryzen Z1 Extreme, massive 80Wh battery, 24GB LPDDR5X RAM, and 120Hz VRR panel.',
    specs: [
      'AMD Ryzen Z1 Extreme + 24GB 7500MHz RAM',
      '7" FHD 120Hz FreeSync Premium Touchscreen',
      'Massive 80Wh Long-Endurance Battery + Dual USB-C',
      '1TB M.2 2280 SSD with Zero Gravity Thermal System'
    ]
  },
  {
    id: 'acc_anker_maggo',
    name: 'Anker MagGo 10K Qi2 Power Bank',
    category: 'accessories',
    categoryLabel: 'Accessories',
    image: 'assets/products/acc-anker-maggo.jpg',
    price: 7999,
    oldPrice: 9999,
    tag: 'tag-popular',
    tagText: 'Qi2 Certified',
    icon: 'fa-keyboard',
    rating: 4.8,
    reviews: 289,
    warranty: '18-Month Anker India Warranty',
    storages: ['10,000mAh Qi2 15W'],
    storagePrices: { '10,000mAh Qi2 15W': 0 },
    colors: ['Obsidian'],
    colorImages: {
      'Obsidian': 'assets/products/acc-anker-maggo.jpg'
    },
    description: 'Official Qi2-certified 15W ultra-fast magnetic wireless power bank featuring a live smart LCD battery gauge, kickstand, and 27W USB-C PD bidirectional port.',
    specs: [
      'Certified Qi2 15W Magnetic Wireless Fast Charge',
      '10,000mAh High-Density Cell + Smart LCD Display',
      'Integrated Foldable Hands-Free Kickstand',
      'ActiveShield 2.0 Real-Time Thermal Protection'
    ]
  },
  {
    id: 'acc_belkin_3in1',
    name: 'Belkin 3-in-1 MagSafe Charging Stand',
    category: 'accessories',
    categoryLabel: 'Accessories',
    image: 'assets/products/acc-belkin-3in1.jpg',
    price: 12999,
    oldPrice: 14999,
    tag: 'tag-deal',
    tagText: 'Desk Essential',
    icon: 'fa-keyboard',
    rating: 4.9,
    reviews: 175,
    warranty: '2-Year Belkin Connected Equipment Warranty',
    storages: ['Standard 15W', 'Qi2 Fast Charge'],
    storagePrices: { 'Standard 15W': 0, 'Qi2 Fast Charge': 1500 },
    colors: ['Matte White'],
    colorImages: {
      'Matte White': 'assets/products/acc-belkin-3in1.jpg'
    },
    description: 'Architectural weighted desk dock simultaneously fast-charging iPhone, Apple Watch, and AirPods via official magnetic MagSafe alignment.',
    specs: [
      '15W Official MagSafe Fast Wireless Charging',
      'Dedicated Apple Watch Fast-Charge Magnetic Puck',
      'StandBy Mode Landscape Desk Support',
      'Weighted Stainless Steel & Soft-Touch Base'
    ]
  },
  {
    id: 'acc_magic_trackpad',
    name: 'Apple Magic Trackpad (USB-C)',
    category: 'accessories',
    categoryLabel: 'Accessories',
    image: 'assets/products/acc-magic-trackpad.jpg',
    price: 12500,
    oldPrice: 14500,
    tag: 'tag-new',
    tagText: 'Force Touch',
    icon: 'fa-computer-mouse',
    rating: 4.8,
    reviews: 132,
    warranty: '1-Year Apple Limited Warranty',
    storages: ['USB-C Multi-Touch'],
    storagePrices: { 'USB-C Multi-Touch': 0 },
    colors: ['Cloud White'],
    colorImages: {
      'Cloud White': 'assets/products/acc-magic-trackpad.jpg'
    },
    description: 'Wireless and rechargeable Force Touch glass trackpad bringing full Multi-Touch macOS gestures to any Mac Studio, MacBook desk dock, or iPad setup.',
    specs: [
      'Edge-to-Edge Multi-Touch Glass Surface',
      'Sub-Surface Force Touch Haptic Pressure Sensors',
      'USB-C Fast Charging (1+ Month Battery Life)',
      'Automatic Bluetooth Pairing with macOS & iPadOS'
    ]
  },
  {
    id: 'acc_razer_bw_v4',
    name: 'Razer BlackWidow V4 Pro Keyboard',
    category: 'accessories',
    categoryLabel: 'Mechanical Keyboards',
    image: 'assets/products/acc-razer-blackwidow.jpg',
    price: 21999,
    oldPrice: 24999,
    tag: 'tag-new',
    tagText: 'RGB Command Dial',
    icon: 'fa-keyboard',
    rating: 4.9,
    reviews: 148,
    warranty: '2-Year Razer India Warranty',
    storages: ['Green Clicky Switch', 'Yellow Linear Switch'],
    storagePrices: { 'Green Clicky Switch': 0, 'Yellow Linear Switch': 1000 },
    colors: ['Matte Black'],
    colorImages: {
      'Matte Black': 'assets/products/acc-razer-blackwidow.jpg'
    },
    description: 'Flagship mechanical desktop keyboard equipped with a programmable Razer Command Dial, 8 dedicated macro keys, plush leatherette wrist rest, and per-key Chroma RGB.',
    specs: [
      'Programmable Command Dial + 8 Macro Keys',
      '5052 Aluminum Alloy Top Case with Doubleshot ABS Caps',
      'Magnetic Leatherette Wrist Rest with Underglow',
      '8,000Hz HyperPolling Wired + Dual USB Passthrough'
    ]
  },

  // --- FASHION & LIFESTYLE ---
  {
    id: 'fash_sneakers',
    name: 'Nike Air Max Pulse Sneakers',
    category: 'fashion',
    categoryLabel: 'Fashion & Footwear',
    image: 'assets/products/fashion-sneakers.jpg',
    price: 13995,
    oldPrice: 15995,
    tag: 'tag-popular',
    tagText: 'Streetwear Hit',
    icon: 'fa-shirt',
    rating: 4.8,
    reviews: 192,
    storages: ['UK 8', 'UK 9', 'UK 10', 'UK 11'],
    storagePrices: { 'UK 8': 0, 'UK 9': 0, 'UK 10': 0, 'UK 11': 0 },
    colors: ['Summit White', 'Obsidian'],
    colorImages: {
      'Summit White': 'assets/products/fashion-sneakers.jpg',
      'Obsidian': 'assets/products/colors/fashion-sneakers-obsidian.jpg'
    },
    description: 'Point-loaded Air cushioning inspired by London music style, pairing breathable mesh upper with textile-wrapped midsole.',
    specs: [
      '270-Degree Air Max Point-Loaded Cushioning',
      'Breathable Engineered Mesh & Synthetic Overlays',
      'Waffle Rubber Traction Outsole',
      'Lightweight All-Day Streetwear Comfort'
    ]
  },
  {
    id: 'fash_jacket',
    name: "Levi's Classic Indigo Denim Jacket",
    category: 'fashion',
    categoryLabel: 'Fashion & Apparel',
    image: 'assets/products/fashion-denim-jacket.jpg',
    price: 4599,
    oldPrice: 5999,
    tag: 'tag-deal',
    tagText: '23% OFF',
    icon: 'fa-shirt',
    rating: 4.8,
    reviews: 245,
    storages: ['S', 'M', 'L', 'XL'],
    storagePrices: { 'S': 0, 'M': 0, 'L': 0, 'XL': 200 },
    colors: ['Indigo Wash', 'Pitch Black'],
    colorImages: {
      'Indigo Wash': 'assets/products/fashion-denim-jacket.jpg',
      'Pitch Black': 'assets/products/colors/fashion-denim-jacket-black.jpg'
    },
    description: 'Iconic original trucker silhouette crafted from 100% heavyweight cotton denim with metal shank buttons and welt side pockets.',
    specs: [
      '100% Heavyweight Combed Cotton Denim',
      'Classic Regular Trucker Silhouette',
      'Pointed Collar & Brass Shank Closures',
      'Reinforced Dual Chest Flap Pockets'
    ]
  },
  {
    id: 'fash_tote',
    name: 'Lavie Luxe Quilted Tote Bag',
    category: 'fashion',
    categoryLabel: 'Fashion & Handbags',
    image: 'assets/products/fashion-tote-bag.jpg',
    price: 3299,
    oldPrice: 4499,
    tag: 'tag-new',
    tagText: 'New Collection',
    icon: 'fa-bag-shopping',
    rating: 4.7,
    reviews: 118,
    storages: ['Standard', 'Large'],
    storagePrices: { 'Standard': 0, 'Large': 500 },
    colors: ['Blush Pink', 'Jet Black'],
    colorImages: {
      'Blush Pink': 'assets/products/fashion-tote-bag.jpg',
      'Jet Black': 'assets/products/colors/fashion-tote-bag-jet-black.jpg'
    },
    description: 'Structured diamond-quilted vegan leather shoulder tote finished with gold chain straps, top zip closure, and spacious laptop sleeve.',
    specs: [
      'Premium Diamond-Quilted Vegan Leather',
      'Gold-Toned Dual Chain & Leather Straps',
      'Spacious Triple-Compartment Interior',
      'Fits up to 14" Ultrabook Safely'
    ]
  },

  // --- FOOD & GROCERY ---
  {
    id: 'food_coffee',
    name: 'Blue Tokai Artisanal Coffee Beans',
    category: 'food',
    categoryLabel: 'Food & Beverages',
    image: 'assets/products/food-coffee.jpg',
    price: 649,
    oldPrice: 749,
    tag: 'tag-popular',
    tagText: 'Single Estate',
    icon: 'fa-mug-hot',
    rating: 4.9,
    reviews: 315,
    storages: ['250g', '500g', '1kg'],
    storagePrices: { '250g': 0, '500g': 520, '1kg': 1350 },
    colors: ['Vienna Roast', 'Silver'],
    colorImages: {
      'Vienna Roast': 'assets/products/food-coffee.jpg',
      'Silver': 'assets/products/colors/food-coffee-silver.jpg'
    },
    description: '100% Specialty Grade A Arabica beans roasted fresh to order in small batches with dark chocolate, cocoa nib, and smoky caramel notes.',
    specs: [
      '100% High-Elevation Chikmagalur Arabica',
      'Roasted Fresh Upon Order (Nitrogen Flushed)',
      'Zero Artificial Flavors or Chicory',
      'Ideal for French Press, AeroPress & Espresso'
    ]
  },
  {
    id: 'food_almonds',
    name: 'Happilo California Roasted Almonds',
    category: 'food',
    categoryLabel: 'Food & Gourmet Snacks',
    image: 'assets/products/food-almonds.jpg',
    price: 799,
    oldPrice: 999,
    tag: 'tag-deal',
    tagText: '20% OFF',
    icon: 'fa-bowl-food',
    rating: 4.8,
    reviews: 410,
    storages: ['200g', '500g', '1kg'],
    storagePrices: { '200g': 0, '500g': 450, '1kg': 950 },
    colors: ['Natural Gold', 'Himalayan Pink'],
    colorImages: {
      'Natural Gold': 'assets/products/food-almonds.jpg',
      'Himalayan Pink': 'assets/products/colors/food-almonds-pink.jpg'
    },
    description: 'Crunchy premium California Non-Pareil whole almonds slow dry-roasted without oil for heart-healthy daily protein & Vitamin E.',
    specs: [
      'Grade-A California Non-Pareil Almonds',
      'Zero Oil Dry-Roasted Crunch',
      'Rich in Plant Protein, Fiber & Magnesium',
      'Airtight Vacuum-Sealed Freshness Jar'
    ]
  },
  {
    id: 'food_honey',
    name: 'Organic India Wild Forest Honey',
    category: 'food',
    categoryLabel: 'Food & Organic Pantry',
    image: 'assets/products/food-honey.jpg',
    price: 549,
    oldPrice: 650,
    tag: 'tag-popular',
    tagText: 'NMR Pure',
    icon: 'fa-jar',
    rating: 4.8,
    reviews: 275,
    storages: ['500g', '1kg'],
    storagePrices: { '500g': 0, '1kg': 480 },
    colors: ['Amber Gold'],
    colorImages: {
      'Amber Gold': 'assets/products/food-honey.jpg'
    },
    description: '100% raw, unfiltered multi-floral Himalayan wild forest honey tested NMR pure with zero added sugar syrup.',
    specs: [
      'NMR Lab-Tested 100% Pure Raw Honey',
      'Collected From Certified Organic Forests',
      'Natural Enzymes, Antioxidants & Pollen',
      'Hexagonal Reuseable Glass Jar'
    ]
  },

  // --- BEAUTY & PERSONAL CARE ---
  {
    id: 'beau_serum',
    name: 'Minimalist 10% Niacinamide Face Serum',
    category: 'beauty',
    categoryLabel: 'Beauty & Skincare',
    image: 'assets/products/beauty-serum.jpg',
    price: 599,
    oldPrice: 649,
    tag: 'tag-popular',
    tagText: 'Clinically Tested',
    icon: 'fa-sparkles',
    rating: 4.8,
    reviews: 520,
    storages: ['30ml', '50ml'],
    storagePrices: { '30ml': 0, '50ml': 300 },
    colors: ['Clear Matte'],
    colorImages: {
      'Clear Matte': 'assets/products/beauty-serum.jpg'
    },
    description: 'High-purity 10% Niacinamide + 1% Zinc daily clarifying serum formulated to control excess sebum, fade dark spots, and boost barrier health.',
    specs: [
      '10% Pharmaceutical-Grade Niacinamide',
      '1% Zinc PCA + Aloe Leaf Juice Base',
      'Fragrance-Free, Paraben-Free & Vegan',
      'Controls Oil & Visibly Refines Pores'
    ]
  },
  {
    id: 'beau_perfume',
    name: 'Forest Essentials Intense Oudh EDP',
    category: 'beauty',
    categoryLabel: 'Beauty & Fragrance',
    image: 'assets/products/beauty-perfume.jpg',
    price: 4250,
    oldPrice: 4800,
    tag: 'tag-new',
    tagText: 'Luxury Parfum',
    icon: 'fa-spray-can-sparkles',
    rating: 4.9,
    reviews: 140,
    storages: ['50ml', '100ml'],
    storagePrices: { '50ml': 0, '100ml': 2250 },
    colors: ['Amber Glass'],
    colorImages: {
      'Amber Glass': 'assets/products/beauty-perfume.jpg'
    },
    description: 'Long-lasting artisanal Eau De Parfum fermented in grain alcohol with aged Himalayan oudh wood, cardamom, and warm amber musk.',
    specs: [
      'High-Concentration Eau De Parfum (12h+ Longevity)',
      'Pure Steam-Distilled Essential Oils',
      'Notes of Cardamom, Saffron & Himalayan Oudh',
      'Hand-Crafted Heavy Glass Flacon'
    ]
  },
  {
    id: 'beau_sunscreen',
    name: 'La Roche-Posay Anthelios SPF 50+ Gel',
    category: 'beauty',
    categoryLabel: 'Beauty & Sun Care',
    image: 'assets/products/beauty-sunscreen.jpg',
    price: 1890,
    oldPrice: 2150,
    tag: 'tag-popular',
    tagText: 'UVMune 400',
    icon: 'fa-sun',
    rating: 4.9,
    reviews: 230,
    storages: ['50ml', '100ml'],
    storagePrices: { '50ml': 0, '100ml': 1200 },
    colors: ['Ultra Light'],
    colorImages: {
      'Ultra Light': 'assets/products/beauty-sunscreen.jpg'
    },
    description: 'Dermatologist-recommended ultra-light invisible fluid offering broad-spectrum UVA/UVB SPF 50+ protection with zero white cast.',
    specs: [
      'Broad Spectrum SPF 50+ PA++++ Protection',
      'Zero White Cast Matte Dry-Touch Finish',
      'Sweat, Sand & Water Resistant',
      'Non-Comedogenic & Safe for Sensitive Skin'
    ]
  },

  // --- HOME & LIVING ---
  {
    id: 'home_lamp',
    name: 'Philips Hue Gradient Table Lamp',
    category: 'home',
    categoryLabel: 'Home Lighting',
    image: 'assets/products/home-lamp.jpg',
    price: 14999,
    oldPrice: 17499,
    tag: 'tag-new',
    tagText: '16M Smart Colors',
    icon: 'fa-lightbulb',
    rating: 4.9,
    reviews: 84,
    storages: ['Standard'],
    storagePrices: { 'Standard': 0 },
    colors: ['Matte White', 'Carbon Black'],
    colorImages: {
      'Matte White': 'assets/products/home-lamp.jpg',
      'Carbon Black': 'assets/products/colors/home-lamp-black.jpg'
    },
    description: 'Seamless multi-color gradient smart bedside & desk lamp controllable via Hue App, Apple HomeKit, Alexa, and Google Home.',
    specs: [
      '16 Million Colors + Tunable Warm-to-Cool White',
      'Bluetooth & Matter-Ready Hue Bridge Sync',
      'Frosted Polycarbonate Diffuser Design',
      '25,000 Hours LED Lifespan'
    ]
  },
  {
    id: 'home_bedsheet',
    name: 'Spaces 400TC Egyptian Cotton Bedsheet',
    category: 'home',
    categoryLabel: 'Home Textiles',
    image: 'assets/products/home-bedsheet.jpg',
    price: 3499,
    oldPrice: 4999,
    tag: 'tag-deal',
    tagText: '30% OFF',
    icon: 'fa-couch',
    rating: 4.7,
    reviews: 312,
    storages: ['Queen', 'King'],
    storagePrices: { 'Queen': 0, 'King': 600 },
    colors: ['Sage', 'Cloud White'],
    colorImages: {
      'Sage': 'assets/products/home-bedsheet.jpg',
      'Cloud White': 'assets/products/colors/home-bedsheet-cloud.jpg'
    },
    description: 'Ultra-soft sateen weave 400 thread-count long-staple Egyptian cotton flat bedsheet set with 2 coordinated pillow covers.',
    specs: [
      '100% Long-Staple Combed Egyptian Cotton',
      'Silky 400 Thread-Count Sateen Weave',
      'Includes 1 Large Bedsheet + 2 Pillow Covers',
      'Fade-Resistant Skin-Safe Dyes'
    ]
  },
  {
    id: 'home_cookware',
    name: 'Staub Enameled Cast Iron Dutch Oven',
    category: 'home',
    categoryLabel: 'Home & Kitchen',
    image: 'assets/products/home-cookware.jpg',
    price: 18490,
    oldPrice: 22990,
    tag: 'tag-popular',
    tagText: 'French Heirloom',
    icon: 'fa-utensils',
    rating: 5.0,
    reviews: 95,
    storages: ['24cm (3.8L)', '26cm (5.2L)'],
    storagePrices: { '24cm (3.8L)': 0, '26cm (5.2L)': 4500 },
    colors: ['Cherry Red', 'Graphite Black'],
    colorImages: {
      'Cherry Red': 'assets/products/home-cookware.jpg',
      'Graphite Black': 'assets/products/colors/home-cookware-graphite.jpg'
    },
    description: 'French handcrafted enameled cast-iron cocotte with self-basting spiked lid for slow-cooked biryanis, stews, and artisan sourdough bread.',
    specs: [
      'Heavy-Gauge French Enameled Cast Iron',
      'Self-Basting Chistera Spiked Lid Interior',
      'Oven, Gas & Induction Compatible up to 260°C',
      'Lifetime Culinary Heirloom Durability'
    ]
  },

  // --- HOME APPLIANCES ---
  {
    id: 'appl_airfryer',
    name: 'Philips 6.2L Digital Air Fryer',
    category: 'appliances',
    categoryLabel: 'Kitchen Appliances',
    image: 'assets/products/appl-airfryer.jpg',
    price: 11499,
    oldPrice: 14995,
    tag: 'tag-popular',
    tagText: 'RapidAir Tech',
    icon: 'fa-blender',
    rating: 4.8,
    reviews: 380,
    storages: ['4.1L', '6.2L'],
    storagePrices: { '4.1L': 0, '6.2L': 2500 },
    colors: ['Matte Black'],
    colorImages: {
      'Matte Black': 'assets/products/appl-airfryer.jpg'
    },
    description: 'Extra-large family-size digital air fryer using patented Starfish RapidAir circulation to crisp food evenly with up to 90% less fat.',
    specs: [
      'Patented Starfish RapidAir 2000W Heating',
      'Touchscreen LED Panel with 7 Presets',
      '6.2L Family Basket (Dishwasher-Safe Parts)',
      'Up to 90% Less Oil Compared to Deep Frying'
    ]
  },
  {
    id: 'appl_purifier',
    name: 'Dyson Purifier Cool Formaldehyde',
    category: 'appliances',
    categoryLabel: 'Air Care Appliances',
    image: 'assets/products/appl-purifier.jpg',
    price: 52900,
    oldPrice: 59900,
    tag: 'tag-new',
    tagText: 'HEPA H13',
    icon: 'fa-fan',
    rating: 4.9,
    reviews: 122,
    storages: ['TP09'],
    storagePrices: { 'TP09': 0 },
    colors: ['Nickel Gold', 'White'],
    colorImages: {
      'Nickel Gold': 'assets/products/appl-purifier.jpg',
      'White': 'assets/products/colors/appl-purifier-white.jpg'
    },
    description: 'Fully sealed HEPA H13 whole-room purifier + bladeless cooling fan capturing 99.95% of ultrafine PM2.5 allergens and destroying formaldehyde.',
    specs: [
      'Sealed HEPA H13 + Activated Carbon Filtration',
      'Continuously Destroys Formaldehyde Molecules',
      'Real-Time LCD AQI & MyDyson App Telemetry',
      '350° Oscillation & Night Whisper Mode'
    ]
  },
  {
    id: 'appl_espresso',
    name: "De'Longhi Magnifica Bean-to-Cup Machine",
    category: 'appliances',
    categoryLabel: 'Coffee Appliances',
    image: 'assets/products/appl-espresso.jpg',
    price: 46900,
    oldPrice: 54900,
    tag: 'tag-deal',
    tagText: 'Italian Barista',
    icon: 'fa-mug-saucer',
    rating: 4.9,
    reviews: 88,
    storages: ['Standard'],
    storagePrices: { 'Standard': 0 },
    colors: ['Silver Metallic', 'Black'],
    colorImages: {
      'Silver Metallic': 'assets/products/appl-espresso.jpg',
      'Black': 'assets/products/colors/appl-espresso-black.jpg'
    },
    description: 'Automatic Italian bean-to-cup espresso machine featuring an integrated 13-setting conical burr grinder, 15-bar pump, and manual steam wand.',
    specs: [
      'Built-In 13-Step Silent Conical Burr Grinder',
      '15-Bar Professional Italian Espresso Extraction',
      'Microfoam Cappuccino Stainless Milk Frother',
      'One-Touch Single/Double Shot & Aroma Control'
    ]
  },

  // --- SPORTS & FITNESS ---
  {
    id: 'sprt_bat',
    name: 'SG Sunny Tonny English Willow Bat',
    category: 'sports',
    categoryLabel: 'Sports & Cricket',
    image: 'assets/products/sports-cricket-bat.jpg',
    price: 12499,
    oldPrice: 15999,
    tag: 'tag-popular',
    tagText: 'Grade-2 Willow',
    icon: 'fa-baseball-bat-ball',
    rating: 4.9,
    reviews: 156,
    storages: ['Short Handle', 'Long Handle'],
    storagePrices: { 'Short Handle': 0, 'Long Handle': 500 },
    colors: ['Natural Willow'],
    colorImages: {
      'Natural Willow': 'assets/products/sports-cricket-bat.jpg'
    },
    description: 'Pro-grade handcrafted English Willow cricket bat with thick edges, traditional mid-to-low sweet spot, and Singapore cane handle.',
    specs: [
      'Handpicked Seasoned Grade-2 English Willow',
      '12-Piece Imported Sarawak Cane Handle',
      'Massive Contoured Edges & Light Pickup Balance',
      'Pre-Knocked Finish with Full-Length Padded Cover'
    ]
  },
  {
    id: 'sprt_watch',
    name: 'Garmin Forerunner 265 GPS Watch',
    category: 'sports',
    categoryLabel: 'Sports & Running',
    image: 'assets/products/sports-garmin-watch.jpg',
    price: 44990,
    oldPrice: 49990,
    tag: 'tag-new',
    tagText: 'Triathlon GPS',
    icon: 'fa-stopwatch-20',
    rating: 4.9,
    reviews: 92,
    storages: ['42mm', '46mm'],
    storagePrices: { '42mm': 0, '46mm': 1500 },
    colors: ['Black', 'Aqua Blue'],
    colorImages: {
      'Black': 'assets/products/sports-garmin-watch.jpg',
      'Aqua Blue': 'assets/products/colors/sports-garmin-aqua.jpg'
    },
    description: 'Brilliant AMOLED running & triathlon smartwatch with multi-band GNSS accuracy, HRV training readiness, and 13-day battery endurance.',
    specs: [
      '1.3" Bright AMOLED Touchscreen + 5 Buttons',
      'Multi-Band SatIQ Precision GPS Tracking',
      'Morning Report, HRV Status & Running Dynamics',
      'Up to 13 Days Smartwatch Battery Life'
    ]
  },
  {
    id: 'sprt_dumbbells',
    name: 'Bowflex SelectTech 552 Adjustable Dumbbells',
    category: 'sports',
    categoryLabel: 'Sports & Home Gym',
    image: 'assets/products/sports-dumbbells.jpg',
    price: 24999,
    oldPrice: 31999,
    tag: 'tag-deal',
    tagText: '15 Weights in 1',
    icon: 'fa-dumbbell',
    rating: 4.8,
    reviews: 205,
    storages: ['24kg Pair'],
    storagePrices: { '24kg Pair': 0 },
    colors: ['Carbon Black'],
    colorImages: {
      'Carbon Black': 'assets/products/sports-dumbbells.jpg'
    },
    description: 'Space-saving dial-adjustable dumbbell pair replacing 15 sets of weights from 2.5kg to 24kg per hand with quiet durable molding.',
    specs: [
      'Adjusts From 2kg to 24kg With One Dial Turn',
      'Replaces 30 Individual Gym Dumbbells',
      'Durable Non-Slip Molding Around Steel Plates',
      'Includes Heavy-Duty Storage Cradle Tray'
    ]
  }
];

const DEFAULT_PRODUCTS = PRODUCTS.map(p => ({ ...p }));

const DEFAULT_COUPONS = [];

function getManagedCoupons() {
  try {
    const raw = localStorage.getItem('nexus_coupons');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) { }
  return DEFAULT_COUPONS.map(c => ({ ...c }));
}

function getActiveCouponsList() {
  return getManagedCoupons().filter(c => c && c.code && c.active !== false);
}

function buildAvailableOffersMarkup(subtotal = 0) {
  const active = getActiveCouponsList();
  if (active.length === 0) {
    return `
      <div class="cart-offers-head">
        <span><i class="fa-solid fa-tags"></i> Offers &amp; Coupons</span>
      </div>
      <div class="offer-chip-sub">No active promo codes available right now.</div>
    `;
  }
  return `
    <div class="cart-offers-head">
      <span><i class="fa-solid fa-tags"></i> Available Offers &amp; Coupons (${active.length})</span>
    </div>
    <div class="cart-offers-list">
      ${active.map(c => {
        const minReq = Number(c.minOrder) || 0;
        const isApplied = appliedCoupon && String(appliedCoupon).toUpperCase() === String(c.code).toUpperCase();
        const minText = minReq > 0
          ? (subtotal >= minReq ? `Min order ${formatINR(minReq)} (Unlocked)` : `Min order ${formatINR(minReq)}`)
          : 'Valid on any order';
        return `
          <div class="offer-chip-row">
            <div class="offer-chip-meta">
              <div class="offer-chip-top">
                <span class="offer-chip-code">${c.code}</span>
                <span class="offer-chip-pct">${c.discountPct}% OFF</span>
              </div>
              <div class="offer-chip-sub">${c.label ? `${c.label} • ` : ''}${minText}</div>
            </div>
            <button type="button"
                    class="btn-offer-apply ${isApplied ? 'is-applied' : ''}"
                    data-quick-apply-coupon="${c.code}"
                    ${isApplied ? 'disabled' : ''}>
              ${isApplied ? 'Applied ✓' : 'Apply'}
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function updateHomeOffersStrip() {
  const textEl = document.getElementById('deals-promo-text');
  if (!textEl) return;
  const active = getActiveCouponsList();
  if (active.length > 0) {
    const first = active[0];
    textEl.innerHTML = `
      <span class="deals-pill"><i class="fa-solid fa-ticket"></i> Extra ${first.discountPct}% OFF</span>
      <strong>Use code <code>${first.code}</code> at checkout${active.length > 1 ? ` (+${active.length - 1} more active coupon${active.length > 2 ? 's' : ''})` : ''}!</strong>
    `;
  } else {
    textEl.innerHTML = `
      <span class="deals-pill"><i class="fa-solid fa-tag"></i> Instant Markdowns</span>
      <strong>Apply active promo codes at checkout on top of instant markdowns!</strong>
    `;
  }
}

function resolveActiveCoupon(code) {
  if (!code) return null;
  const upper = String(code).trim().toUpperCase();
  return getManagedCoupons().find(c => String(c.code).toUpperCase() === upper && c.active !== false) || null;
}

function applyAdminProductState() {
  let adminData = { overrides: {}, custom: [], deletedIds: [] };
  try {
    const raw = localStorage.getItem('nexus_admin_products');
    if (raw) adminData = { ...adminData, ...JSON.parse(raw) };
  } catch (e) { }

  const deletedSet = new Set(Array.isArray(adminData.deletedIds) ? adminData.deletedIds : []);
  const overrides = adminData.overrides && typeof adminData.overrides === 'object' ? adminData.overrides : {};
  const custom = Array.isArray(adminData.custom) ? adminData.custom : [];

  const merged = [];
  DEFAULT_PRODUCTS.forEach(p => {
    if (deletedSet.has(p.id)) return;
    const ov = overrides[p.id];
    merged.push(ov ? { ...p, ...ov } : { ...p });
  });
  custom.forEach(cp => {
    if (cp && cp.id && !deletedSet.has(cp.id)) {
      merged.push({ ...cp });
    }
  });

  PRODUCTS.splice(0, PRODUCTS.length, ...merged);
}

// ==========================================
// 2. STATE INITIALIZATION
// ==========================================
let cart = [];
let wishlist = new Set();
let appliedCoupon = null; // Active promo code
let currentCategory = 'all';
let specialTagFilter = null;
let searchQuery = '';
let currentSort = 'featured';
let selectedBrands = new Set();
let priceRangeFilter = 'all';
let minRatingFilter = 0;
let availabilityFilter = 'all';
let minDiscountFilter = 0;
let cardSelectedColors = {};
let cardSelectedStorages = {};
let pendingRemoveKey = null;
let quickViewProduct = null;
let currentPageState = { route: 'home', param: null };
let lastPlacedOrderId = null;
let currentUser = {
  loggedIn: false,
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pin: '',
  role: 'customer'
};

const GUEST_PROFILE_STORAGE_KEY = 'nexus_guest_profile';
let pendingPostOnboardingCheckout = false;
let pendingBuyNowProductName = '';

function isAccountSuspendedLocal(rawEmail) {
  const clean = String(rawEmail || '').trim().toLowerCase();
  if (!clean) return false;
  try {
    const regMatch = getRegisteredAccounts().find(a => String(a.email || '').trim().toLowerCase() === clean);
    if (regMatch && regMatch.blocked === true) return true;
    const rawAdm = localStorage.getItem('nexus_admin_customers');
    if (rawAdm) {
      const admList = JSON.parse(rawAdm);
      if (Array.isArray(admList)) {
        const admMatch = admList.find(a => String(a.email || '').trim().toLowerCase() === clean);
        if (admMatch && admMatch.blocked === true) return true;
      }
    }
  } catch (e) { }
  return false;
}

function handleSuspendedAccountLock(rawEmail, customMsg = '') {
  const clean = String(rawEmail || '').trim().toLowerCase();
  if (clean) {
    try {
      const accts = getRegisteredAccounts();
      let updated = false;
      const next = accts.map(a => {
        if (String(a.email || '').trim().toLowerCase() === clean) {
          updated = true;
          return { ...a, blocked: true };
        }
        return a;
      });
      if (updated) saveRegisteredAccounts(next);
    } catch (e) { }
  }
  if (currentUser && currentUser.loggedIn && (!clean || String(currentUser.email || '').trim().toLowerCase() === clean)) {
    try {
      localStorage.removeItem('nexus_user');
      localStorage.removeItem('nexus_admin_session');
    } catch (e) { }
    resetCurrentUserToGuest();
    syncHeaderAccountUI();
  }
  pendingPostOnboardingCheckout = false;
  closeCart();
  closeCheckout();
  closeRazorpaySimulatorModal();
  if (['checkout', 'payment-success'].includes(currentPageState.route)) {
    navigateToPage('login');
  }
  const msg = customMsg || 'Your account has been suspended by Store Admin and cannot place orders.';
  fireSwal({
    icon: 'error',
    title: 'Account Suspended',
    text: msg
  }, msg);
}

function requireLoggedInAccountForOrder(productName = '') {
  if (currentUser && currentUser.loggedIn) {
    if (isAccountSuspendedLocal(currentUser.email)) {
      handleSuspendedAccountLock(currentUser.email);
      return false;
    }
    return true;
  }
  pendingPostOnboardingCheckout = true;
  pendingBuyNowProductName = productName || (cart[0]?.name || '');
  closeCart();
  closeCheckout();
  navigateToPage('register');
  return false;
}

function hasCompletedShopperDetails(user = currentUser) {
  if (!user) return false;
  const nameOk = String(user.name || '').trim().length >= 2;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(user.email || '').trim());
  const phoneOk = String(user.phone || '').replace(/\D/g, '').length >= 10;
  const addrOk = String(user.address || '').trim().length >= 3;
  const cityOk = String(user.city || '').trim().length >= 2;
  const stateOk = String(user.state || '').trim().length >= 2;
  const pinOk = String(user.pin || '').replace(/\D/g, '').length >= 6;
  return Boolean(
    (user.onboardingCompleted || user.guestProfileCompleted) &&
    nameOk && emailOk && phoneOk && addrOk && cityOk && stateOk && pinOk
  );
}

function validateOrderShippingPayload(payload) {
  if (!payload) return { ok: false, message: 'Please fill in all shipping & contact details before ordering.' };
  if (String(payload.name || '').trim().length < 2) return { ok: false, message: 'Please enter your full name.' };
  if (String(payload.phone || '').replace(/\D/g, '').length < 10) return { ok: false, message: 'Please enter a valid 10-digit mobile number.' };
  if (String(payload.address || '').trim().length < 3) return { ok: false, message: 'Please enter your delivery street address.' };
  if (String(payload.city || '').trim().length < 2) return { ok: false, message: 'Please enter your city.' };
  if (String(payload.state || '').trim().length < 2) return { ok: false, message: 'Please enter your state.' };
  if (String(payload.pin || '').replace(/\D/g, '').length < 6) return { ok: false, message: 'Please enter a valid 6-digit PIN code.' };
  return { ok: true };
}

function resetCurrentUserToGuest() {
  currentUser = {
    loggedIn: false,
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pin: '',
    preferredCategories: ['phones'],
    preferredPayment: 'Razorpay',
    deliveryPreference: 'Standard Free Delivery',
    onboardingCompleted: false,
    guestProfileCompleted: false,
    role: STORE_ROLES.CUSTOMER
  };
}

function performCustomerLogout(useSwalAlert = true) {
  resetCurrentUserToGuest();
  try {
    localStorage.removeItem('nexus_user');
    localStorage.removeItem(GUEST_PROFILE_STORAGE_KEY);
    localStorage.removeItem('nexus_admin_session');
  } catch (err) { }
  pendingPostOnboardingCheckout = false;
  pendingBuyNowProductName = '';
  if (typeof syncHeaderAccountUI === 'function') syncHeaderAccountUI();
  if (typeof renderOrdersModal === 'function') renderOrdersModal();
  if (typeof navigateToPage === 'function') navigateToPage('home', {}, { instant: true });
  if (useSwalAlert && typeof fireSwal === 'function') {
    fireSwal({
      icon: 'success',
      title: 'Logged Out',
      text: 'You have been signed out cleanly.',
      timer: 1600,
      showConfirmButton: false,
      returnFocus: false,
      didClose: () => { if (typeof scrollPageToTopInstant === 'function') scrollPageToTopInstant(); }
    }, 'You have been logged out cleanly.');
  } else if (typeof showToast === 'function') {
    showToast('Signed out of NexusStore.');
  }
}

function confirmCustomerLogout(useSwalAlert = true) {
  const acctLabel = (currentUser && currentUser.email) ? ` from ${currentUser.email}` : '';
  if (typeof Swal !== 'undefined' && typeof Swal.fire === 'function') {
    Swal.fire({
      icon: 'warning',
      title: 'Confirm Logout?',
      text: `Are you sure you want to log out${acctLabel}?`,
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, Log Out',
      cancelButtonText: 'Stay Logged In',
      reverseButtons: true,
      returnFocus: false
    }).then((res) => {
      if (res && res.isConfirmed) {
        performCustomerLogout(useSwalAlert);
      }
    });
    return;
  }
  if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
    if (!window.confirm(`Are you sure you want to log out${acctLabel}?`)) return;
  }
  performCustomerLogout(useSwalAlert);
}

// Load persisted state from localStorage
function loadState() {
  try {
    const savedCart = localStorage.getItem('nexus_cart');
    if (savedCart) {
      cart = JSON.parse(savedCart);
    } else {
      // Default initial starter item (iPhone 16 Pro Max)
      cart = [{
        id: 'p2_16promax',
        cartKey: 'p2_16promax_256GB_Black Titanium',
        name: 'iPhone 16 Pro Max',
        storage: '256GB',
        color: 'Black Titanium',
        unitPrice: 134900,
        qty: 1
      }];
    }

    const savedWishlist = localStorage.getItem('nexus_wishlist');
    if (savedWishlist) {
      wishlist = new Set(JSON.parse(savedWishlist));
    }

    const savedCoupon = localStorage.getItem('nexus_coupon');
    if (savedCoupon && resolveActiveCoupon(savedCoupon)) {
      appliedCoupon = savedCoupon.trim().toUpperCase();
    } else if (savedCoupon) {
      appliedCoupon = null;
    }

    applyAdminProductState();

    const savedUser = localStorage.getItem('nexus_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      const regEmail = String(parsedUser?.email || '').trim().toLowerCase();
      const matchedAcct = parsedUser?.loggedIn
        ? getRegisteredAccounts().find(a => String(a.email || '').trim().toLowerCase() === regEmail)
        : null;
      if (matchedAcct && !matchedAcct.blocked && !isAccountSuspendedLocal(matchedAcct.email)) {
        currentUser = {
          loggedIn: true,
          name: matchedAcct.name || parsedUser.name,
          email: matchedAcct.email,
          phone: parsedUser.phone || matchedAcct.phone || '',
          address: parsedUser.address ?? matchedAcct.address ?? '',
          city: parsedUser.city ?? matchedAcct.city ?? '',
          state: parsedUser.state ?? matchedAcct.state ?? '',
          pin: parsedUser.pin ?? matchedAcct.pin ?? '',
          preferredCategories: Array.isArray(parsedUser.preferredCategories)
            ? parsedUser.preferredCategories
            : (Array.isArray(matchedAcct.preferredCategories) ? matchedAcct.preferredCategories : ['phones']),
          preferredPayment: parsedUser.preferredPayment || matchedAcct.preferredPayment || 'Razorpay',
          deliveryPreference: parsedUser.deliveryPreference || matchedAcct.deliveryPreference || 'Standard Free Delivery',
          onboardingCompleted: Boolean(matchedAcct.onboardingCompleted || parsedUser.onboardingCompleted),
          guestProfileCompleted: false,
          role: getCurrentUserRoleForEmail(matchedAcct.email, matchedAcct.role)
        };
      } else {
        localStorage.removeItem('nexus_user');
        localStorage.removeItem('nexus_admin_session');
        resetCurrentUserToGuest();
      }
    } else {
      resetCurrentUserToGuest();
    }
  } catch (err) {
    console.warn('Error loading localStorage state', err);
  }
}

const STORE_ADMIN_EMAIL = 'rathorebhuvi52@gmail.com';
const STORE_ROLES = { CUSTOMER: 'customer', ADMIN: 'admin', SUPER_ADMIN: 'super_admin' };
const ACCOUNTS_STORAGE_KEY = 'nexus_accounts';

function getRegisteredAccounts() {
  let list = [];
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed;
    }
  } catch (e) { }

  if (!list.some(a => String(a.email || '').trim().toLowerCase() === STORE_ADMIN_EMAIL)) {
    list.unshift({
      name: 'Bhuvi Rathore',
      email: STORE_ADMIN_EMAIL,
      phone: '7999510832',
      password: 'admin123',
      role: STORE_ROLES.SUPER_ADMIN,
      address: 'City Center, Near MPCT Campus',
      city: 'Gwalior',
      state: 'Madhya Pradesh',
      pin: '474001',
      onboardingCompleted: true,
      preferredCategories: ['phones', 'laptops'],
      preferredPayment: 'Razorpay'
    });
  }
  return list;
}

function saveRegisteredAccounts(list) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(list));
  } catch (e) { }
}

function authenticateNexusAccount(rawEmail, password) {
  const email = String(rawEmail || '').trim().toLowerCase();
  if (!email || !password) {
    return { ok: false, message: 'Please enter both your email address and password.' };
  }
  const acct = getRegisteredAccounts().find(a => String(a.email || '').trim().toLowerCase() === email);
  if (!acct) {
    return { ok: false, reason: 'not-found', message: `No account found for "${email}". Please Create Account first.` };
  }
  if (acct.blocked === true || isAccountSuspendedLocal(email)) {
    return { ok: false, reason: 'blocked', message: 'Your account has been suspended by Store Admin. Please contact support.' };
  }
  if (acct.password !== password) {
    return { ok: false, reason: 'wrong-password', message: 'Incorrect password. Please try again.' };
  }
  return { ok: true, account: acct };
}

function registerNexusAccount({ name, email, phone, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPhone = String(phone || '').trim();
  if (!cleanName || !cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, message: 'Please enter a valid full name and email address.' };
  }
  if (cleanPhone.replace(/\D/g, '').length < 10) {
    return { ok: false, message: 'Please enter a valid 10-digit mobile number.' };
  }
  if (!password || password.length < 6) {
    return { ok: false, message: 'Password must be at least 6 characters long.' };
  }

  const list = getRegisteredAccounts();
  if (list.some(a => String(a.email || '').trim().toLowerCase() === cleanEmail)) {
    return { ok: false, message: `An account for "${cleanEmail}" already exists. Please Sign In.` };
  }

  const newAccount = {
    name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    password,
    role: cleanEmail === STORE_ADMIN_EMAIL ? STORE_ROLES.SUPER_ADMIN : STORE_ROLES.CUSTOMER,
    address: '',
    city: '',
    state: '',
    pin: '',
    onboardingCompleted: false,
    preferredCategories: ['phones'],
    preferredPayment: 'Razorpay',
    createdAt: new Date().toISOString()
  };
  list.push(newAccount);
  saveRegisteredAccounts(list);
  return { ok: true, account: newAccount };
}

function getCurrentUserRoleForEmail(email, storedRole) {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) return STORE_ROLES.CUSTOMER;
  if (clean === STORE_ADMIN_EMAIL) return STORE_ROLES.SUPER_ADMIN;
  if (storedRole === STORE_ROLES.ADMIN) return STORE_ROLES.ADMIN;
  return STORE_ROLES.CUSTOMER;
}

function getCurrentUserRole() {
  if (!currentUser || !currentUser.loggedIn) return STORE_ROLES.CUSTOMER;
  return getCurrentUserRoleForEmail(currentUser.email, currentUser.role);
}

function isStoreAdminUser() {
  const role = getCurrentUserRole();
  return role === STORE_ROLES.ADMIN || role === STORE_ROLES.SUPER_ADMIN;
}

function saveUserSession() {
  try {
    currentUser.role = getCurrentUserRole();
    localStorage.setItem('nexus_user', JSON.stringify(currentUser));
    if (!isStoreAdminUser()) {
      localStorage.removeItem('nexus_admin_session');
    }
  } catch (e) { }
}

function syncHeaderAccountUI() {
  const avatarEl = document.getElementById('header-account-avatar');
  const nameEl = document.getElementById('header-account-name');
  const emailEl = document.getElementById('header-account-email');
  const authLabelEl = document.getElementById('acct-auth-label');
  const loginBtnEl = document.getElementById('acct-login-btn');
  const logoutBtnEl = document.getElementById('acct-logout-btn');

  if (!nameEl || !emailEl) return;

  if (currentUser && currentUser.loggedIn) {
    const initials = (currentUser.name || 'BR').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'BR';
    if (avatarEl) avatarEl.textContent = initials;
    nameEl.textContent = currentUser.name;
    emailEl.textContent = currentUser.email;
    if (authLabelEl) authLabelEl.textContent = 'Logout';
    if (loginBtnEl) loginBtnEl.classList.add('hidden');
    if (logoutBtnEl) logoutBtnEl.classList.remove('hidden');
  } else if (hasCompletedShopperDetails(currentUser)) {
    const initials = (currentUser.name || 'G').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'G';
    if (avatarEl) avatarEl.textContent = initials;
    nameEl.textContent = currentUser.name;
    emailEl.textContent = `${currentUser.email} (Guest)`;
    if (authLabelEl) authLabelEl.textContent = 'Sign In / Register';
    if (loginBtnEl) loginBtnEl.classList.remove('hidden');
    if (logoutBtnEl) logoutBtnEl.classList.add('hidden');
  } else {
    if (avatarEl) avatarEl.textContent = 'G';
    nameEl.textContent = 'Guest Shopper';
    emailEl.textContent = 'Create account / Sign in to order';
    if (authLabelEl) authLabelEl.textContent = 'Sign In / Register';
    if (loginBtnEl) loginBtnEl.classList.remove('hidden');
    if (logoutBtnEl) logoutBtnEl.classList.add('hidden');
  }
  if (typeof renderNotificationsDropdown === 'function') {
    renderNotificationsDropdown();
  }
}

function saveCart() {
  try {
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
  } catch (e) { }
}

function saveWishlist() {
  try {
    localStorage.setItem('nexus_wishlist', JSON.stringify(Array.from(wishlist)));
  } catch (e) { }
}

// Format currency in Indian Rupees (₹)
function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

// ==========================================
// 3. UI RENDERING FUNCTIONS
// ==========================================

// Shared product search matcher (used by catalog & live search suggestions)
function matchesSearchProduct(p, rawQuery) {
  const q = rawQuery.toLowerCase().trim();
  if (!q) return true;

  const cleanQ = q.replace(/[^a-z0-9]/g, '');
  const cleanName = p.name.toLowerCase().replace(/[^a-z0-9]/g, '');

  const matchName = p.name.toLowerCase().includes(q) || cleanName.includes(cleanQ);
  const matchCat = p.categoryLabel.toLowerCase().includes(q);
  const matchDesc = p.description.toLowerCase().includes(q);
  const matchSpecs = p.specs && p.specs.some(s => s.toLowerCase().includes(q));

  // Multi-word flexible matching (e.g. "iphone 17" matches if name or specs contain both words)
  const words = q.split(/\s+/).filter(Boolean);
  const allWordsMatch = words.length > 1 && words.every(w =>
    p.name.toLowerCase().includes(w) ||
    p.description.toLowerCase().includes(w) ||
    (p.specs && p.specs.some(s => s.toLowerCase().includes(w)))
  );

  return Boolean(matchName || matchCat || matchDesc || matchSpecs || allWordsMatch);
}

// Resolve normalized metadata (brand, discount %, stock status) for filtering & cards
function getProductMeta(product) {
  const lower = product.name.toLowerCase();
  let brand = 'Nexus';
  if (lower.includes('iphone') || lower.includes('macbook') || lower.includes('apple')) {
    brand = 'Apple';
  } else if (lower.includes('sony') || lower.includes('playstation')) {
    brand = 'Sony';
  } else if (lower.includes('samsung')) {
    brand = 'Samsung';
  } else if (lower.includes('google') || lower.includes('pixel')) {
    brand = 'Google';
  } else if (lower.includes('oppo')) {
    brand = 'Oppo';
  } else if (lower.includes('vivo')) {
    brand = 'Vivo';
  } else if (lower.includes('oneplus')) {
    brand = 'OnePlus';
  } else if (lower.includes('xiaomi') || lower.includes('redmi')) {
    brand = 'Xiaomi';
  } else if (lower.includes('keychron')) {
    brand = 'Keychron';
  } else if (lower.includes('logitech')) {
    brand = 'Logitech';
  } else if (lower.includes('nike')) {
    brand = 'Nike';
  } else if (lower.includes("levi's") || lower.includes('levis')) {
    brand = "Levi's";
  } else if (lower.includes('lavie')) {
    brand = 'Lavie';
  } else if (lower.includes('blue tokai')) {
    brand = 'Blue Tokai';
  } else if (lower.includes('happilo')) {
    brand = 'Happilo';
  } else if (lower.includes('organic india')) {
    brand = 'Organic India';
  } else if (lower.includes('minimalist')) {
    brand = 'Minimalist';
  } else if (lower.includes('forest essentials')) {
    brand = 'Forest Essentials';
  } else if (lower.includes('la roche-posay')) {
    brand = 'La Roche-Posay';
  } else if (lower.includes('philips')) {
    brand = 'Philips';
  } else if (lower.includes('spaces')) {
    brand = 'Spaces';
  } else if (lower.includes('staub')) {
    brand = 'Staub';
  } else if (lower.includes('dyson')) {
    brand = 'Dyson';
  } else if (lower.includes("de'longhi") || lower.includes('delonghi')) {
    brand = "De'Longhi";
  } else if (lower.startsWith('sg ') || lower.includes('sunny tonny')) {
    brand = 'SG';
  } else if (lower.includes('garmin')) {
    brand = 'Garmin';
  } else if (lower.includes('asus')) {
    brand = 'ASUS';
  } else if (lower.includes('dell')) {
    brand = 'Dell';
  } else if (lower.includes('lenovo') || lower.includes('thinkpad')) {
    brand = 'Lenovo';
  } else if (lower.includes('hp ')) {
    brand = 'HP';
  } else if (lower.includes('bose')) {
    brand = 'Bose';
  } else if (lower.includes('nintendo')) {
    brand = 'Nintendo';
  } else if (lower.includes('anker')) {
    brand = 'Anker';
  } else if (lower.includes('belkin')) {
    brand = 'Belkin';
  } else if (lower.includes('razer')) {
    brand = 'Razer';
  } else if (lower.includes('bowflex')) {
    brand = 'Bowflex';
  }

  const discountPercent = product.oldPrice && product.oldPrice > product.price
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;
  const defaultStock = ['p2_15promax', 'p4', 'p2_se'].includes(product.id) ? 'low-stock' : 'in-stock';
  const stockType = product.stockType || defaultStock;
  const stockLabel = stockType === 'out-of-stock'
    ? 'Out of Stock'
    : (stockType === 'low-stock' ? 'Limited Stock' : 'In Stock');
  const warranty = product.warranty || (['laptops', 'gaming'].includes(product.category) ? '2-Year Brand Warranty' : '1-Year Manufacturer Warranty');

  return {
    brand,
    discountPercent,
    stockType,
    stockLabel,
    warranty
  };
}

function getStorageStockStatus(productOrId, storage) {
  const prod = typeof productOrId === 'string'
    ? PRODUCTS.find(p => p.id === productOrId)
    : productOrId;
  if (!prod) return 'in-stock';
  const baseStock = getProductMeta(prod).stockType;
  if (baseStock === 'out-of-stock') return 'out-of-stock';
  if (storage && prod.storageStock && prod.storageStock[storage]) {
    return prod.storageStock[storage];
  }
  return baseStock;
}

function getDefaultAvailableStorage(prod) {
  if (!prod || !Array.isArray(prod.storages) || prod.storages.length === 0) return null;
  return prod.storages.find(s => getStorageStockStatus(prod, s) !== 'out-of-stock') || prod.storages[0];
}

function isProductOutOfStock(productOrId, storage = null) {
  const prod = typeof productOrId === 'string'
    ? PRODUCTS.find(p => p.id === productOrId)
    : productOrId;
  if (!prod) return false;
  const baseStock = getProductMeta(prod).stockType;
  if (baseStock === 'out-of-stock') return true;
  if (storage) {
    return getStorageStockStatus(prod, storage) === 'out-of-stock';
  }
  if (Array.isArray(prod.storages) && prod.storages.length > 0 && prod.storageStock) {
    return prod.storages.every(s => getStorageStockStatus(prod, s) === 'out-of-stock');
  }
  return false;
}

function getCartOutOfStockItems() {
  return cart.filter(item => isProductOutOfStock(item.id, item.storage));
}

function showOutOfStockAlert(namesText, actionLabel = 'cannot be ordered') {
  const msg = `${namesText} is currently Out of Stock and ${actionLabel}.`;
  fireSwal({
    icon: 'error',
    title: 'Out of Stock',
    text: msg
  }, msg);
}

// Render Product Catalog Cards
function renderProducts() {
  const grid = document.getElementById('products-grid');
  const countLabel = document.getElementById('catalog-count-label');
  if (!grid) return;

  // Filter by sidebar criteria, showcase tag filter, and search query
  let list = PRODUCTS.filter(p => {
    const meta = getProductMeta(p);
    if (currentCategory !== 'all' && p.category !== currentCategory) return false;
    if (selectedBrands.size > 0 && !selectedBrands.has(meta.brand)) return false;
    if (priceRangeFilter === 'under-50k' && p.price >= 50000) return false;
    if (priceRangeFilter === '50k-100k' && (p.price < 50000 || p.price > 100000)) return false;
    if (priceRangeFilter === 'above-100k' && p.price <= 100000) return false;
    if (minRatingFilter > 0 && p.rating < minRatingFilter) return false;
    if (availabilityFilter !== 'all' && meta.stockType !== availabilityFilter) return false;
    if (minDiscountFilter > 0 && meta.discountPercent < minDiscountFilter) return false;
    if (specialTagFilter && p.tag !== specialTagFilter) return false;
    if (!matchesSearchProduct(p, searchQuery)) return false;
    return true;
  });

  // Sort across all 6 modes
  if (currentSort === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'newest') {
    list.sort((a, b) => {
      const score = (p) => (p.tag === 'tag-new' ? 2 : 0) + (/s26|s25|z fold6|z flip6|f55|17|series 10|q1 pro/i.test(p.name) ? 1 : 0);
      return score(b) - score(a) || b.rating - a.rating;
    });
  } else if (currentSort === 'rating') {
    list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  } else if (currentSort === 'best-selling') {
    list.sort((a, b) => {
      const popDiff = (b.tag === 'tag-popular' ? 1 : 0) - (a.tag === 'tag-popular' ? 1 : 0);
      return popDiff || b.reviews - a.reviews;
    });
  }

  // Update counter
  if (countLabel) {
    countLabel.textContent = `Showing ${list.length} of ${PRODUCTS.length} premium products & flagship variants`;
  }

  renderActiveFilterChips();

  if (list.length === 0) {
    const isTabletsEmpty = currentCategory === 'tablets' && !searchQuery.trim();
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
        <i class="fa-solid ${isTabletsEmpty ? 'fa-tablet-screen-button' : 'fa-box-open'}" style="font-size: 3.5rem; color: #94a3b8; margin-bottom: 1rem;"></i>
        <h3>${isTabletsEmpty ? 'Tablets Collection Launching Soon' : 'No matching products found'}</h3>
        <p style="color: #64748b; margin-top: 0.5rem;">${isTabletsEmpty ? 'New iPad Pro &amp; flagship tablets are arriving soon. Browse all products meanwhile.' : 'Try adjusting your filters or search terms to see more gear.'}</p>
        <button class="btn btn-primary btn-sm" style="margin-top: 1.25rem;" onclick="resetFilters()">
          <i class="fa-solid fa-rotate-left"></i> ${isTabletsEmpty ? 'Show All Products' : 'Reset All Filters'}
        </button>
      </div>
    `;
  } else {
    grid.innerHTML = list.map(buildProductCardMarkup).join('');
  }

  renderShowcaseSections();
  updateHomeOffersStrip();
  if (typeof renderRecentlyViewedSection === 'function') renderRecentlyViewedSection();
  if (typeof renderRecommendedSection === 'function') renderRecommendedSection();
  if (typeof renderLiveReviewsShowcase === 'function') renderLiveReviewsShowcase();
  if (typeof syncCompareTrayUI === 'function') syncCompareTrayUI();
}

// Render active sidebar filter chips above the catalog grid
function renderActiveFilterChips() {
  const bar = document.getElementById('active-filters-bar');
  if (!bar) return;

  const chips = [];
  if (currentCategory !== 'all') {
    chips.push({ key: 'category', label: `Category: ${currentCategory}` });
  }
  selectedBrands.forEach(brand => {
    chips.push({ key: 'brand', value: brand, label: `Brand: ${brand}` });
  });
  if (priceRangeFilter !== 'all') {
    const priceLabels = {
      'under-50k': 'Under ₹50,000',
      '50k-100k': '₹50,000 – ₹1,00,000',
      'above-100k': 'Above ₹1,00,000'
    };
    chips.push({ key: 'price', label: priceLabels[priceRangeFilter] || priceRangeFilter });
  }
  if (minRatingFilter > 0) {
    chips.push({ key: 'rating', label: `${minRatingFilter}★ & Above` });
  }
  if (availabilityFilter !== 'all') {
    chips.push({ key: 'availability', label: availabilityFilter === 'low-stock' ? 'Limited Stock' : 'In Stock' });
  }
  if (minDiscountFilter > 0) {
    chips.push({ key: 'discount', label: minDiscountFilter === 1 ? 'On Sale' : `${minDiscountFilter}%+ OFF` });
  }
  if (specialTagFilter) {
    const tagLabels = { 'tag-popular': 'Best Sellers', 'tag-new': 'New Arrivals', 'tag-deal': 'Exclusive Deals' };
    chips.push({ key: 'tag', label: tagLabels[specialTagFilter] || specialTagFilter });
  }

  if (chips.length === 0) {
    bar.innerHTML = '';
    bar.classList.add('hidden');
    return;
  }

  bar.innerHTML = chips.map(ch => `
    <button type="button" class="active-filter-chip" data-chip-key="${ch.key}" ${ch.value ? `data-chip-val="${ch.value}"` : ''}>
      ${ch.label} <span aria-hidden="true">&times;</span>
    </button>
  `).join('');
  bar.classList.remove('hidden');
}

function getVariantAdjustedPrice(prod, color = null, storage = null) {
  if (!prod) return { price: 0, oldPrice: null };
  const storageAdd = (storage && prod.storagePrices && Number(prod.storagePrices[storage])) || 0;
  const colorAdd = (color && prod.colorPrices && Number(prod.colorPrices[color])) || 0;
  const totalAdd = storageAdd + colorAdd;
  const price = (Number(prod.price) || 0) + totalAdd;
  const oldPrice = (prod.oldPrice && prod.oldPrice > prod.price) ? (Number(prod.oldPrice) + totalAdd) : null;
  return { price, oldPrice };
}

function resolveCardVariantOverride(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  const selectedColor = cardSelectedColors[id] || (prod?.colors ? prod.colors[0] : null);
  const selectedStorage = (cardSelectedStorages[id] && prod && prod.storages && prod.storages.includes(cardSelectedStorages[id]))
    ? cardSelectedStorages[id]
    : (prod ? getDefaultAvailableStorage(prod) : null);
  if (!selectedColor && !selectedStorage && !prod) return null;
  const { price } = getVariantAdjustedPrice(prod, selectedColor, selectedStorage);
  const override = { price };
  if (selectedColor) override.color = selectedColor;
  if (selectedStorage) override.storage = selectedStorage;
  return override;
}

const recentlyAddedProductIds = new Set();
let compareIds = [];
let recentlyViewedIds = [];
const RECENTLY_VIEWED_KEY = 'nexus_recently_viewed';
const REVIEWS_STORAGE_KEY = 'nexus_product_reviews';

try {
  const rawRv = localStorage.getItem(RECENTLY_VIEWED_KEY);
  if (rawRv) {
    const parsedRv = JSON.parse(rawRv);
    if (Array.isArray(parsedRv)) recentlyViewedIds = parsedRv.filter(Boolean).slice(0, 8);
  }
} catch (e) { }

function trackRecentlyViewed(productId) {
  if (!productId || !PRODUCTS.some(p => p.id === productId)) return;
  recentlyViewedIds = [productId, ...recentlyViewedIds.filter(id => id !== productId)].slice(0, 8);
  try { localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(recentlyViewedIds)); } catch (e) { }
  if (typeof renderRecentlyViewedSection === 'function') renderRecentlyViewedSection();
}

function clearRecentlyViewedHistory() {
  recentlyViewedIds = [];
  try { localStorage.removeItem(RECENTLY_VIEWED_KEY); } catch (e) { }
  renderRecentlyViewedSection();
  showToast('Recently viewed history cleared.');
}

function renderRecentlyViewedSection() {
  const sec = document.getElementById('recently-viewed-section');
  const grid = document.getElementById('recently-viewed-grid');
  if (!sec || !grid) return;
  const items = recentlyViewedIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean).slice(0, 4);
  if (items.length === 0) {
    sec.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }
  sec.classList.remove('hidden');
  grid.innerHTML = items.map(buildProductCardMarkup).join('');
}

function getRecommendedProducts(excludeId = null, limit = 4) {
  const signalIds = [...recentlyViewedIds, ...Array.from(wishlist), ...cart.map(c => c.id)];
  const preferredCats = new Set(
    signalIds.map(id => PRODUCTS.find(p => p.id === id)?.category).filter(Boolean)
  );
  let candidates = PRODUCTS.filter(p => p.id !== excludeId && !recentlyViewedIds.slice(0, 2).includes(p.id));
  if (preferredCats.size > 0) {
    const matched = candidates.filter(p => preferredCats.has(p.category));
    const others = candidates.filter(p => !preferredCats.has(p.category));
    candidates = [...matched, ...others];
  } else {
    candidates.sort((a, b) => (b.rating * 10 + (b.tag === 'tag-popular' ? 3 : 0)) - (a.rating * 10 + (a.tag === 'tag-popular' ? 3 : 0)));
  }
  return candidates.slice(0, limit);
}

function renderRecommendedSection() {
  const grid = document.getElementById('recommended-products-grid');
  if (!grid) return;
  grid.innerHTML = getRecommendedProducts(null, 4).map(buildProductCardMarkup).join('');
}

function getFrequentlyBoughtTogether(prod) {
  if (!prod) return [];
  const bundle = [];
  const mapIds = {
    phones: ['aud_airpods_pro2', 'acc_anker_maggo', 'acc_belkin_3in1'],
    laptops: ['p8', 'acc_magic_trackpad', 'acc_anker_maggo'],
    gaming: ['acc_razer_bw_v4', 'aud_bose_qc_ultra', 'p8'],
    audio: ['acc_anker_maggo', 'acc_belkin_3in1', 'p7']
  };
  const preferred = mapIds[prod.category] || ['acc_anker_maggo', 'p8', 'aud_airpods_pro2'];
  preferred.forEach(id => {
    const match = PRODUCTS.find(p => p.id === id && p.id !== prod.id);
    if (match && bundle.length < 2) bundle.push(match);
  });
  if (bundle.length < 2) {
    PRODUCTS.filter(p => p.id !== prod.id && !bundle.includes(p)).slice(0, 2 - bundle.length).forEach(p => bundle.push(p));
  }
  return bundle;
}

function getStoredReviewsList() {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    }
  } catch (e) { }
  return [];
}

function saveStoredReview(entry) {
  const list = getStoredReviewsList();
  list.unshift({
    id: 'REV-' + Date.now(),
    productId: entry.productId,
    productName: entry.productName,
    reviewer: entry.reviewer || 'Customer',
    rating: Math.min(5, Math.max(1, Number(entry.rating) || 5)),
    comment: entry.comment,
    createdAt: new Date().toISOString()
  });
  try { localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(list.slice(0, 40))); } catch (e) { }
  renderLiveReviewsShowcase();
}

function renderLiveReviewsShowcase() {
  const wrap = document.getElementById('recent-live-reviews-wrap');
  const grid = document.getElementById('recent-live-reviews-grid');
  if (!wrap || !grid) return;
  const live = getStoredReviewsList().slice(0, 4);
  if (live.length === 0) {
    wrap.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }
  wrap.classList.remove('hidden');
  grid.innerHTML = live.map(r => {
    const initials = (r.reviewer || 'C').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'C';
    const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    return `
      <article class="review-card">
        <div class="review-stars">${stars} <span>${r.rating}.0 • Customer Submission</span></div>
        <p class="review-quote">"${String(r.comment || '').replace(/</g, '&lt;')}"</p>
        <div class="review-author">
          <div class="review-avatar">${initials}</div>
          <div>
            <strong>${String(r.reviewer || 'Customer').replace(/</g, '&lt;')}</strong>
            <span>On ${String(r.productName || 'NexusStore Product').replace(/</g, '&lt;')}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function syncCompareTrayUI() {
  const tray = document.getElementById('compare-tray');
  const itemsWrap = document.getElementById('compare-tray-items');
  const countEl = document.getElementById('compare-tray-count');
  if (!tray || !itemsWrap) return;

  const items = compareIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  if (items.length === 0) {
    tray.classList.add('hidden');
    itemsWrap.innerHTML = '';
    return;
  }
  tray.classList.remove('hidden');
  if (countEl) countEl.textContent = String(items.length);
  itemsWrap.innerHTML = items.map(p => `
    <div class="compare-mini-chip">
      <img src="${p.image}" alt="${p.name}">
      <span>${p.name}</span>
      <button type="button" data-compare-remove="${p.id}" aria-label="Remove ${p.name} from compare">&times;</button>
    </div>
  `).join('');
}

function toggleCompareProduct(productId) {
  if (!productId) return;
  if (compareIds.includes(productId)) {
    compareIds = compareIds.filter(id => id !== productId);
    showToast('Removed from product comparison.');
  } else {
    if (compareIds.length >= 3) {
      showToast('You can compare up to 3 products side-by-side.', false);
      return;
    }
    compareIds.push(productId);
    showToast(`Added to Compare (${compareIds.length}/3).`);
  }
  syncCompareTrayUI();
  renderProducts();
}

function openCompareModal() {
  const modal = document.getElementById('compare-modal');
  const body = document.getElementById('compare-modal-body');
  if (!modal || !body) return;
  const items = compareIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  if (items.length === 0) {
    showToast('Select products using the compare icon to compare specs.', false);
    return;
  }
  body.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Feature</th>
            ${items.map(p => `
              <th class="compare-col-head">
                <img src="${p.image}" alt="${p.name}">
                <strong>${p.name}</strong>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          <tr><th>Brand</th>${items.map(p => `<td>${getProductMeta(p).brand}</td>`).join('')}</tr>
          <tr><th>Category</th>${items.map(p => `<td>${p.categoryLabel}</td>`).join('')}</tr>
          <tr><th>Price</th>${items.map(p => `<td><strong>${formatINR(p.price)}</strong>${p.oldPrice && p.oldPrice > p.price ? ` <span style="text-decoration:line-through;color:#94a3b8;font-size:0.78rem;">${formatINR(p.oldPrice)}</span>` : ''}</td>`).join('')}</tr>
          <tr><th>Rating</th>${items.map(p => `<td>★ ${p.rating} (${p.reviews})</td>`).join('')}</tr>
          <tr><th>Stock Status</th>${items.map(p => { const m = getProductMeta(p); return `<td><span class="stock-pill ${m.stockType === 'out-of-stock' ? 'out' : (m.stockType === 'low-stock' ? 'low' : 'in')}"><span class="stock-dot"></span>${m.stockLabel}</span></td>`; }).join('')}</tr>
          <tr><th>Variants</th>${items.map(p => `<td>${(p.storages || ['Standard']).join(', ')}</td>`).join('')}</tr>
          <tr><th>Colors</th>${items.map(p => `<td>${(p.colors || ['Default']).join(', ')}</td>`).join('')}</tr>
          <tr><th>Warranty</th>${items.map(p => `<td>${getProductMeta(p).warranty}</td>`).join('')}</tr>
          <tr><th>Key Specs</th>${items.map(p => `<td><ul style="padding-left:1rem;margin:0;font-size:0.78rem;line-height:1.45;">${(p.specs || []).map(s => `<li>${s}</li>`).join('')}</ul></td>`).join('')}</tr>
          <tr><th>Action</th>${items.map(p => `<td><button type="button" class="btn btn-primary btn-sm btn-block" data-compare-add-cart="${p.id}"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button></td>`).join('')}</tr>
        </tbody>
      </table>
    </div>
  `;
  modal.classList.remove('hidden');
  setStorefrontScrollLock(true);
}

function closeCompareModal() {
  const modal = document.getElementById('compare-modal');
  if (modal) {
    modal.classList.add('hidden');
    setStorefrontScrollLock(false);
  }
}

function resolveProductVariantImage(product, color = null, storage = null) {
  if (!product) return 'assets/products/iphone-16-pro-max.jpg';
  if (color && storage && product.variantImages && product.variantImages[`${color}|${storage}`]) {
    return product.variantImages[`${color}|${storage}`];
  }
  if (storage && product.storageImages && product.storageImages[storage]) {
    return product.storageImages[storage];
  }
  if (color && product.colorImages && product.colorImages[color]) {
    return product.colorImages[color];
  }
  return product.image;
}

// Build reusable HTML for a catalog or showcase product card
function buildProductCardMarkup(product) {
  const isWishlisted = wishlist.has(product.id);
  const isCompared = compareIds.includes(product.id);
  const meta = getProductMeta(product);
  const activeColor = cardSelectedColors[product.id] || (product.colors ? product.colors[0] : null);
  const hasExplicitStorage = Boolean(cardSelectedStorages[product.id] && product.storages && product.storages.includes(cardSelectedStorages[product.id]));
  const activeStorage = hasExplicitStorage ? cardSelectedStorages[product.id] : getDefaultAvailableStorage(product);
  const inCartItem = cart.find(item => item.id === product.id && (!activeStorage || item.storage === activeStorage));
  const justAdded = recentlyAddedProductIds.has(product.id);
  const displayImage = resolveProductVariantImage(product, activeColor, activeStorage);

  const adjusted = getVariantAdjustedPrice(product, activeColor, activeStorage);
  const cardPrice = adjusted.price;
  const cardOldPrice = adjusted.oldPrice;
  const hasDiscount = Boolean(cardOldPrice && cardOldPrice > cardPrice);
  const cardDiscountPct = hasDiscount ? Math.round(((cardOldPrice - cardPrice) / cardOldPrice) * 100) : meta.discountPercent;

  const allOut = isProductOutOfStock(product);
  const activeStorageStock = activeStorage ? getStorageStockStatus(product, activeStorage) : meta.stockType;
  const isCardOut = allOut || (activeStorage ? isProductOutOfStock(product, activeStorage) : false);
  const cardStockType = isCardOut ? 'out-of-stock' : activeStorageStock;
  const cardStockLabel = isCardOut ? 'Out of Stock' : (cardStockType === 'low-stock' ? 'Limited Stock' : 'In Stock');
  return `
    <article class="product-card" data-id="${product.id}">
      <!-- Top Badges -->
      <div class="card-top-badges">
        <span class="product-tag ${product.tag}">${product.tagText}</span>
        <div class="card-top-right-btns">
          <button type="button" class="btn-compare-card ${isCompared ? 'active' : ''}"
                  data-action="compare"
                  data-id="${product.id}"
                  title="${isCompared ? 'Remove from Compare' : 'Compare Specs'}"
                  aria-label="Compare ${product.name}">
            <i class="fa-solid fa-code-compare"></i>
          </button>
          <button class="btn-wishlist-card ${isWishlisted ? 'active' : ''}" 
                  data-action="wishlist" 
                  data-id="${product.id}" 
                  title="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
      </div>

      <!-- Product Image / Hover Quick View Box -->
      <div class="product-img-box" data-action="quickview" data-id="${product.id}">
        <img src="${displayImage}" 
             alt="${product.name}${activeColor ? ` - ${activeColor}` : ''}" 
             class="product-img" 
             loading="lazy" 
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="product-fallback-icon" style="display: none; align-items: center; justify-content: center; height: 100%; width: 100%;">
          <i class="fa-solid ${product.icon} product-icon-large"></i>
        </div>
        <button type="button" class="card-hover-qv-btn" data-action="quickview" data-id="${product.id}" title="Quick View Details & Variants">
          <i class="fa-solid fa-eye"></i> Quick View
        </button>
      </div>

      <!-- Product Info Body -->
      <div class="product-info">
        <div class="product-meta-row">
          <span class="product-brand-badge">${meta.brand}</span>
          <span class="product-category-name">${product.categoryLabel}</span>
        </div>

        <h3 class="product-title" data-action="product-details" data-id="${product.id}">${product.name}</h3>

        <div class="product-rating-stock-row">
          <div class="product-rating">
            <span class="stars">★★★★★</span>
            <span>${product.rating} (${product.reviews})</span>
          </div>
          <span class="stock-pill ${cardStockType === 'out-of-stock' ? 'out' : (cardStockType === 'low-stock' ? 'low' : 'in')}">
            <span class="stock-dot"></span>${cardStockLabel}
          </span>
        </div>

        <div class="product-price-row">
          <span class="price-current">${formatINR(cardPrice)}</span>
          ${hasDiscount ? `<span class="price-old">${formatINR(cardOldPrice)}</span>` : ''}
          ${hasDiscount ? `<span class="price-discount-badge">${cardDiscountPct}% OFF</span>` : ''}
        </div>

        ${(product.colors && product.colors.length) || (product.storages && product.storages.length) ? `
          <div class="card-variants-box">
            ${product.colors && product.colors.length ? `
              <div class="card-colors-row">
                <span class="card-variant-label">Colors:</span>
                ${product.colors.map(colorName => `
                  <button type="button"
                          class="card-color-dot ${activeColor === colorName ? 'active' : ''}"
                          style="background: ${COLOR_HEX_MAP[colorName] || '#cbd5e1'};"
                          data-action="card-color"
                          data-id="${product.id}"
                          data-color="${colorName}"
                          title="${colorName}"
                          aria-label="Select color ${colorName} for ${product.name}"></button>
                `).join('')}
                ${activeColor ? `<span class="card-selected-color-name">${activeColor}</span>` : ''}
              </div>
            ` : ''}
            ${product.storages && product.storages.length ? `
              <div class="card-storages-row">
                <span class="card-variant-label">Storage:</span>
                ${product.storages.map(s => {
                  const sStatus = getStorageStockStatus(product, s);
                  const sOut = sStatus === 'out-of-stock';
                  const sLow = sStatus === 'low-stock';
                  return `<button type="button"
                                  class="card-storage-chip ${activeStorage === s ? 'active' : ''} ${sOut ? 'is-oos' : (sLow ? 'is-low' : '')}"
                                  data-action="card-storage"
                                  data-id="${product.id}"
                                  data-storage="${s}"
                                  aria-pressed="${activeStorage === s ? 'true' : 'false'}"
                                  title="${s}${sOut ? ' — Out of Stock' : (sLow ? ' — Limited Stock' : '')}">${s}</button>`;
                }).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div class="product-actions">
          <button class="btn btn-secondary btn-add-cart ${justAdded ? 'added-confirm' : ''}" data-action="add-cart" data-id="${product.id}" ${isCardOut ? 'disabled aria-disabled="true"' : ''}>
            <i class="fa-solid ${isCardOut ? 'fa-ban' : (justAdded ? 'fa-circle-check' : 'fa-cart-plus')}"></i> ${isCardOut ? 'Out of Stock' : (justAdded ? 'Added to Cart!' : (inCartItem ? `In Cart (${inCartItem.qty})` : 'Add to Cart'))}
          </button>
          <button class="btn-quick-view" data-action="quickview" data-id="${product.id}" title="Quick View & Customize Variants">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button class="btn btn-primary btn-buy-now" data-action="buy-now" data-id="${product.id}" ${isCardOut ? 'disabled aria-disabled="true"' : ''}>
            <i class="fa-solid ${isCardOut ? 'fa-ban' : 'fa-bolt'}"></i> ${isCardOut ? 'Unavailable' : 'Buy Now'}
          </button>
        </div>
      </div>
    </article>
  `;
}

// Populate curated showcase sections (Best Sellers, Trending, New Arrivals, Exclusive Deals)
function renderShowcaseSections() {
  const sectionConfigs = [
    {
      gridId: 'best-sellers-grid',
      items: PRODUCTS.filter(p => p.tag === 'tag-popular').slice(0, 4)
    },
    {
      gridId: 'trending-products-grid',
      items: ['p2_17pro', 'p2_17promax', 'p5', 'p3']
        .map(id => PRODUCTS.find(p => p.id === id))
        .filter(Boolean)
    },
    {
      gridId: 'new-arrivals-grid',
      items: PRODUCTS.filter(p => p.tag === 'tag-new').slice(0, 4)
    },
    {
      gridId: 'exclusive-deals-grid',
      items: PRODUCTS.filter(p => p.tag === 'tag-deal' && p.oldPrice && p.oldPrice > p.price)
        .sort((a, b) => ((b.oldPrice - b.price) / b.oldPrice) - ((a.oldPrice - a.price) / a.oldPrice))
        .slice(0, 4)
    }
  ];

  sectionConfigs.forEach(({ gridId, items }) => {
    const el = document.getElementById(gridId);
    if (el) {
      el.innerHTML = items.map(buildProductCardMarkup).join('');
    }
  });
}

function syncSidebarControls() {
  document.querySelectorAll('input[name="filter-category"]').forEach(r => {
    r.checked = r.value === currentCategory;
  });
  document.querySelectorAll('input[name="filter-brand"]').forEach(cb => {
    cb.checked = selectedBrands.has(cb.value);
  });
  document.querySelectorAll('input[name="filter-price"]').forEach(r => {
    r.checked = r.value === priceRangeFilter;
  });
  document.querySelectorAll('input[name="filter-rating"]').forEach(r => {
    r.checked = parseFloat(r.value) === minRatingFilter;
  });
  document.querySelectorAll('input[name="filter-availability"]').forEach(r => {
    r.checked = r.value === availabilityFilter;
  });
  document.querySelectorAll('input[name="filter-discount"]').forEach(r => {
    r.checked = parseFloat(r.value) === minDiscountFilter;
  });
}

let activeSubnavKey = 'home';
let notificationsMarkedRead = false;

function syncSubnavActiveState(explicitKey = null) {
  if (explicitKey) {
    activeSubnavKey = explicitKey;
  } else if (currentPageState?.route === 'offers') {
    activeSubnavKey = 'offers';
  } else if (currentPageState?.route === 'home') {
    activeSubnavKey = currentCategory && currentCategory !== 'all' ? currentCategory : (activeSubnavKey === 'shop-all' ? 'shop-all' : 'home');
  } else {
    activeSubnavKey = currentPageState?.route || '';
  }

  document.querySelectorAll('#store-subnav .subnav-link').forEach(link => {
    const routeAttr = link.getAttribute('data-subnav-route');
    const catAttr = link.getAttribute('data-subnav-cat');
    const offersAttr = link.getAttribute('data-subnav-offers');
    let isActive = false;
    if (routeAttr && routeAttr === activeSubnavKey) isActive = true;
    else if (catAttr && ((catAttr === 'all' && activeSubnavKey === 'shop-all') || catAttr === activeSubnavKey)) isActive = true;
    else if (offersAttr && activeSubnavKey === 'offers') isActive = true;
    link.classList.toggle('active', isActive);
  });

  document.querySelectorAll('[data-drawer-cat]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-drawer-cat') === currentCategory && currentPageState?.route === 'home');
  });
}

const readNotificationKeys = new Set();

function getStoreNotifications() {
  const items = [];
  const orders = typeof getCurrentUserOrders === 'function' ? getCurrentUserOrders() : [];
  orders.slice(0, 3).forEach(ord => {
    items.push({
      key: `ord-${ord.orderId}`,
      type: 'order',
      icon: 'fa-solid fa-box-open',
      title: `Order #${ord.orderId} • ${ord.status || 'Confirmed'}`,
      desc: `${(ord.items || []).length || 1} item(s) • Total ${formatINR(ord.totalAmount || 0)}`,
      time: formatOrderTimestamp(ord.date || ord.createdAt),
      action: 'track',
      orderId: ord.orderId
    });
  });

  const activeCoupons = typeof getActiveCouponsList === 'function' ? getActiveCouponsList() : [];
  activeCoupons.slice(0, 2).forEach(coupon => {
    items.push({
      key: `cpn-${coupon.code}`,
      type: 'offer',
      icon: 'fa-solid fa-tags',
      title: `Promo Code ${coupon.code} • ${coupon.discountPct}% OFF`,
      desc: coupon.label ? coupon.label : 'Apply at checkout to save instantly.',
      time: 'Active Offer',
      action: 'offers'
    });
  });

  if (items.length === 0) {
    items.push({
      key: 'info-welcome',
      type: 'info',
      icon: 'fa-solid fa-bolt',
      title: 'Welcome to NexusStore',
      desc: 'Explore 70+ curated products across flagship tech and lifestyle.',
      time: 'Just now',
      action: 'home'
    });
  }
  return items;
}

function renderNotificationsDropdown() {
  const badgeEl = document.getElementById('notify-count');
  const drawerBadgeEl = document.getElementById('drawer-notify-count');
  const listEl = document.getElementById('notify-dropdown-list');
  const notifications = getStoreNotifications();
  const unreadCount = notificationsMarkedRead
    ? 0
    : notifications.filter(n => !readNotificationKeys.has(n.key)).length;

  if (badgeEl) {
    badgeEl.textContent = String(unreadCount);
    badgeEl.style.display = unreadCount > 0 ? 'inline-flex' : 'none';
  }
  if (drawerBadgeEl) {
    drawerBadgeEl.textContent = String(unreadCount);
    drawerBadgeEl.style.display = unreadCount > 0 ? 'inline-flex' : 'none';
  }
  if (!listEl) return;

  listEl.innerHTML = notifications.map(n => {
    const isRead = notificationsMarkedRead || readNotificationKeys.has(n.key);
    return `
      <button type="button" class="notify-item ${isRead ? '' : 'unread'}"
        data-notify-key="${n.key}" data-notify-action="${n.action}" data-notify-order="${n.orderId || ''}">
        <div class="notify-item-icon ${n.type}"><i class="${n.icon}"></i></div>
        <div class="notify-item-content">
          <strong>${n.title}</strong>
          <p>${n.desc}</p>
          <span class="notify-item-time">${n.time}</span>
        </div>
        <i class="fa-solid fa-chevron-right notify-item-arrow" aria-hidden="true"></i>
      </button>
    `;
  }).join('');
}

function syncCategoryActiveStates(cat) {
  document.querySelectorAll('.cat-pill, .category-card').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === cat);
  });
  syncSidebarControls();
  syncSubnavActiveState(cat && cat !== 'all' ? cat : (activeSubnavKey === 'shop-all' ? 'shop-all' : 'home'));
}

let FREE_SHIPPING_THRESHOLD = 0;
const STANDARD_SHIPPING_FEE = 0;
const SHIPPING_GST_RATE = 18;

// Actual Indian GST tax slab rules per product HSN category
function getProductGstRate(product) {
  if (!product) return 18;
  // Gaming consoles (HSN 9504) & monitors > 32" (HSN 8528) attract 28% GST in India;
  // Food & grocery essentials attract 5% GST, Fashion apparel attracts 12% GST,
  // and Electronics, Beauty, Home, Appliances, and Sports attract 18% GST.
  if (product.category === 'gaming') return 28;
  if (product.category === 'food') return 5;
  if (product.category === 'fashion') return 12;
  return 18;
}

function getEstimatedDeliveryWindow(referenceDate = new Date()) {
  const minDate = new Date(referenceDate);
  minDate.setDate(minDate.getDate() + 2);
  const maxDate = new Date(referenceDate);
  maxDate.setDate(maxDate.getDate() + 3);
  const fmt = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  return `${fmt(minDate)} – ${fmt(maxDate)}`;
}

// Authoritative shared calculation engine used by both Cart Drawer UI and Order Checkout/Backend
function calculateOrderTotals(cartItems, couponCode) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return {
      subtotal: 0,
      discount: 0,
      shipping: 0,
      shippingFree: false,
      amountToFreeShipping: FREE_SHIPPING_THRESHOLD,
      freeShippingProgress: 0,
      gst: 0,
      gstRatesUsed: [],
      gstByRate: {},
      total: 0,
      markdownSavings: 0,
      totalSavings: 0
    };
  }

  let subtotal = 0;
  let markdownSavings = 0;
  const lineEntries = cartItems.map(item => {
    const prod = PRODUCTS.find(p => p.id === item.id) || PRODUCTS[0];
    const unitPrice = item.unitPrice || prod.price;
    const qty = Math.max(1, Number(item.qty) || 1);
    const lineSubtotal = unitPrice * qty;
    subtotal += lineSubtotal;

    if (prod.oldPrice && prod.oldPrice > prod.price) {
      markdownSavings += (prod.oldPrice - prod.price) * qty;
    }

    return {
      item,
      prod,
      unitPrice,
      qty,
      lineSubtotal,
      gstRate: getProductGstRate(prod)
    };
  });

  const activeCouponObj = resolveActiveCoupon(couponCode);
  const meetsMin = activeCouponObj && subtotal >= (Number(activeCouponObj.minOrder) || 0);
  const discount = meetsMin ? Math.round(subtotal * ((Number(activeCouponObj.discountPct) || 0) / 100)) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);

  const shippingFree = STANDARD_SHIPPING_FEE <= 0 || FREE_SHIPPING_THRESHOLD <= 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD;
  const shipping = shippingFree ? 0 : STANDARD_SHIPPING_FEE;
  const amountToFreeShipping = shippingFree ? 0 : Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const freeShippingProgress = (FREE_SHIPPING_THRESHOLD <= 0 || shippingFree)
    ? 100
    : Math.min(100, Math.round((afterDiscount / FREE_SHIPPING_THRESHOLD) * 100));

  // Compute Indian GST per item after proportional trade/coupon discount (CGST/SGST valuation)
  const gstByRate = {};
  let rawGst = 0;
  lineEntries.forEach(entry => {
    const share = subtotal > 0 ? entry.lineSubtotal / subtotal : 0;
    const lineDiscount = discount * share;
    const lineTaxable = Math.max(0, entry.lineSubtotal - lineDiscount);
    const lineGst = lineTaxable * (entry.gstRate / 100);
    rawGst += lineGst;
    gstByRate[entry.gstRate] = (gstByRate[entry.gstRate] || 0) + lineGst;
  });

  if (shipping > 0) {
    const shippingGst = shipping * (SHIPPING_GST_RATE / 100);
    rawGst += shippingGst;
    gstByRate[SHIPPING_GST_RATE] = (gstByRate[SHIPPING_GST_RATE] || 0) + shippingGst;
  }

  const roundedGstByRate = {};
  Object.keys(gstByRate).forEach(rate => {
    roundedGstByRate[rate] = Math.round(gstByRate[rate]);
  });

  const gst = Math.round(rawGst);
  const gstRatesUsed = Object.keys(gstByRate).map(Number).sort((a, b) => a - b);
  const total = afterDiscount + shipping + gst;
  const totalSavings = markdownSavings + discount + (shippingFree ? STANDARD_SHIPPING_FEE : 0);

  return {
    subtotal,
    discount,
    shipping,
    shippingFree,
    amountToFreeShipping,
    freeShippingProgress,
    gst,
    gstRatesUsed,
    gstByRate: roundedGstByRate,
    total,
    markdownSavings,
    totalSavings
  };
}

let prevCartTotalQty = null;
let prevWishlistTotalCount = null;

function triggerNavUpdateIndicator(target) {
  const badgeId = target === 'cart' ? 'cart-count' : 'wishlist-count';
  const dotId = target === 'cart' ? 'cart-update-dot' : 'wishlist-update-dot';
  const badgeEl = document.getElementById(badgeId);
  const dotEl = document.getElementById(dotId);
  if (badgeEl?.classList) {
    badgeEl.classList.remove('badge-pop');
    if (typeof badgeEl.offsetWidth !== 'undefined') void badgeEl.offsetWidth;
    badgeEl.classList.add('badge-pop');
  }
  if (dotEl?.classList) {
    dotEl.classList.remove('hidden');
  }
}

function clearNavUpdateIndicator(target) {
  const dotId = target === 'cart' ? 'cart-update-dot' : 'wishlist-update-dot';
  document.getElementById(dotId)?.classList?.add('hidden');
}

// Render Cart Drawer & Calculate Subtotal / Discounts / Shipping / GST
function renderCart() {
  const drawerBody = document.getElementById('cart-drawer-body');
  const cartCountBadges = [
    document.getElementById('cart-count'),
    document.getElementById('drawer-item-count')
  ];
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryDiscount = document.getElementById('summary-discount');
  const discountLine = document.getElementById('discount-line');
  const summaryShipping = document.getElementById('summary-shipping');
  const summaryTaxLabel = document.getElementById('summary-tax-label');
  const summaryTax = document.getElementById('summary-tax');
  const summaryTotal = document.getElementById('summary-total');
  const couponAppliedTag = document.getElementById('coupon-applied-tag');
  const checkoutDisplay = document.getElementById('checkout-amount-display');
  const shippingProgressText = document.getElementById('shipping-progress-text');
  const shippingProgressFill = document.getElementById('shipping-progress-fill');
  const deliveryBar = document.getElementById('cart-delivery-bar');
  const deliveryDateEl = document.getElementById('cart-delivery-date');
  const savingsBanner = document.getElementById('cart-savings-banner');
  const savingsText = document.getElementById('cart-savings-text');

  // Total quantity count
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountBadges.forEach(badge => {
    if (badge) badge.textContent = badge.id === 'drawer-item-count' ? `${totalQty} item${totalQty === 1 ? '' : 's'}` : totalQty;
  });
  if (prevCartTotalQty !== null && totalQty !== prevCartTotalQty) {
    triggerNavUpdateIndicator('cart');
  }
  prevCartTotalQty = totalQty;

  const totals = calculateOrderTotals(cart, appliedCoupon);

  // Free shipping progress indicator
  if (shippingProgressText && shippingProgressFill) {
    if (STANDARD_SHIPPING_FEE <= 0 || FREE_SHIPPING_THRESHOLD <= 0) {
      shippingProgressFill.style.width = '100%';
      shippingProgressText.classList.add('unlocked');
      shippingProgressFill.classList.add('unlocked');
      shippingProgressText.innerHTML = `<i class="fa-solid fa-circle-check"></i> FREE Express Shipping on All Orders!`;
    } else {
      shippingProgressFill.style.width = `${totals.freeShippingProgress}%`;
      if (cart.length === 0) {
        shippingProgressText.classList.remove('unlocked');
        shippingProgressFill.classList.remove('unlocked');
        shippingProgressText.innerHTML = `<i class="fa-solid fa-truck-fast"></i> Add ${formatINR(FREE_SHIPPING_THRESHOLD)} for FREE Express Shipping`;
      } else if (totals.shippingFree) {
        shippingProgressText.classList.add('unlocked');
        shippingProgressFill.classList.add('unlocked');
        shippingProgressText.innerHTML = `<i class="fa-solid fa-circle-check"></i> Unlocked FREE Express Shipping (Orders ₹${FREE_SHIPPING_THRESHOLD}+)!`;
      } else {
        shippingProgressText.classList.remove('unlocked');
        shippingProgressFill.classList.remove('unlocked');
        shippingProgressText.innerHTML = `<i class="fa-solid fa-truck-fast"></i> Add <strong>${formatINR(totals.amountToFreeShipping)}</strong> more for FREE Express Shipping`;
      }
    }
  }

  if (!drawerBody) return;

  if (cart.length === 0) {
    pendingRemoveKey = null;
    drawerBody.innerHTML = `
      <div class="empty-cart-state">
        <i class="fa-solid fa-cart-arrow-down"></i>
        <h4>Your Shopping Bag is Empty</h4>
        <p>Explore our trending tech catalog and iPhone variants to power your setup.</p>
        <button class="btn btn-primary btn-sm" onclick="closeCart(); document.getElementById('product-section').scrollIntoView({behavior:'smooth'})">
          <i class="fa-solid fa-bolt"></i> Start Shopping
        </button>
      </div>
    `;

    if (summarySubtotal) summarySubtotal.textContent = '₹0';
    if (discountLine) discountLine.style.display = 'none';
    if (summaryShipping) summaryShipping.textContent = '₹0';
    if (summaryTaxLabel) summaryTaxLabel.textContent = 'Estimated GST:';
    if (summaryTax) summaryTax.textContent = '₹0';
    if (summaryTotal) summaryTotal.textContent = '₹0';
    if (checkoutDisplay) checkoutDisplay.textContent = '₹0';
    if (deliveryBar) deliveryBar.classList.add('hidden');
    if (savingsBanner) savingsBanner.classList.add('hidden');
    return;
  }

  drawerBody.innerHTML = cart.map(item => {
    const prod = PRODUCTS.find(p => p.id === item.id) || PRODUCTS[0];
    const itemPrice = item.unitPrice || prod.price;
    const itemTotal = itemPrice * item.qty;
    const itemKey = item.cartKey || item.id;
    const gstRate = getProductGstRate(prod);
    const variantTag = [item.storage, item.color].filter(Boolean).join(' • ');
    const itemImg = resolveProductVariantImage(prod, item.color, item.storage);
    const isConfirming = pendingRemoveKey === itemKey;

    return `
      <div class="cart-item" data-key="${itemKey}">
        <div class="cart-item-img">
          <img src="${itemImg}" alt="${prod.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <i class="fa-solid ${prod.icon}" style="display: none;"></i>
        </div>
        <div class="cart-item-details">
          <h4>${prod.name}</h4>
          ${variantTag ? `<div style="font-size: 0.76rem; color: #64748b; margin-bottom: 0.25rem;"><i class="fa-solid fa-tag" style="font-size: 0.68rem; color: #4f46e5;"></i> ${variantTag}</div>` : ''}
          <div class="cart-item-price-row">
            <span class="cart-item-price">${formatINR(itemPrice)}</span>
            ${item.qty > 1 ? `<span class="cart-item-line-total">(${formatINR(itemTotal)})</span>` : ''}
            <span class="cart-item-tax-tag">${gstRate}% GST</span>
          </div>
          <div class="cart-qty-controls">
            <button type="button" class="btn-qty" data-action="qty-decrease" data-key="${itemKey}" aria-label="Decrease quantity of ${prod.name}">-</button>
            <span class="qty-num">${item.qty}</span>
            <button type="button" class="btn-qty" data-action="qty-increase" data-key="${itemKey}" aria-label="Increase quantity of ${prod.name}">+</button>
          </div>
          ${isConfirming ? `
            <div class="cart-item-confirm">
              <span>Remove item?</span>
              <div class="cart-confirm-btns">
                <button type="button" class="btn-confirm-remove" data-action="confirm-remove" data-key="${itemKey}">Yes, Remove</button>
                <button type="button" class="btn-cancel-remove" data-action="cancel-remove" data-key="${itemKey}">Keep</button>
              </div>
            </div>
          ` : ''}
        </div>
        <button type="button" class="btn-remove-item" data-action="request-remove" data-key="${itemKey}" title="Remove item" aria-label="Remove ${prod.name}">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `;
  }).join('');

  // Coupon display
  const activeCouponObj = resolveActiveCoupon(appliedCoupon);
  if (totals.discount > 0 && activeCouponObj) {
    if (discountLine) discountLine.style.display = 'flex';
    if (summaryDiscount) summaryDiscount.textContent = `-${formatINR(totals.discount)}`;
    if (couponAppliedTag) {
      const tagSpan = couponAppliedTag.querySelector('span');
      if (tagSpan) {
        tagSpan.innerHTML = `<i class="fa-solid fa-check"></i> Code <strong>${activeCouponObj.code}</strong> (-${activeCouponObj.discountPct}% Applied)`;
      }
      couponAppliedTag.classList.remove('hidden');
    }
  } else {
    if (discountLine) discountLine.style.display = 'none';
    if (couponAppliedTag) couponAppliedTag.classList.add('hidden');
  }

  const cartOffersBox = document.getElementById('cart-offers-box');
  if (cartOffersBox) {
    const activeOffers = getActiveCouponsList();
    if (activeOffers.length > 0 || cart.length > 0) {
      cartOffersBox.innerHTML = buildAvailableOffersMarkup(totals.subtotal);
      cartOffersBox.classList.remove('hidden');
    } else {
      cartOffersBox.classList.add('hidden');
    }
  }

  // Delivery ETA & Total Savings Summary
  if (deliveryBar && deliveryDateEl) {
    deliveryDateEl.textContent = getEstimatedDeliveryWindow();
    deliveryBar.classList.remove('hidden');
  }

  if (savingsBanner && savingsText) {
    if (totals.totalSavings > 0) {
      savingsText.textContent = `You save ${formatINR(totals.totalSavings)} on this order!`;
      savingsBanner.classList.remove('hidden');
    } else {
      savingsBanner.classList.add('hidden');
    }
  }

  const gstSlabText = totals.gstRatesUsed.length > 0
    ? `Estimated GST (${totals.gstRatesUsed.map(r => r + '%').join(' & ')}):`
    : 'Estimated GST:';

  if (summarySubtotal) summarySubtotal.textContent = formatINR(totals.subtotal);
  if (summaryShipping) summaryShipping.textContent = totals.shippingFree ? 'FREE' : formatINR(totals.shipping);
  if (summaryTaxLabel) summaryTaxLabel.textContent = gstSlabText;
  if (summaryTax) summaryTax.textContent = formatINR(totals.gst);
  if (summaryTotal) summaryTotal.textContent = formatINR(totals.total);
  if (checkoutDisplay) checkoutDisplay.textContent = formatINR(totals.total);
}

// Update Wishlist Badge
function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-count');
  const drawerBadge = document.getElementById('drawer-wishlist-count');
  if (badge) badge.textContent = wishlist.size;
  if (drawerBadge) {
    drawerBadge.textContent = String(wishlist.size);
    drawerBadge.style.display = wishlist.size > 0 ? 'inline-flex' : 'none';
  }
  if (prevWishlistTotalCount !== null && wishlist.size !== prevWishlistTotalCount) {
    triggerNavUpdateIndicator('wishlist');
  }
  prevWishlistTotalCount = wishlist.size;
}

// Reset filters
window.resetFilters = function () {
  currentCategory = 'all';
  specialTagFilter = null;
  searchQuery = '';
  currentSort = 'featured';
  selectedBrands.clear();
  priceRangeFilter = 'all';
  minRatingFilter = 0;
  availabilityFilter = 'all';
  minDiscountFilter = 0;

  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const searchClear = document.getElementById('search-clear-btn');
  if (searchClear) searchClear.classList.add('hidden');

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = 'featured';

  syncCategoryActiveStates('all');

  renderProducts();
};

// ==========================================
// 4. MODALS & DRAWER INTERACTIONS
// ==========================================

function setStorefrontScrollLock(locked) {
  if (typeof document === 'undefined') return;
  document.documentElement?.classList?.toggle('modal-scroll-locked', Boolean(locked));
  document.body?.classList?.toggle('modal-scroll-locked', Boolean(locked));
  if (document.body && document.body.style) {
    document.body.style.overflow = locked ? 'hidden' : '';
  }
}

// Cart Drawer open/close
function openCart() {
  clearNavUpdateIndicator('cart');
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (drawer && overlay) {
    drawer.scrollTop = 0;
    drawer.classList.add('open');
    overlay.classList.remove('hidden');
    setStorefrontScrollLock(true);
  }
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (drawer && overlay) {
    drawer.classList.remove('open');
    overlay.classList.add('hidden');
    setStorefrontScrollLock(false);
  }
}
window.closeCart = closeCart;

// Toast helper
function showToast(message, isSuccess = true) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const toastIcon = document.getElementById('toast-icon');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  if (toastIcon) {
    toastIcon.className = isSuccess ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation';
    toastIcon.style.color = isSuccess ? '#10b981' : '#f59e0b';
  }

  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

// SweetAlert2 wrapper with graceful offline/headless fallback
function fireSwal(options, fallbackMsg = '') {
  if (typeof window !== 'undefined' && window.Swal && typeof window.Swal.fire === 'function') {
    return window.Swal.fire({
      confirmButtonColor: '#4f46e5',
      ...options
    });
  }
  showToast(fallbackMsg || options?.title || options?.text || 'Done!', options?.icon !== 'error' && options?.icon !== 'warning');
  return Promise.resolve({ isConfirmed: true });
}

function openFirstTimeOnboardingModal(options = {}) {
  const modal = document.getElementById('onboarding-modal');
  if (!modal) return;

  const isGuestOrderPrompt = !currentUser.loggedIn || options.reason === 'buy-now' || options.reason === 'checkout';
  const titleEl = document.getElementById('ob-modal-title');
  const introEl = document.getElementById('ob-intro-text');
  const submitLabelEl = document.getElementById('ob-submit-label');
  const emailLabelEl = document.getElementById('ob-email-label');
  const emailInput = document.getElementById('ob-email');
  const nameInput = document.getElementById('ob-name');

  if (nameInput) {
    // Lock registered account name during setup so browser address autofill never overwrites the logged-in user's own name
    nameInput.readOnly = Boolean(currentUser && currentUser.loggedIn && currentUser.name);
    nameInput.required = true;
  }
  if (emailInput) {
    emailInput.readOnly = Boolean(currentUser && currentUser.loggedIn);
    emailInput.required = true;
  }
  if (emailLabelEl) {
    emailLabelEl.textContent = (currentUser && currentUser.loggedIn) ? 'Registered Email' : 'Email Address *';
  }
  if (titleEl) {
    titleEl.innerHTML = isGuestOrderPrompt && pendingPostOnboardingCheckout
      ? '<i class="fa-solid fa-clipboard-check"></i> Complete Details to Order'
      : '<i class="fa-solid fa-user-check"></i> Complete Your NexusStore Profile';
  }
  if (introEl) {
    introEl.innerHTML = isGuestOrderPrompt && pendingPostOnboardingCheckout
        ? `Welcome${currentUser.name ? ` <strong>${currentUser.name}</strong>` : ''}! Complete all store &amp; delivery details${options.productName ? ` to continue ordering <strong>${options.productName}</strong>` : ' before placing your order'}.`
        : 'Welcome! Complete all store sections once so your account contact, delivery address, store category preferences, promo code, and Razorpay checkout details stay ready.';
  }
  if (submitLabelEl) {
    submitLabelEl.textContent = pendingPostOnboardingCheckout
      ? 'Save Details & Continue to Order'
      : 'Save Details & Enter Store';
  }

  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v || '';
  };
  setVal('ob-name', currentUser.name);
  setVal('ob-email', currentUser.email);
  setVal('ob-phone', currentUser.phone);
  setVal('ob-address', currentUser.address);
  setVal('ob-city', currentUser.city);
  setVal('ob-state', currentUser.state);
  setVal('ob-pin', currentUser.pin);
  setVal('ob-pay-pref', currentUser.preferredPayment || 'Razorpay');
  setVal('ob-delivery-pref', currentUser.deliveryPreference || 'Standard Free Delivery');
  setVal('ob-promo-code', appliedCoupon || '');

  const prefs = Array.isArray(currentUser.preferredCategories) ? currentUser.preferredCategories : ['phones'];
  document.querySelectorAll('input[name="ob-cat"]').forEach(cb => {
    cb.checked = prefs.includes(cb.value);
  });

  modal.classList.remove('hidden');
  setStorefrontScrollLock(true);
}

function closeFirstTimeOnboardingModal() {
  const modal = document.getElementById('onboarding-modal');
  if (modal) {
    modal.classList.add('hidden');
    setStorefrontScrollLock(false);
  }
}

let pendingRazorpayCheckout = null;
let activeRzpTab = 'upi';
let paymentGatewayStatus = { configured: false, mode: 'unconfigured', keyId: null };
let merchantUpiConfig = { upiId: '', payeeName: 'NexusStore' };

function readMerchantUpiConfig() {
  try {
    const raw = localStorage.getItem('nexus_store_settings');
    if (raw) {
      const s = JSON.parse(raw);
      merchantUpiConfig = {
        upiId: String(s.merchantUpiId || '').trim(),
        payeeName: String(s.merchantUpiName || s.storeName || 'NexusStore').trim() || 'NexusStore'
      };
    }
  } catch (e) { }
  return merchantUpiConfig;
}

function getCheckoutGatewayBannerState() {
  const upiCfg = readMerchantUpiConfig();
  if (paymentGatewayStatus.configured) {
    return {
      cls: 'live',
      html: `<i class="fa-solid fa-shield-check"></i> <span><strong>Live Razorpay Verification Active (${paymentGatewayStatus.mode === 'live' ? 'Live' : 'Test'} Mode)</strong> — Server HMAC-SHA256 verification enabled for UPI, Cards, NetBanking &amp; Wallets.</span>`
    };
  }
  if (upiCfg.upiId) {
    return {
      cls: 'upi',
      html: `<i class="fa-solid fa-qrcode"></i> <span><strong>Direct Merchant UPI QR Active (${upiCfg.upiId})</strong> — Scan QR or pay directly via GPay, PhonePe, Paytm, or BHIM and submit your 12-digit UTR.</span>`
    };
  }
  return {
    cls: 'demo',
    html: `<i class="fa-solid fa-circle-info"></i> <span><strong>Online Gateway Setup Pending</strong> — Admin can save a <strong>Merchant UPI ID</strong> in Website Settings for instant QR/UPI payments, or add <code>RAZORPAY_KEY_ID</code> &amp; <code>RAZORPAY_KEY_SECRET</code> in Vercel. Cash on Delivery (COD) is active.</span>`
  };
}

async function syncPaymentGatewayStatus() {
  readMerchantUpiConfig();
  const res = await cloudApiCall('/api/payments', { method: 'GET' });
  if (res && res.data && res.data.ok) {
    paymentGatewayStatus = {
      configured: Boolean(res.data.configured),
      mode: res.data.mode || (res.data.configured ? 'test' : 'unconfigured'),
      keyId: res.data.keyId || null
    };
  }
  const statusEl = document.getElementById('checkout-gateway-status');
  if (statusEl) {
    const banner = getCheckoutGatewayBannerState();
    statusEl.className = `checkout-gateway-banner ${banner.cls}`;
    statusEl.innerHTML = banner.html;
  }
  return paymentGatewayStatus;
}

function selectRazorpayTab(tabName) {
  const allowed = ['upi', 'card', 'netbanking', 'wallet'];
  activeRzpTab = allowed.includes(tabName) ? tabName : 'upi';
  document.querySelectorAll('.rzp-tab').forEach(t => t.classList.toggle('active', t.getAttribute('data-rzp-tab') === activeRzpTab));
  document.querySelectorAll('.rzp-tab-pane').forEach(pane => {
    pane.classList.toggle('hidden', pane.getAttribute('data-rzp-pane') !== activeRzpTab);
  });
  const submitBtn = document.getElementById('rzp-submit-pay-btn');
  const upiCfg = readMerchantUpiConfig();
  const hasDirectUpi = Boolean(upiCfg.upiId);
  if (submitBtn) {
    const showBtn = activeRzpTab === 'upi' && hasDirectUpi;
    submitBtn.classList.toggle('hidden', !showBtn);
  }
}

function openRazorpaySimulatorModal(orderPayload, totals) {
  const modal = document.getElementById('razorpay-modal');
  if (!modal) return false;

  const upiCfg = readMerchantUpiConfig();
  const explicitTab = String(orderPayload?.payMethod || '').includes(':')
    ? String(orderPayload.payMethod).split(':')[1]
    : activeRzpTab;
  selectRazorpayTab(explicitTab);

  pendingRazorpayCheckout = { orderPayload, totals };
  const amtText = formatINR(totals.total);
  const amtEl = document.getElementById('rzp-amount-display');
  const btnAmtEl = document.getElementById('rzp-pay-btn-amt');
  const metaEl = document.getElementById('rzp-customer-meta');
  if (amtEl) amtEl.textContent = amtText;
  if (btnAmtEl) btnAmtEl.textContent = amtText;
  if (metaEl) {
    metaEl.innerHTML = `<div>${orderPayload.name}</div><div>${orderPayload.phone}</div>`;
  }

  const directBox = document.getElementById('rzp-direct-upi-box');
  const setupBox = document.getElementById('rzp-setup-needed-box');
  const titleEl = document.getElementById('rzp-merchant-title');
  const tagEl = document.getElementById('rzp-trusted-tag');
  const footEl = document.getElementById('rzp-secure-foot');

  if (upiCfg.upiId) {
    if (directBox) directBox.classList.remove('hidden');
    if (setupBox) setupBox.classList.add('hidden');
    const amountNum = Number(totals.total || 0).toFixed(2);
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiCfg.upiId)}&pn=${encodeURIComponent(upiCfg.payeeName || 'NexusStore')}&am=${amountNum}&cu=INR&tn=${encodeURIComponent('NexusStore Order')}`;
    const qrImg = document.getElementById('rzp-upi-qr-img');
    const deepLink = document.getElementById('rzp-upi-deeplink');
    const vpaEl = document.getElementById('rzp-merchant-vpa-display');
    const payeeEl = document.getElementById('rzp-merchant-payee-display');
    const utrInput = document.getElementById('rzp-utr-input');
    if (qrImg) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
    }
    if (deepLink) deepLink.setAttribute('href', upiUri);
    if (vpaEl) vpaEl.textContent = upiCfg.upiId;
    if (payeeEl) payeeEl.textContent = upiCfg.payeeName || 'NexusStore';
    if (utrInput) utrInput.value = '';
    if (titleEl) titleEl.textContent = `${upiCfg.payeeName || 'NexusStore'} Direct UPI`;
    if (tagEl) tagEl.innerHTML = `<i class="fa-solid fa-qrcode"></i> Verified Merchant UPI Transfer (${upiCfg.upiId})`;
    if (footEl) footEl.innerHTML = `<i class="fa-solid fa-lock"></i> Direct NPCI UPI Transfer • Your UTR is verified in Store Orders`;
  } else {
    if (directBox) directBox.classList.add('hidden');
    if (setupBox) setupBox.classList.remove('hidden');
    if (titleEl) titleEl.textContent = 'NexusStore Secure Pay';
    if (tagEl) tagEl.innerHTML = `<i class="fa-solid fa-circle-info"></i> Online Merchant Setup Pending`;
    if (footEl) footEl.innerHTML = `<i class="fa-solid fa-shield-halved"></i> Add Merchant UPI ID in Admin Settings or use COD`;
  }

  modal.classList.remove('hidden');
  setStorefrontScrollLock(true);
  return true;
}

function closeRazorpaySimulatorModal() {
  const modal = document.getElementById('razorpay-modal');
  if (modal) {
    modal.classList.add('hidden');
    setStorefrontScrollLock(false);
  }
  pendingRazorpayCheckout = null;
}

function initiateRazorpayCheckout(orderPayload) {
  const oosItems = getCartOutOfStockItems();
  if (oosItems.length > 0) {
    showOutOfStockAlert(oosItems.map(i => i.name).join(', '), 'cannot be paid for or ordered. Please remove it from your cart');
    return;
  }

  if (!requireLoggedInAccountForOrder(cart[0]?.name || '')) {
    fireSwal({
      icon: 'warning',
      title: 'Create Account or Sign In Required',
      text: 'Without creating and logging into an account, you cannot buy any item on NexusStore.'
    }, 'Create an account or sign in before ordering.');
    return;
  }

  const fieldCheck = validateOrderShippingPayload(orderPayload);
  if (!fieldCheck.ok) {
    fireSwal({
      icon: 'warning',
      title: 'Incomplete Order Details',
      text: fieldCheck.message
    }, fieldCheck.message);
    return;
  }

  const totals = calculateOrderTotals(cart, appliedCoupon);
  const preferredMethod = String(orderPayload?.payMethod || '').includes(':')
    ? String(orderPayload.payMethod).split(':')[1]
    : 'upi';
  const methodLabelMap = { upi: 'UPI', card: 'Card', netbanking: 'NetBanking', wallet: 'Wallets / EMI' };
  const methodLabel = methodLabelMap[preferredMethod] || 'Online';

  const finishRazorpaySuccess = ({ paymentId, orderId, signature, verified = false, methodName = methodLabel }) => {
    const order = completeOrderSubmission({
      ...orderPayload,
      transactionId: paymentId,
      payMethod: `Razorpay (${methodName})`,
      paymentVerified: verified,
      paymentStatus: verified ? 'Verified' : 'Pending Verification',
      razorpayOrderId: orderId || null,
      razorpayPaymentId: paymentId || null,
      razorpaySignature: signature || null
    });
    if (order) {
      fireSwal({
        icon: 'success',
        title: verified ? 'Payment Verified & Confirmed!' : 'Order Recorded',
        html: `${verified ? 'Verified ' : ''}Razorpay Payment ID: <strong>${paymentId}</strong><br>Order <strong>#${order.orderId}</strong> confirmed for <strong>${formatINR(order.total)}</strong>.`,
        confirmButtonText: 'View Receipt'
      }, `Payment Successful! Order #${order.orderId} (${paymentId})`);
    }
    return order;
  };

  if (paymentGatewayStatus.configured && typeof window !== 'undefined' && typeof window.Razorpay === 'function') {
    cloudApiCall('/api/payments', {
      method: 'POST',
      body: JSON.stringify({
        action: 'createOrder',
        amountRupees: totals.total,
        receipt: `nxs_${Date.now()}`,
        customerEmail: currentUser.email || '',
        preferredMethod
      })
    }).then((orderRes) => {
      if (!orderRes || !orderRes.ok || !orderRes.data || !orderRes.data.ok) {
        const errMsg = (orderRes && orderRes.data && (orderRes.data.message || orderRes.data.error)) || 'Could not initialize live Razorpay checkout.';
        fireSwal({ icon: 'error', title: 'Payment Initialization Failed', text: errMsg }, errMsg);
        return;
      }
      const cfg = orderRes.data;
      const rzp = new window.Razorpay({
        key: cfg.keyId,
        amount: cfg.amountPaise,
        currency: cfg.currency || 'INR',
        order_id: cfg.razorpayOrderId,
        name: 'NexusStore',
        description: `Order Payment (${methodLabel})`,
        prefill: {
          name: orderPayload.name,
          email: currentUser.email || 'customer@nexusstore.in',
          contact: String(orderPayload.phone || '').replace(/\D/g, '').slice(-10)
        },
        config: {
          display: {
            sequence: [`block.${preferredMethod}`],
            preferences: { show_default_blocks: true }
          }
        },
        theme: { color: '#4f46e5' },
        handler: async (response) => {
          const verifyRes = await cloudApiCall('/api/payments', {
            method: 'POST',
            body: JSON.stringify({
              action: 'verifyPayment',
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          });
          if (!verifyRes || !verifyRes.ok || !verifyRes.data || !verifyRes.data.verified) {
            const vErr = (verifyRes && verifyRes.data && (verifyRes.data.error || verifyRes.data.message)) || 'Payment signature verification failed.';
            fireSwal({ icon: 'error', title: 'Verification Failed', text: vErr }, vErr);
            return;
          }
          finishRazorpaySuccess({
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            signature: response.razorpay_signature,
            verified: true,
            methodName: methodLabel
          });
        },
        modal: {
          ondismiss: () => {
            fireSwal({
              icon: 'warning',
              title: 'Payment Cancelled',
              text: 'Your Razorpay payment was cancelled. Your cart items are still saved.'
            }, 'Razorpay payment cancelled.');
          }
        }
      });
      rzp.open();
    });
    return;
  }

  const rzpKey = (typeof window !== 'undefined' && (window.NEXUS_RAZORPAY_KEY_ID || localStorage.getItem('nexus_razorpay_key'))) || '';
  if (rzpKey && rzpKey.startsWith('rzp_') && typeof window !== 'undefined' && typeof window.Razorpay === 'function') {
    const rzp = new window.Razorpay({
      key: rzpKey,
      amount: totals.total * 100,
      currency: 'INR',
      name: 'NexusStore',
      description: 'Tech Catalog Order Payment',
      prefill: {
        name: orderPayload.name,
        email: currentUser.email || 'customer@nexusstore.in',
        contact: orderPayload.phone
      },
      theme: { color: '#4f46e5' },
      handler: (response) => {
        finishRazorpaySuccess({
          paymentId: response.razorpay_payment_id || ('pay_Rzp' + Math.floor(100000 + Math.random() * 900000)),
          verified: false,
          methodName: methodLabel
        });
      },
      modal: {
        ondismiss: () => {
          fireSwal({
            icon: 'warning',
            title: 'Payment Cancelled',
            text: 'Your Razorpay payment was cancelled. Your cart items are still saved.'
          }, 'Razorpay payment cancelled.');
        }
      }
    });
    rzp.open();
    return;
  }

  // Interactive Razorpay Gateway Modal (when Vercel Razorpay API keys are not configured)
  openRazorpaySimulatorModal(orderPayload, totals);
}

// Storage -> Color Availability Matrix Helpers (Storage decides whether chosen color is in stock)
function getAvailableColorsForStorage(prod, storage) {
  if (!prod || !Array.isArray(prod.colors) || prod.colors.length === 0) return [];
  if (!storage || !Array.isArray(prod.storages) || prod.storages.length <= 1) return [...prod.colors];
  if (prod.storageColors && Array.isArray(prod.storageColors[storage])) {
    return [...prod.storageColors[storage]];
  }
  const idx = prod.storages.indexOf(storage);
  if (idx <= 0 || idx < prod.storages.length - 1) return [...prod.colors];
  if (prod.colors.length === 2) return [prod.colors[0]];
  if (prod.colors.length >= 3) return prod.colors.slice(0, prod.colors.length - 1);
  return [...prod.colors];
}

function getStoragesForColor(prod, color) {
  if (!prod || !Array.isArray(prod.storages)) return [];
  return prod.storages.filter(s => getAvailableColorsForStorage(prod, s).includes(color));
}

function checkQuickViewVariantSelection(prod, storage, color) {
  if (!prod) return { ok: false, reason: 'missing-product', message: 'Product unavailable.' };
  if (isProductOutOfStock(prod)) {
    return {
      ok: false,
      reason: 'product-out-of-stock',
      validStorages: [],
      message: `${prod.name} is currently Out of Stock and cannot be ordered.`
    };
  }
  const hasStorages = Array.isArray(prod.storages) && prod.storages.length > 0;
  if (hasStorages && !storage) {
    return { ok: false, reason: 'missing-storage', validStorages: [], message: 'Please select a storage capacity first.' };
  }
  if (storage && getStorageStockStatus(prod, storage) === 'out-of-stock') {
    return {
      ok: false,
      reason: 'storage-out-of-stock',
      stockType: 'out-of-stock',
      validStorages: prod.storages.filter(s => getStorageStockStatus(prod, s) !== 'out-of-stock'),
      message: `${prod.name} (${storage}) is currently Out of Stock. Please choose another storage option.`
    };
  }
  if (hasStorages && color) {
    const allowed = getAvailableColorsForStorage(prod, storage);
    if (!allowed.includes(color)) {
      const validStorages = getStoragesForColor(prod, color);
      return {
        ok: false,
        reason: 'color-unavailable',
        stockType: 'out-of-stock',
        validStorages,
        message: `${color} is not available in ${storage}. Available in: ${validStorages.join(', ')}.`
      };
    }
  }
  const activeStockType = storage ? getStorageStockStatus(prod, storage) : getProductMeta(prod).stockType;
  const stockPhrase = activeStockType === 'low-stock' ? 'Limited Stock (Order soon)' : 'Available & In Stock';
  return {
    ok: true,
    reason: 'available',
    stockType: activeStockType,
    validStorages: hasStorages ? getStoragesForColor(prod, color) : [],
    message: `${color || 'Selected edition'}${storage ? ` in ${storage}` : ''} is ${stockPhrase}.`
  };
}

// Quick View Modal with Interactive Storage & Color Selectors
function openQuickView(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  quickViewProduct = prod;
  trackRecentlyViewed(prod.id);
  const meta = getProductMeta(prod);

  const modal = document.getElementById('quick-view-modal');
  const title = document.getElementById('qv-title');
  const name = document.getElementById('qv-name');
  const brandEl = document.getElementById('qv-brand');
  const warrantyEl = document.getElementById('qv-warranty');
  const compareBtn = document.getElementById('qv-compare-btn');
  const category = document.getElementById('qv-category');
  const price = document.getElementById('qv-price');
  const oldPrice = document.getElementById('qv-old-price');
  const discount = document.getElementById('qv-discount');
  const desc = document.getElementById('qv-desc');
  const features = document.getElementById('qv-features');
  const imgBox = document.getElementById('qv-img-box');
  const ratingCount = document.getElementById('qv-rating-count');

  if (title) title.textContent = prod.name;
  if (name) name.textContent = prod.name;
  if (brandEl) brandEl.textContent = meta.brand;
  if (warrantyEl) warrantyEl.innerHTML = `<i class="fa-solid fa-shield-halved"></i> <span>${meta.warranty}</span>`;
  if (category) category.textContent = prod.categoryLabel;
  if (ratingCount) ratingCount.textContent = `(${prod.reviews} ratings)`;
  if (desc) desc.textContent = prod.description;
  if (compareBtn) {
    const isCmp = compareIds.includes(prod.id);
    compareBtn.classList.toggle('active', isCmp);
    compareBtn.innerHTML = `<i class="fa-solid fa-code-compare"></i> ${isCmp ? 'Comparing' : 'Compare'}`;
  }

  // --- Dynamic Variant Options (Storage starts unselected unless explicitly picked on the card; storage decides color availability) ---
  let selectedStorage = (cardSelectedStorages[prod.id] && prod.storages && prod.storages.includes(cardSelectedStorages[prod.id]))
    ? cardSelectedStorages[prod.id]
    : null;
  let selectedColor = (cardSelectedColors[prod.id] && prod.colors && prod.colors.includes(cardSelectedColors[prod.id]))
    ? cardSelectedColors[prod.id]
    : (prod.colors ? prod.colors[0] : null);

  if (imgBox) {
    const initialImg = resolveProductVariantImage(prod, selectedColor, selectedStorage);
    const initialSwatch = (selectedColor && COLOR_HEX_MAP[selectedColor]) || '#cbd5e1';
    imgBox.innerHTML = `
      <img src="${initialImg}" alt="${prod.name}${selectedColor ? ` - ${selectedColor}` : ''}" class="qv-img" id="qv-active-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
      <i class="fa-solid ${prod.icon} qv-icon" style="display: none;"></i>
      ${selectedColor ? `<span class="qv-color-badge" id="qv-color-badge"><span class="color-swatch-dot" style="background: ${initialSwatch};"></span>${selectedColor}</span>` : ''}
    `;
  }

  if (features) {
    features.innerHTML = prod.specs.map(spec => `
      <div class="qv-feat-item">
        <i class="fa-solid fa-circle-check"></i>
        <span>${spec}</span>
      </div>
    `).join('');
  }

  function updateQuickViewVisuals() {
    const activeImg = document.getElementById('qv-active-img');
    const colorBadge = document.getElementById('qv-color-badge');
    const targetSrc = resolveProductVariantImage(prod, selectedColor, selectedStorage);

    if (activeImg && targetSrc) {
      activeImg.style.display = 'block';
      if (activeImg.nextElementSibling) activeImg.nextElementSibling.style.display = 'none';
      if (activeImg.getAttribute('src') !== targetSrc) {
        activeImg.setAttribute('src', targetSrc);
        activeImg.setAttribute('alt', `${prod.name}${selectedColor ? ` - ${selectedColor}` : ''}${selectedStorage ? ` (${selectedStorage})` : ''}`);
      }
    }
    if (colorBadge && selectedColor) {
      const hex = COLOR_HEX_MAP[selectedColor] || '#cbd5e1';
      const badgeLabel = selectedStorage && prod.storageImages?.[selectedStorage] ? `${selectedColor} • ${selectedStorage}` : selectedColor;
      colorBadge.innerHTML = `<span class="color-swatch-dot" style="background: ${hex};"></span>${badgeLabel}`;
    }
  }

  function syncQuickViewAvailability() {
    const storageStatusEl = document.getElementById('qv-storage-status');
    const availBanner = document.getElementById('qv-variant-availability');
    const addBtn = document.getElementById('qv-add-cart-btn');
    const buyBtn = document.getElementById('qv-buy-now-btn');
    const vgStorageEl = document.getElementById('vg-storage');
    const colorWrap = document.getElementById('qv-color-pills');
    const status = checkQuickViewVariantSelection(prod, selectedStorage, selectedColor);

    if (vgStorageEl && selectedStorage) {
      vgStorageEl.classList.remove('needs-selection');
    } else if (vgStorageEl) {
      vgStorageEl.classList.remove('needs-selection');
    }

    if (storageStatusEl) {
      if (prod.storages && prod.storages.length > 0) {
        storageStatusEl.style.display = 'inline-block';
        storageStatusEl.textContent = selectedStorage ? `Selected: ${selectedStorage}` : 'Select storage';
        storageStatusEl.className = `variant-status-pill ${selectedStorage ? 'ok' : 'prompt'}`;
      } else {
        storageStatusEl.style.display = 'none';
      }
    }

    if (colorWrap && prod.colors) {
      const allowedColors = selectedStorage ? getAvailableColorsForStorage(prod, selectedStorage) : prod.colors;
      colorWrap.querySelectorAll('.v-pill').forEach(pill => {
        const c = pill.getAttribute('data-color');
        const isAvail = allowedColors.includes(c);
        pill.classList.toggle('is-unavailable', Boolean(selectedStorage && !isAvail));
        const existingTag = pill.querySelector('.v-pill-unavail-tag');
        if (selectedStorage && !isAvail) {
          if (!existingTag && typeof document.createElement === 'function') {
            const tag = document.createElement('span');
            tag.className = 'v-pill-unavail-tag';
            tag.textContent = '(N/A)';
            pill.appendChild(tag);
          }
        } else if (existingTag && existingTag.remove) {
          existingTag.remove();
        }
      });
    }

    if (availBanner) {
      const hasVariants = (prod.storages && prod.storages.length > 0) || (prod.colors && prod.colors.length > 0);
      if (!hasVariants) {
        availBanner.style.display = 'none';
      } else {
        availBanner.style.display = 'flex';
        if (status.reason === 'missing-storage') {
          availBanner.className = 'qv-variant-availability prompt';
          availBanner.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>Select a storage option above to check whether <strong>${selectedColor || 'this model'}</strong> is available.</span>`;
        } else if (status.ok && status.stockType === 'low-stock') {
          availBanner.className = 'qv-variant-availability low-stock';
          availBanner.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>${status.message}</span>`;
        } else if (status.ok) {
          availBanner.className = 'qv-variant-availability in-stock';
          availBanner.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${status.message}</span>`;
        } else {
          availBanner.className = 'qv-variant-availability out-of-stock';
          availBanner.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> <span>${status.message}</span>`;
        }
      }
    }

    if (addBtn) {
      addBtn.classList.toggle('is-disabled-action', !status.ok);
      addBtn.disabled = status.reason === 'product-out-of-stock' || status.reason === 'storage-out-of-stock';
    }
    if (buyBtn) {
      buyBtn.classList.toggle('is-disabled-action', !status.ok);
      buyBtn.disabled = status.reason === 'product-out-of-stock' || status.reason === 'storage-out-of-stock';
    }
  }

  function updateQuickViewPrice() {
    const { price: currentPrice, oldPrice: variantOldPrice } = getVariantAdjustedPrice(prod, selectedColor, selectedStorage);
    const hasDiscount = Boolean(variantOldPrice && variantOldPrice > currentPrice);

    if (price) price.textContent = formatINR(currentPrice);
    if (oldPrice) {
      oldPrice.textContent = hasDiscount ? formatINR(variantOldPrice) : '';
      oldPrice.style.display = hasDiscount ? 'inline' : 'none';
    }
    if (discount) {
      const pct = hasDiscount ? Math.round(((variantOldPrice - currentPrice) / variantOldPrice) * 100) : 0;
      discount.textContent = hasDiscount ? `${pct}% OFF` : 'Official MRP';
    }

    quickViewProduct._currentVariantPrice = currentPrice;
    quickViewProduct._selectedStorage = selectedStorage;
    quickViewProduct._selectedColor = selectedColor;
    updateQuickViewVisuals();
    syncQuickViewAvailability();
  }

  // Handle storage pills (start unselected so user explicitly chooses storage)
  const storagePillsWrap = document.getElementById('qv-storage-pills');
  const vgStorage = document.getElementById('vg-storage');
  if (storagePillsWrap && vgStorage) {
    if (prod.storages && prod.storages.length > 0) {
      vgStorage.style.display = 'flex';
      storagePillsWrap.innerHTML = prod.storages.map(s => {
        const sStatus = getStorageStockStatus(prod, s);
        const sOut = sStatus === 'out-of-stock';
        const sLow = sStatus === 'low-stock';
        return `<button type="button" class="v-pill ${selectedStorage === s ? 'active' : ''} ${sOut ? 'is-unavailable' : (sLow ? 'is-low' : '')}" data-storage="${s}">${s}${sOut ? ' <span class="v-pill-unavail-tag">(Out)</span>' : ''}</button>`;
      }).join('');

      storagePillsWrap.querySelectorAll('.v-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          storagePillsWrap.querySelectorAll('.v-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          selectedStorage = pill.getAttribute('data-storage');
          cardSelectedStorages[prod.id] = selectedStorage;
          updateQuickViewPrice();
          renderProducts();
        });
      });
    } else {
      vgStorage.style.display = 'none';
    }
  }

  // Handle color pills
  const colorPillsWrap = document.getElementById('qv-color-pills');
  const vgColor = document.getElementById('vg-color');
  if (colorPillsWrap && vgColor) {
    if (prod.colors && prod.colors.length > 0) {
      vgColor.style.display = 'flex';
      colorPillsWrap.innerHTML = prod.colors.map(c => {
        const hex = COLOR_HEX_MAP[c] || '#cbd5e1';
        return `<button type="button" class="v-pill ${c === selectedColor ? 'active' : ''}" data-color="${c}"><span class="color-swatch-dot" style="background: ${hex};"></span>${c}</button>`;
      }).join('');

      colorPillsWrap.querySelectorAll('.v-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          colorPillsWrap.querySelectorAll('.v-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          selectedColor = pill.getAttribute('data-color');
          cardSelectedColors[prod.id] = selectedColor;
          updateQuickViewPrice();
          renderProducts();
        });
      });
    } else {
      vgColor.style.display = 'none';
    }
  }

  const variantsWrap = document.getElementById('qv-variants-wrap');
  if (variantsWrap) {
    variantsWrap.style.display = (prod.storages || prod.colors) ? 'flex' : 'none';
  }

  updateQuickViewPrice();

  if (modal) {
    modal.classList.remove('hidden');
    setStorefrontScrollLock(true);
  }
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (modal) {
    modal.classList.add('hidden');
    setStorefrontScrollLock(false);
  }
  quickViewProduct = null;
}

// Checkout -> Requires signed-in account, then Dedicated Checkout Page
function openCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty! Add items to checkout.', false);
    return;
  }
  const oosItems = getCartOutOfStockItems();
  if (oosItems.length > 0) {
    showOutOfStockAlert(oosItems.map(i => i.name).join(', '), 'cannot be ordered. Please remove it from your cart');
    return;
  }
  syncCurrentUserAccountStatusFromCloud();
  closeCart();
  if (!requireLoggedInAccountForOrder(cart[0]?.name || '')) {
    showToast('Please create an account or sign in before buying any item.', false);
    return;
  }
  if (!currentUser.onboardingCompleted) {
    pendingPostOnboardingCheckout = true;
    pendingBuyNowProductName = cart[0]?.name || '';
    openFirstTimeOnboardingModal({ reason: 'checkout', productName: pendingBuyNowProductName });
    showToast('Please complete all your shipping & store preference details before ordering.', false);
    return;
  }
  navigateToPage('checkout');
}

  function closeCheckout() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
      modal.classList.add('hidden');
      setStorefrontScrollLock(false);
    }
  }

  // Order Tracking Timeline Steps (6-Stage Lifecycle)
  const ORDER_TIMELINE_STEPS = [
    { key: 'placed', label: 'Order Placed', icon: 'fa-receipt' },
    { key: 'confirmed', label: 'Confirmed', icon: 'fa-clipboard-check' },
    { key: 'processing', label: 'Processing', icon: 'fa-gears' },
    { key: 'shipped', label: 'Shipped', icon: 'fa-box' },
    { key: 'out-for-delivery', label: 'Out for Delivery', icon: 'fa-truck-fast' },
    { key: 'delivered', label: 'Delivered', icon: 'fa-circle-check' }
  ];

  function resolveOrderTrackingStep(statusText) {
    const s = String(statusText || '').toLowerCase();
    if (s.includes('cancel') || s.includes('return')) return -1;
    if (s.includes('delivered')) return 5;
    if (s.includes('out for delivery')) return 4;
    if (s.includes('shipped')) return 3;
    if (s.includes('processing')) return 2;
    if (s.includes('confirmed')) return 1;
    return 0;
  }

  function deriveOrderTime(raw) {
    if (raw && raw.orderTime) return String(raw.orderTime).trim();
    if (raw && raw.createdAt) {
      const dt = new Date(raw.createdAt);
      if (!Number.isNaN(dt.getTime())) {
        return dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      }
    }
    return '';
  }

  function formatOrderTimestamp(ord) {
    if (!ord) return '';
    const t = deriveOrderTime(ord);
    return t ? `${ord.date} • ${t}` : (ord.date || '');
  }

  function normalizeOrderRecord(raw) {
    const items = Array.isArray(raw.items) ? raw.items : [];
    const rawSubtotal = typeof raw.subtotal === 'number'
      ? raw.subtotal
      : items.reduce((acc, it) => acc + ((Number(it.price) || 0) * (Number(it.qty) || 1)), 0);
    const discount = typeof raw.discount === 'number' ? raw.discount : 0;
    const shipping = typeof raw.shipping === 'number' ? raw.shipping : 0;
    const gst = typeof raw.gst === 'number'
      ? raw.gst
      : Math.max(0, (Number(raw.total) || 0) - Math.max(0, rawSubtotal - discount) - shipping);

    const rawStatus = String(raw.status || '').trim();
    const isReturned = /return/i.test(rawStatus);
    const isCancelled = !isReturned && (raw.trackingStep === -1 || /cancel/i.test(rawStatus));
    const placedBy = raw.placedBy === 'admin' || /placed\s*by\s*admin/i.test(rawStatus) ? 'admin' : 'user';
    let cancelledBy = null;
    if (isCancelled) {
      if (raw.cancelledBy === 'admin' || /by\s*admin/i.test(rawStatus)) cancelledBy = 'admin';
      else cancelledBy = 'user';
    }
    let normalizedStatus = rawStatus || (placedBy === 'admin' ? 'Order Placed by Admin' : 'Order Placed by User');
    if (isCancelled) {
      normalizedStatus = cancelledBy === 'admin' ? 'Cancelled by Admin' : 'Cancelled by User';
    }
    const updatedBy = raw.updatedBy || (cancelledBy || (/updated\s*by\s*admin/i.test(rawStatus) ? 'admin' : placedBy));

    return {
      ...raw,
      status: normalizedStatus,
      placedBy,
      updatedBy,
      cancelledBy,
      orderTime: deriveOrderTime(raw),
      name: raw.name || 'Bhuvi Rathore',
      phone: raw.phone || '+91 7999510832',
      address: raw.address || 'City Center, Gwalior, Madhya Pradesh - 474001',
      payMethod: raw.payMethod || 'UPI / QR',
      subtotal: rawSubtotal,
      discount,
      shipping,
      gst,
      total: typeof raw.total === 'number' ? raw.total : Math.max(0, rawSubtotal - discount) + shipping + gst,
      estimatedDelivery: raw.estimatedDelivery || (/delivered/i.test(normalizedStatus) ? 'Delivered on Schedule' : '2–3 Business Days'),
      trackingStep: (isCancelled || isReturned)
        ? -1
        : (typeof raw.trackingStep === 'number' ? raw.trackingStep : resolveOrderTrackingStep(normalizedStatus))
    };
  }

  // My Orders Modal
  function getOrders() {
    try {
      const saved = localStorage.getItem('nexus_orders');
      if (saved) return JSON.parse(saved).map(normalizeOrderRecord);
    } catch (e) { }

    return [
      normalizeOrderRecord({
        orderId: 'ORD-84920',
        date: 'May 12, 2026',
        orderTime: '10:30:00 AM',
        estimatedDelivery: 'Delivered on May 15, 2026',
        name: 'Bhuvi Rathore',
        customerEmail: STORE_ADMIN_EMAIL,
        phone: '+91 7999510832',
        payMethod: 'UPI / QR',
        items: [
          { id: 'p2_16promax', name: 'iPhone 16 Pro Max (256GB • Desert Titanium)', qty: 1, price: 144900, gstRate: 18 }
        ],
        subtotal: 144900,
        discount: 0,
        shipping: 0,
        gst: 26082,
        total: 170982,
        status: 'Delivered',
        address: 'City Center, Gwalior, Madhya Pradesh - 474001'
      })
    ];
  }

  function saveOrders(orders) {
    try {
      localStorage.setItem('nexus_orders', JSON.stringify(orders));
    } catch (e) { }
  }

  // Strictly return ONLY orders booked by the currently signed-in account (never expose other users' orders)
  function getCurrentUserOrders() {
    if (!currentUser || !currentUser.loggedIn || !currentUser.email) {
      return [];
    }
    const activeEmail = String(currentUser.email).trim().toLowerCase();
    return getOrders().filter(o => String(o.customerEmail || '').trim().toLowerCase() === activeEmail);
  }

  function isCloudApiAvailable() {
    return (
      typeof fetch === 'function' &&
      typeof window !== 'undefined' &&
      window.location &&
      /^https?:$/i.test(window.location.protocol)
    );
  }

  async function cloudApiCall(path, options = {}) {
    if (!isCloudApiAvailable()) return null;
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
    try {
      const res = await fetch(path, {
        ...options,
        signal: ctrl ? ctrl.signal : options.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        }
      });
      const data = await res.json().catch(() => null);
      return { status: res.status, ok: res.ok, data };
    } catch (err) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function mergeAccountCacheEntry(acct) {
    if (!acct || !acct.email) return;
    const cleanEmail = String(acct.email).trim().toLowerCase();
    const list = getRegisteredAccounts();
    const idx = list.findIndex(a => String(a.email || '').trim().toLowerCase() === cleanEmail);
    const merged = idx >= 0 ? { ...list[idx], ...acct } : { ...acct };
    if (idx >= 0) list[idx] = merged;
    else list.push(merged);
    saveRegisteredAccounts(list);
  }

  function applyWebsiteSettingsToStorefront() {
    try {
      const raw = localStorage.getItem('nexus_store_settings');
      if (raw) {
        const s = JSON.parse(raw);
        if (s && typeof s.freeShippingThreshold === 'number' && s.freeShippingThreshold >= 0) {
          FREE_SHIPPING_THRESHOLD = s.freeShippingThreshold;
        }
        merchantUpiConfig = {
          upiId: String(s?.merchantUpiId || '').trim(),
          payeeName: String(s?.merchantUpiName || s?.storeName || 'NexusStore').trim() || 'NexusStore'
        };
        const statusEl = document.getElementById('checkout-gateway-status');
        if (statusEl) {
          const banner = getCheckoutGatewayBannerState();
          statusEl.className = `checkout-gateway-banner ${banner.cls}`;
          statusEl.innerHTML = banner.html;
        }
        const bar = document.querySelector('.top-bar-left');
        if (bar && s) {
          const spans = bar.querySelectorAll('span');
          if (spans[0] && s.announcementText) spans[0].textContent = s.announcementText;
          if (spans[2] && s.deliveryWindow) spans[2].innerHTML = `<i class="fa-solid fa-truck-fast"></i> ${s.deliveryWindow}`;
        }
      }
      const rawRev = localStorage.getItem('nexus_admin_reviews');
      const revGrid = document.querySelector('.reviews-grid');
      if (rawRev && revGrid) {
        const reviews = JSON.parse(rawRev).filter(r => r && r.visible !== false);
        if (reviews.length > 0) {
          revGrid.innerHTML = reviews.map(r => {
            const initials = String(r.author || 'U').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'U';
            return `
              <article class="review-card">
                <div class="review-stars">★★★★★ <span>${Number(r.rating || 5).toFixed(1)}</span></div>
                <p class="review-quote">"${r.quote}"</p>
                <div class="review-author">
                  <div class="review-avatar">${initials}</div>
                  <div>
                    <strong>${r.author}</strong>
                    <span>Verified Buyer • ${r.city || 'India'}</span>
                  </div>
                </div>
              </article>
            `;
          }).join('');
        }
      }
    } catch (e) { }
  }

  async function syncStoreConfigFromCloud() {
    const res = await cloudApiCall('/api/store-config', { method: 'GET' });
    if (!res || !res.data || !res.data.configured || !res.data.ok) return false;
    let changed = false;
    if (res.data.catalog) {
      try {
        localStorage.setItem('nexus_admin_products', JSON.stringify(res.data.catalog));
        changed = true;
      } catch (e) { }
    }
    if (Array.isArray(res.data.coupons)) {
      try {
        localStorage.setItem('nexus_coupons', JSON.stringify(res.data.coupons));
        changed = true;
      } catch (e) { }
    }
    if (Array.isArray(res.data.categories)) {
      try {
        localStorage.setItem('nexus_admin_categories', JSON.stringify(res.data.categories));
        changed = true;
      } catch (e) { }
    }
    if (Array.isArray(res.data.reviews)) {
      try {
        localStorage.setItem('nexus_admin_reviews', JSON.stringify(res.data.reviews));
        changed = true;
      } catch (e) { }
    }
    if (res.data.settings && typeof res.data.settings === 'object') {
      try {
        localStorage.setItem('nexus_store_settings', JSON.stringify(res.data.settings));
        changed = true;
      } catch (e) { }
    }
    if (changed) {
      applyAdminProductState();
      applyWebsiteSettingsToStorefront();
      renderProducts();
      renderCart();
      if (['checkout', 'offers', 'profile'].includes(currentPageState.route)) {
        handleHashRoute();
      }
    }
    return true;
  }

  async function syncCurrentUserAccountStatusFromCloud() {
    if (!currentUser || !currentUser.loggedIn || !currentUser.email) return true;
    const email = String(currentUser.email).trim().toLowerCase();
    if (isAccountSuspendedLocal(email)) {
      handleSuspendedAccountLock(email);
      return false;
    }
    const res = await cloudApiCall(`/api/accounts?statusEmail=${encodeURIComponent(email)}`, { method: 'GET' });
    if (res && res.data && res.data.configured && res.data.ok && res.data.blocked === true) {
      handleSuspendedAccountLock(email);
      return false;
    }
    return true;
  }

  async function syncCurrentUserOrdersFromCloud() {
    if (!currentUser || !currentUser.loggedIn || !currentUser.email) return false;
    const email = String(currentUser.email).trim().toLowerCase();
    const res = await cloudApiCall(`/api/orders?email=${encodeURIComponent(email)}`, { method: 'GET' });
    if (!res || !res.data || !res.data.configured || !res.data.ok || !Array.isArray(res.data.orders)) {
      return false;
    }
    const cloudOrders = res.data.orders.map(normalizeOrderRecord);
    const otherOrders = getOrders().filter(o => String(o.customerEmail || '').trim().toLowerCase() !== email);
    const mergedMap = new Map();
    for (const co of cloudOrders) mergedMap.set(co.orderId, co);
    saveOrders([...Array.from(mergedMap.values()), ...otherOrders]);
    if (currentPageState.route === 'profile' || currentPageState.route === 'track-order') {
      handleHashRoute();
    }
    return true;
  }

  function pushOrderToCloud(orderObj) {
    if (!orderObj) return Promise.resolve({ ok: false, configured: false });
    return cloudApiCall('/api/orders', {
      method: 'POST',
      body: JSON.stringify(orderObj)
    });
  }

  function pushAccountProfileToCloud(acctObj) {
    if (!acctObj || !acctObj.email) return Promise.resolve(false);
    return cloudApiCall('/api/accounts', {
      method: 'POST',
      body: JSON.stringify({
        action: 'updateProfile',
        email: acctObj.email,
        name: acctObj.name,
        phone: acctObj.phone,
        address: acctObj.address,
        city: acctObj.city,
        state: acctObj.state,
        pin: acctObj.pin,
        preferredCategories: acctObj.preferredCategories,
        preferredPayment: acctObj.preferredPayment,
        deliveryPreference: acctObj.deliveryPreference,
        onboardingCompleted: Boolean(acctObj.onboardingCompleted)
      })
    });
  }

  function findProductImageForOrderItem(it) {
    let prod = it.id ? PRODUCTS.find(p => p.id === it.id) : null;
    if (!prod && it.name) {
      const lowerName = it.name.toLowerCase();
      prod = PRODUCTS.find(p => lowerName.startsWith(p.name.toLowerCase()));
    }
    if (!prod) return 'assets/products/iphone-16-pro-max.jpg';

    let resolvedColor = it.color || null;
    if (!resolvedColor && it.name && prod.colors) {
      resolvedColor = prod.colors.find(c => it.name.includes(c)) || null;
    }
    return resolveProductVariantImage(prod, resolvedColor, it.storage);
  }

  function buildOrderInvoiceHtml(order) {
    const rowsHtml = order.items.map(it => {
      const lineTotal = (Number(it.price) || 0) * (Number(it.qty) || 1);
      return `<tr>
      <td style="padding:10px;border-bottom:1px solid #e2e8f0;">${it.name}</td>
      <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;">${it.qty}</td>
      <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatINR(it.price)}</td>
      <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:center;">${it.gstRate || 18}%</td>
      <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;"><strong>${formatINR(lineTotal)}</strong></td>
    </tr>`;
    }).join('');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>NexusStore Tax Invoice - #${order.orderId}</title>
</head>
<body style="font-family:Arial,sans-serif;max-width:780px;margin:32px auto;color:#0f172a;line-height:1.5;">
  <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #4f46e5;padding-bottom:16px;margin-bottom:20px;">
    <div>
      <h1 style="margin:0;color:#4f46e5;">NexusStore</h1>
      <p style="margin:4px 0 0;color:#475569;font-size:13px;">Retail Tax Invoice • Payment Status: ${order.paymentStatus || (order.payMethod === 'COD' ? 'Pending COD' : 'Verified')}</p>
    </div>
    <div style="text-align:right;font-size:13px;">
      <div><strong>Invoice / Order ID:</strong> #${order.orderId}</div>
      <div><strong>Order Date &amp; Time:</strong> ${formatOrderTimestamp(order)}</div>
      <div><strong>Status:</strong> ${order.status}</div>
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;gap:20px;margin-bottom:20px;font-size:14px;">
    <div>
      <strong>Billed &amp; Shipped To:</strong><br>
      ${order.name}<br>
      ${order.address}<br>
      Phone: ${order.phone}
    </div>
    <div style="text-align:right;">
      <strong>Payment Method:</strong><br>
      ${order.payMethod}<br>
      Delivery: ${order.estimatedDelivery}
    </div>
  </div>
  <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
    <thead>
      <tr style="background:#f1f5f9;">
        <th style="padding:10px;text-align:left;">Product</th>
        <th style="padding:10px;text-align:center;">Qty</th>
        <th style="padding:10px;text-align:right;">Unit Price</th>
        <th style="padding:10px;text-align:center;">GST</th>
        <th style="padding:10px;text-align:right;">Amount</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div style="max-width:320px;margin-left:auto;font-size:14px;">
    <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Subtotal:</span><span>${formatINR(order.subtotal)}</span></div>
    ${order.discount > 0 ? `<div style="display:flex;justify-content:space-between;padding:4px 0;color:#15803d;"><span>Coupon Discount:</span><span>-${formatINR(order.discount)}</span></div>` : ''}
    <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Shipping:</span><span>${order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</span></div>
    <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Estimated GST:</span><span>${formatINR(order.gst)}</span></div>
    <div style="display:flex;justify-content:space-between;padding:8px 0;border-top:2px solid #0f172a;margin-top:6px;font-size:16px;"><strong>Total Paid:</strong><strong>${formatINR(order.total)}</strong></div>
  </div>
</body>
</html>`;
  }

  function downloadOrderInvoice(orderId) {
    const order = getCurrentUserOrders().find(o => o.orderId === orderId);
    if (!order) return;

    const htmlContent = buildOrderInvoiceHtml(order);
    try {
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `NexusStore_Invoice_${order.orderId}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) { }

    showToast(`Invoice #${order.orderId} downloaded!`);
  }

  function updateCustomerOrderStatus(orderId, nextStatus, extraFields = {}) {
    const all = getOrders();
    const target = all.find(o => o.orderId === orderId);
    if (!target) return null;
    target.status = nextStatus;
    Object.assign(target, extraFields);
    const lowerStatus = String(nextStatus).toLowerCase();
    if (lowerStatus.includes('cancel') || lowerStatus.includes('return')) {
      target.trackingStep = -1;
    }
    saveOrders(all);
    pushOrderToCloud(target);
    if (typeof renderNotificationsDropdown === 'function') renderNotificationsDropdown();
    return target;
  }

  function cancelCustomerOrder(orderId) {
    const ord = getCurrentUserOrders().find(o => o.orderId === orderId);
    if (!ord) return;
    const statusLower = String(ord.status || '').toLowerCase();
    if (statusLower.includes('delivered') || statusLower.includes('shipped') || statusLower.includes('cancel') || statusLower.includes('return')) {
      showToast('This order cannot be cancelled at its current stage.', false);
      return;
    }
    const doCancel = (reason = 'Cancelled by customer') => {
      updateCustomerOrderStatus(orderId, 'Cancelled by User', {
        cancelledBy: 'user',
        updatedBy: 'user',
        cancelReason: reason,
        cancelledAt: new Date().toISOString()
      });
      showToast(`Order #${orderId} has been cancelled by User.`);
      renderOrderDetailsView(orderId);
      if (currentPageState.route === 'track-order') navigateToPage('track-order', { id: orderId });
    };
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        icon: 'warning',
        title: `Cancel Order #${orderId}?`,
        input: 'select',
        inputOptions: {
          'Ordered by mistake': 'Ordered by mistake',
          'Found better price / variant': 'Found better price / variant',
          'Delivery timeline too long': 'Delivery timeline too long',
          'Changed delivery address': 'Need to change delivery address'
        },
        inputPlaceholder: 'Select cancellation reason',
        showCancelButton: true,
        confirmButtonColor: '#dc2626',
        confirmButtonText: 'Yes, Cancel Order',
        returnFocus: false
      }).then(res => {
        if (res.isConfirmed) doCancel(res.value || 'Cancelled by customer');
      });
    } else {
      doCancel('Cancelled by customer');
    }
  }

  function requestOrderReturn(orderId) {
    const ord = getCurrentUserOrders().find(o => o.orderId === orderId);
    if (!ord) return;
    const statusLower = String(ord.status || '').toLowerCase();
    if (!statusLower.includes('delivered')) {
      showToast('Returns can only be requested after an order is delivered.', false);
      return;
    }
    const doReturn = (reason = 'Product not as expected') => {
      updateCustomerOrderStatus(orderId, 'Return Requested', { returnReason: reason, returnRequestedAt: new Date().toISOString() });
      showToast(`Return request submitted for Order #${orderId}.`);
      renderOrderDetailsView(orderId);
      if (currentPageState.route === 'track-order') navigateToPage('track-order', { id: orderId });
    };
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        icon: 'question',
        title: `Return / Refund Order #${orderId}?`,
        input: 'select',
        inputOptions: {
          'Defective / Damaged item': 'Defective / Damaged item',
          'Wrong variant or color received': 'Wrong variant or color received',
          'Missing accessories in box': 'Missing accessories in box',
          'No longer needed (30-day window)': 'No longer needed (30-day window)'
        },
        inputPlaceholder: 'Select return reason',
        showCancelButton: true,
        confirmButtonColor: '#d97706',
        confirmButtonText: 'Submit Return Request',
        returnFocus: false
      }).then(res => {
        if (res.isConfirmed) doReturn(res.value || 'Return requested by customer');
      });
    } else {
      doReturn('Return requested by customer');
    }
  }

  function renderOrderDetailsView(orderId, showTrackingLog = false) {
    const modal = document.getElementById('orders-modal');
    const titleEl = document.getElementById('orders-modal-title');
    const body = document.getElementById('orders-list-body');
    if (!modal || !body) return;

    const ord = getCurrentUserOrders().find(o => o.orderId === orderId);
    if (!ord) {
      openOrders();
      return;
    }

    if (titleEl) {
      titleEl.innerHTML = `<i class="fa-solid fa-file-invoice"></i> Order Details #${ord.orderId}`;
    }

    const activeIdx = Math.min(ORDER_TIMELINE_STEPS.length - 1, Math.max(0, ord.trackingStep));
    const awbCode = `NXS-${ord.orderId.replace(/\D/g, '') || '84920'}IN`;
    const statusLower = String(ord.status || '').toLowerCase();
    const isCancelled = statusLower.includes('cancel');
    const isReturned = statusLower.includes('return');
    const isDelivered = !isCancelled && !isReturned && activeIdx === ORDER_TIMELINE_STEPS.length - 1;
    const canCancel = !isCancelled && !isReturned && activeIdx < 3;
    const canReturn = isDelivered && !isReturned;

    const timelineHtml = ORDER_TIMELINE_STEPS.map((step, idx) => {
      const cls = isCancelled
        ? ''
        : (idx < activeIdx || (isDelivered && idx === activeIdx) ? 'completed' : idx === activeIdx ? 'active' : '');
      return `
      <div class="timeline-step ${cls}" data-step="${step.key}">
        <div class="timeline-dot">
          <i class="fa-solid ${cls === 'completed' ? 'fa-check' : step.icon}"></i>
        </div>
        <span class="timeline-label">${step.label}</span>
      </div>
    `;
    }).join('');

    const completedCheckpoints = ORDER_TIMELINE_STEPS.slice(0, activeIdx + 1).map((step, idx) => `
    <div class="tracking-log-row">
      <span><i class="fa-solid fa-circle-check" style="color: #10b981;"></i> <strong>${step.label}</strong></span>
      <span>${idx === 0 ? formatOrderTimestamp(ord) : (idx === activeIdx && isDelivered ? ord.estimatedDelivery : 'Updated by NexusStore Order Desk')}</span>
    </div>
  `).reverse().join('') + (isCancelled ? `
    <div class="tracking-log-row">
      <span><i class="fa-solid fa-ban" style="color: #dc2626;"></i> <strong>${ord.cancelledBy === 'admin' ? 'Cancelled by Admin' : 'Cancelled by User'}</strong></span>
      <span>${ord.cancelReason ? `${ord.cancelReason}${ord.cancelledAt ? ` • ${new Date(ord.cancelledAt).toLocaleString()}` : ''}` : (ord.cancelledAt ? new Date(ord.cancelledAt).toLocaleString() : 'Recorded')}</span>
    </div>
  ` : '');

    const statusBadgeClass = isCancelled ? 'cancelled' : (isReturned ? 'returned' : (isDelivered ? 'delivered' : 'active'));
    const statusIcon = isCancelled ? 'fa-ban' : (isReturned ? 'fa-rotate-left' : (isDelivered ? 'fa-check' : 'fa-truck-fast'));
    const sourceBadgeHtml = ord.placedBy === 'admin'
      ? '<span class="order-actor-tag admin"><i class="fa-solid fa-user-shield"></i> Order by Admin</span>'
      : '<span class="order-actor-tag user"><i class="fa-regular fa-user"></i> Order by User</span>';
    const cancelNoticeHtml = isCancelled ? `
      <div class="order-cancel-banner">
        <i class="fa-solid fa-circle-exclamation"></i>
        <div>
          <strong>${ord.cancelledBy === 'admin' ? 'Cancelled by Admin' : 'Cancelled by User'}</strong>
          <span>${ord.cancelReason ? `Reason: ${ord.cancelReason}` : 'This order has been cancelled.'}</span>
        </div>
      </div>
    ` : '';

    body.innerHTML = `
    <div class="order-details-view" id="order-details-view" data-order-id="${ord.orderId}">
      <div class="order-details-topbar">
        <button type="button" class="order-back-btn" data-order-action="back-to-orders">
          <i class="fa-solid fa-arrow-left"></i> Back to Order History
        </button>
        <div class="order-details-actions">
          <button type="button" class="btn btn-outline btn-sm" id="btn-order-track" data-order-action="track-order" data-order-id="${ord.orderId}">
            <i class="fa-solid fa-location-crosshairs"></i> Track Order
          </button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-order-invoice" data-order-action="download-invoice" data-order-id="${ord.orderId}">
            <i class="fa-solid fa-file-arrow-down"></i> Download Invoice
          </button>
          ${canCancel ? `
            <button type="button" class="btn btn-outline btn-sm btn-order-cancel" id="btn-order-cancel" data-order-action="cancel-order" data-order-id="${ord.orderId}">
              <i class="fa-solid fa-xmark"></i> Cancel Order
            </button>
          ` : ''}
          ${canReturn ? `
            <button type="button" class="btn btn-outline btn-sm btn-order-return" id="btn-order-return" data-order-action="request-return" data-order-id="${ord.orderId}">
              <i class="fa-solid fa-rotate-left"></i> Request Return
            </button>
          ` : ''}
        </div>
      </div>

      <div class="order-hero-box">
        <div>
          <h4>Order #${ord.orderId}</h4>
          <div class="order-hero-meta">
            <span><i class="fa-regular fa-clock"></i> Ordered on <strong>${formatOrderTimestamp(ord)}</strong></span>
            <span><i class="fa-solid fa-truck-fast"></i> ${ord.estimatedDelivery}</span>
            ${sourceBadgeHtml}
          </div>
        </div>
        <span class="order-status-pill ${statusBadgeClass}">
          <i class="fa-solid ${statusIcon}"></i> ${ord.status}
        </span>
      </div>
      ${cancelNoticeHtml}

      <!-- 6-Step Order Tracking Timeline -->
      <div class="order-tracking-box ${showTrackingLog ? 'highlighted' : ''}" id="order-tracking-box">
        <div class="order-tracking-header">
          <h5><i class="fa-solid fa-route"></i> Order Tracking Timeline</h5>
          <span class="tracking-awb-tag">AWB: ${awbCode}</span>
        </div>
        <div class="order-timeline">
          ${timelineHtml}
        </div>
        <div class="tracking-checkpoints ${showTrackingLog ? '' : 'hidden'}" id="tracking-checkpoints-panel">
          ${completedCheckpoints}
        </div>
      </div>

      <!-- Delivery Address & Payment Method -->
      <div class="order-info-grid">
        <div class="order-info-panel">
          <h5><i class="fa-solid fa-location-dot"></i> Delivery Address</h5>
          <p><strong>${ord.name}</strong></p>
          <p>${ord.address}</p>
          <p class="order-info-sub">Phone: ${ord.phone}</p>
        </div>
        <div class="order-info-panel">
          <h5><i class="fa-solid fa-credit-card"></i> Payment Method</h5>
          <p><strong>${ord.payMethod}</strong></p>
          <p class="order-info-sub">${ord.payMethod === 'COD' ? 'Pay upon doorstep delivery' : `Status: ${ord.paymentStatus || (ord.paymentVerified ? 'Verified' : 'Recorded')}${ord.utrNumber ? ` • UTR: ${ord.utrNumber}` : ''}`}</p>
        </div>
      </div>

      <!-- Ordered Products -->
      <div class="order-products-panel">
        <h5><i class="fa-solid fa-bag-shopping"></i> Ordered Products (${ord.items.reduce((a, i) => a + (i.qty || 1), 0)})</h5>
        ${ord.items.map(it => `
          <div class="order-detail-item">
            <div class="order-detail-thumb">
              <img src="${findProductImageForOrderItem(it)}" alt="${it.name}">
            </div>
            <div class="order-detail-meta">
              <strong>${it.name}</strong>
              <span>Qty: ${it.qty} • Unit Price: ${formatINR(it.price)}${it.gstRate ? ` • ${it.gstRate}% GST` : ''}</span>
            </div>
            <div class="order-detail-price">${formatINR((Number(it.price) || 0) * (Number(it.qty) || 1))}</div>
          </div>
        `).join('')}
      </div>

      <!-- Payment Summary -->
      <div class="order-payment-summary">
        <h5>Payment Summary</h5>
        <div class="order-pay-row"><span>Subtotal:</span><span>${formatINR(ord.subtotal)}</span></div>
        ${ord.discount > 0 ? `<div class="order-pay-row" style="color: #15803d;"><span>Coupon Discount:</span><span>-${formatINR(ord.discount)}</span></div>` : ''}
        <div class="order-pay-row"><span>Shipping:</span><span>${ord.shipping === 0 ? 'FREE' : formatINR(ord.shipping)}</span></div>
        <div class="order-pay-row"><span>Estimated GST:</span><span>${formatINR(ord.gst)}</span></div>
        <div class="order-pay-total"><span>Total Paid:</span><strong>${formatINR(ord.total)}</strong></div>
      </div>
    </div>
  `;

    modal.classList.remove('hidden');
    body.scrollTop = 0;
    setStorefrontScrollLock(true);
  }

  function openOrders() {
    const modal = document.getElementById('orders-modal');
    const titleEl = document.getElementById('orders-modal-title');
    const body = document.getElementById('orders-list-body');
    if (!modal || !body) return;

    if (titleEl) {
      titleEl.innerHTML = '<i class="fa-solid fa-box-archive"></i> My Order History';
    }

    const orders = getCurrentUserOrders();
    const isLoggedInUser = Boolean(currentUser && currentUser.loggedIn && currentUser.email);

    if (!isLoggedInUser) {
      body.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem;">
        <i class="fa-solid fa-user-lock" style="font-size: 3rem; color: #4f46e5; margin-bottom: 0.85rem;"></i>
        <h4>Sign In to View Your Orders</h4>
        <p style="color: #64748b; margin-bottom: 1.15rem;">Order history is private to each account. Sign in or create an account to see the orders booked by your email ID.</p>
        <button type="button" class="btn btn-primary btn-sm" id="btn-orders-signin">
          <i class="fa-solid fa-right-to-bracket"></i> Sign In / Create Account
        </button>
      </div>
    `;
      document.getElementById('btn-orders-signin')?.addEventListener('click', () => {
        closeOrders();
        navigateToPage('login');
      });
    } else if (orders.length === 0) {
      body.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem;">
        <i class="fa-solid fa-box-open" style="font-size: 3rem; color: #94a3b8; margin-bottom: 0.85rem;"></i>
        <h4>No past orders found for ${currentUser.email}</h4>
        <p style="color: #64748b;">Once you book an item in this account, your order status and receipts will appear here.</p>
      </div>
    `;
    } else {
      body.innerHTML = `
      <div class="orders-list-stack">
        ${orders.map(ord => {
        const lowerSt = String(ord.status || '').toLowerCase();
        const isCancelled = lowerSt.includes('cancel');
        const isReturned = lowerSt.includes('return');
        const isDelivered = !isCancelled && !isReturned && (ord.trackingStep === 5 || lowerSt.includes('delivered'));
        const pillCls = isCancelled ? 'cancelled' : (isReturned ? 'returned' : (isDelivered ? 'delivered' : 'active'));
        const pillIcon = isCancelled ? 'fa-ban' : (isReturned ? 'fa-rotate-left' : (isDelivered ? 'fa-check' : 'fa-truck-fast'));
        const actorBadge = ord.placedBy === 'admin'
          ? '<span class="order-actor-tag admin"><i class="fa-solid fa-user-shield"></i> Order by Admin</span>'
          : '<span class="order-actor-tag user"><i class="fa-regular fa-user"></i> Order by User</span>';
        return `
            <div class="order-summary-card" data-order-action="view-details" data-order-id="${ord.orderId}" role="button" tabindex="0" aria-label="View order #${ord.orderId} details">
              <div class="order-card-top">
                <div>
                  <span class="order-id-badge">#${ord.orderId}</span>
                  <span class="order-date-text"><i class="fa-regular fa-clock"></i> ${formatOrderTimestamp(ord)}</span>
                  ${actorBadge}
                </div>
                <span class="order-status-pill ${pillCls}">
                  <i class="fa-solid ${pillIcon}"></i> ${ord.status}
                </span>
              </div>

              <div class="order-card-items-preview">
                ${ord.items.map(it => `
                  <div class="order-preview-line">
                    <span>${it.name} <strong style="color: #64748b;">x${it.qty}</strong></span>
                    <strong>${formatINR(it.price * it.qty)}</strong>
                  </div>
                `).join('')}
              </div>

              <div class="order-card-bottom">
                <span class="order-card-total-label">Total Paid: <strong>${formatINR(ord.total)}</strong></span>
                <span class="order-card-cta">View Details &amp; Track <i class="fa-solid fa-chevron-right"></i></span>
              </div>
            </div>
          `;
      }).join('')}
      </div>
    `;
    }

    modal.classList.remove('hidden');
    body.scrollTop = 0;
    setStorefrontScrollLock(true);
  }

  function closeOrders() {
    const modal = document.getElementById('orders-modal');
    if (modal) {
      modal.classList.add('hidden');
      setStorefrontScrollLock(false);
    }
  }

  // Unified order placement helper used by dedicated Checkout Page & fallback Checkout Modal
  function completeOrderSubmission({
    name, phone, address, city, state, pin, payMethod, transactionId, utrNumber = null,
    paymentVerified = false, paymentStatus = null, razorpayOrderId = null,
    razorpayPaymentId = null, razorpaySignature = null
  }) {
    if (cart.length === 0) {
      showToast('Cart is empty!', false);
      return null;
    }

    const oosItems = getCartOutOfStockItems();
    if (oosItems.length > 0) {
      showOutOfStockAlert(oosItems.map(i => i.name).join(', '), 'cannot be ordered. Remove out-of-stock items from your cart');
      return null;
    }

    if (!requireLoggedInAccountForOrder(cart[0]?.name || '')) {
      fireSwal({
        icon: 'warning',
        title: 'Account Required to Order',
        text: 'Without creating and logging into an account, you cannot buy any item on NexusStore.'
      }, 'Please create an account or sign in before placing an order.');
      return null;
    }

    const fieldCheck = validateOrderShippingPayload({ name, phone, address, city, state, pin });
    if (!fieldCheck.ok) {
      fireSwal({
        icon: 'warning',
        title: 'Incomplete Order Details',
        text: fieldCheck.message
      }, fieldCheck.message);
      return null;
    }

    const totals = calculateOrderTotals(cart, appliedCoupon);
    if (!totals || totals.subtotal <= 0 || (totals.total <= 0 && totals.discount < totals.subtotal)) {
      fireSwal({
        icon: 'error',
        title: 'Invalid Order Total',
        text: 'Order amount cannot be ₹0 unless fully discounted by a valid promo code.'
      }, 'Order amount cannot be zero.');
      return null;
    }
    const orderItems = cart.map(item => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      const itemPrice = item.unitPrice || (prod ? prod.price : 0);
      const variantTag = [item.storage, item.color].filter(Boolean).join(' • ');
      return {
        id: item.id,
        name: prod ? (prod.name + (variantTag ? ` (${variantTag})` : '')) : 'Tech Item',
        storage: item.storage || null,
        color: item.color || null,
        qty: item.qty,
        price: itemPrice,
        gstRate: getProductGstRate(prod)
      };
    });

    const now = new Date();
    const randomOrderId = 'ORD-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder = {
      orderId: randomOrderId,
      transactionId: transactionId || ('TXN-' + Math.floor(100000 + Math.random() * 900000)),
      date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      orderTime: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }),
      createdAt: now.toISOString(),
      estimatedDelivery: getEstimatedDeliveryWindow(),
      items: orderItems,
      subtotal: totals.subtotal,
      discount: totals.discount,
      couponCode: appliedCoupon || null,
      shipping: totals.shipping,
      gst: totals.gst,
      gstByRate: totals.gstByRate,
      savings: totals.totalSavings,
      total: totals.total,
      status: 'Order Placed by User',
      trackingStep: 0,
      placedBy: 'user',
      updatedBy: 'user',
      cancelledBy: null,
      name: name,
      customerEmail: (currentUser && currentUser.email) ? currentUser.email : 'guest@nexusstore.in',
      city: city,
      state: state,
      address: `${address}, ${city}, ${state} - ${pin}`,
      phone: phone,
      payMethod: payMethod,
      utrNumber: utrNumber ? String(utrNumber).trim() : null,
      paymentVerified: Boolean(paymentVerified),
      paymentStatus: paymentStatus || (payMethod === 'COD' ? 'Pending COD' : (paymentVerified ? 'Verified' : (utrNumber ? 'Awaiting Merchant UTR Verification' : 'Pending Verification'))),
      razorpayOrderId: razorpayOrderId || null,
      razorpayPaymentId: razorpayPaymentId || null,
      razorpaySignature: razorpaySignature || null
    };

    const currentOrders = getOrders();
    currentOrders.unshift(newOrder);
    saveOrders(currentOrders);

    lastPlacedOrderId = newOrder.orderId;
    cart = [];
    appliedCoupon = null;
    saveCart();
    try { localStorage.removeItem('nexus_coupon'); } catch (e) { }
    renderCart();
    renderProducts();
    closeCheckout();

    navigateToPage('payment-success', { id: newOrder.orderId });

    pushOrderToCloud(newOrder).then((res) => {
      if (res && res.data && res.data.configured && (!res.ok || !res.data.ok)) {
        // Roll back local optimistic order when backend rejects (e.g. suspended account or out-of-stock)
        saveOrders(getOrders().filter(o => o.orderId !== newOrder.orderId));
        if (lastPlacedOrderId === newOrder.orderId) lastPlacedOrderId = null;
        if (res.status === 403 || res.data.blocked || res.data.reason === 'blocked') {
          handleSuspendedAccountLock(newOrder.customerEmail, res.data.message);
        } else {
          if (currentPageState.route === 'payment-success') navigateToPage('home');
          const errMsg = res.data.message || res.data.error || 'Order could not be placed.';
          fireSwal({ icon: 'error', title: 'Order Rejected', text: errMsg }, errMsg);
        }
      }
    });
    return newOrder;
  }

  // ==========================================
  // 4B. DEDICATED STORE PAGES & HASH ROUTER
  // ==========================================
  const POLICY_PAGE_DATA = {
    privacy: {
      title: 'Privacy Policy',
      subtitle: 'How NexusStore collects, stores, and protects your shopping information',
      updated: 'Last Updated: May 2026',
      sections: [
        {
          heading: '1. Information We Store',
          body: 'NexusStore stores shopping preferences locally inside your browser (localStorage) and synced MongoDB collections where configured — including your Shopping Cart (`nexus_cart`), Wishlist (`nexus_wishlist`), Saved Addresses (`nexus_saved_addresses`), Order History (`nexus_orders`), and Account profile (`nexus_user`).'
        },
        {
          heading: '2. How Your Data Is Used',
          body: 'Data is used solely to persist your bag across refreshes, pre-fill checkout shipping details, display order tracking timelines, and generate GST invoice breakdowns. No personal contact details are sold or shared with third parties.'
        },
        {
          heading: '3. Security & Privacy Controls',
          body: 'Do not enter real banking or card credentials into this demo storefront. You can edit or remove your account profile and saved addresses anytime on the My Profile page.'
        }
      ]
    },
    terms: {
      title: 'Terms & Conditions',
      subtitle: 'Terms governing orders, pricing, promotional coupons, and GST billing on NexusStore',
      updated: 'Effective Date: May 2026',
      sections: [
        {
          heading: '1. Pricing & Currency',
          body: 'All product prices listed across NexusStore are displayed in Indian Rupees (INR). Storage upgrades and color finishes dynamically adjust unit pricing prior to checkout.'
        },
        {
          heading: '2. GST Tax Rules',
          body: 'Goods & Services Tax (GST) is applied per HSN category: Smartphones, Laptops, Audio & Peripherals at 18% GST, Fashion at 12% GST, Food & Grocery at 5% GST, and Gaming Consoles (HSN 9504) & Monitors above 32" (HSN 8528) at 28% GST.'
        },
        {
          heading: '3. Demonstration Storefront Notice',
          body: 'Online payment steps use an interactive demo simulator without processing real financial charges.'
        }
      ]
    },
    refund: {
      title: 'Return & Refund Policy',
      subtitle: '30-day return window and refund request workflow',
      updated: 'Effective Date: May 2026',
      sections: [
        {
          heading: '1. 30-Day Return Window',
          body: 'Eligible items may be returned or replaced within 30 calendar days of delivery directly from My Orders -> View Details -> Request Return.'
        },
        {
          heading: '2. Return Condition Checklist',
          bullets: [
            'Item must be unused and returned in original sealed or complete manufacturer packaging.',
            'All inbox accessories, charging cables, manuals, and warranty cards must be included.',
            'Serial numbers / IMEI numbers must match the downloadable NexusStore tax invoice.'
          ]
        },
        {
          heading: '3. Refund Processing Timeline',
          body: 'In this demo storefront, approved return requests immediately update order status to "Return Requested" and simulate refund settlement within 3–5 business days.'
        }
      ]
    },
    faqs: {
      title: 'Frequently Asked Questions',
      subtitle: 'Answers about variants, pricing, demo payments, cancellations, and tracking',
      updated: 'Help Center • 2026',
      sections: [
        {
          heading: '1. How do variants, colors, and pricing work?',
          body: 'Selecting any color finish updates the displayed product image, and selecting storage or edition options dynamically recalculates the discounted price and variant availability before adding to your bag.'
        },
        {
          heading: '2. Can I compare multiple products side-by-side?',
          body: 'Yes! Click the Compare icon on up to 3 product cards (or inside Quick View / Product Details) and click Compare Now in the bottom tray to inspect specs, warranty, stock status, and prices side-by-side.'
        },
        {
          heading: '3. How do I cancel an order or request a return?',
          body: 'Open My Orders -> View Details on any order. Orders before shipment show a Cancel Order option; Delivered orders show a Request Return button and downloadable HTML Tax Invoice.'
        },
        {
          heading: '4. Is real money charged at checkout?',
          body: 'No. NexusStore uses an interactive Demo Checkout Simulator and Cash on Delivery (COD) flow for demonstration purposes.'
        }
      ]
    },
    shipping: {
      title: 'Shipping Information',
      subtitle: 'Delivery windows, express courier partners, and shipping thresholds',
      updated: 'Shipping Guide • 2026',
      sections: [
        {
          heading: '1. Free Express Shipping',
          body: 'All orders enjoy complimentary free express shipping across serviceable Indian PIN codes with zero delivery charges.'
        },
        {
          heading: '2. Dispatch & Estimated Delivery Window',
          body: 'In-stock products dispatch within 24 business hours with an estimated 2–3 business day delivery timeline visible in your Cart Drawer, Checkout Summary, and Order Details.'
        }
      ]
    },
    'payment-methods': {
      title: 'Payment Methods',
      subtitle: 'Supported Direct Merchant UPI, Razorpay Checkout, and Cash on Delivery options',
      updated: 'Billing Guide • 2026',
      sections: [
        {
          heading: '1. Direct Merchant UPI QR & App Transfer',
          body: 'When a Merchant UPI ID is configured in Admin Website Settings, customers can scan the live NPCI UPI QR code or launch GPay, PhonePe, Paytm, or BHIM and submit their 12-digit UTR for instant order placement and admin verification.'
        },
        {
          heading: '2. Official Razorpay Gateway (Cards, NetBanking & Wallets)',
          body: 'When RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are configured on the backend server, Checkout enables official Razorpay Checkout with server-side HMAC-SHA256 signature verification.'
        },
        {
          heading: '3. Cash on Delivery (COD) & Coupons',
          body: 'You can always select Cash on Delivery directly during Checkout. Active promo coupons managed via the Store Admin Portal apply proportionally across cart line items before Indian GST calculation.'
        }
      ]
    },
    warranty: {
      title: 'Warranty Information',
      subtitle: 'Standard manufacturer & brand warranty coverage across categories',
      updated: 'Warranty Coverage • 2026',
      sections: [
        {
          heading: '1. Category Warranty Terms',
          bullets: [
            'Laptops & Gaming Consoles: 1-Year to 3-Year Manufacturer / Brand Warranty as displayed on each product page.',
            'Smartphones, Audio & Wearables: 1-Year Official Brand Warranty covering hardware defects.',
            'Accessories & Peripherals: 12-Month to 24-Month Manufacturer Replacement Warranty.'
          ]
        },
        {
          heading: '2. Claiming Support Using Invoices',
          body: 'Keep your downloadable NexusStore HTML Invoice from My Orders as proof of order date, item variant, and GST billing.'
        }
      ]
    },
    'cancellation-policy': {
      title: 'Cancellation Policy',
      subtitle: 'When and how you can cancel an order directly from your account',
      updated: 'Order Cancellation Policy • 2026',
      sections: [
        {
          heading: '1. Pre-Shipment Cancellation Eligibility',
          body: 'Orders in Placed, Confirmed, or Processing stages can be cancelled immediately with zero cancellation fee from My Orders -> View Details -> Cancel Order.'
        },
        {
          heading: '2. Orders Already Shipped or Delivered',
          body: 'Once an order enters Shipped or Out for Delivery status, online cancellation is locked. After delivery, use the 30-day Return & Refund request option instead.'
        }
      ]
    }
  };

  function renderPageBreadcrumb(trailLabel) {
    return `
    <div class="page-breadcrumb-bar">
      <div class="page-breadcrumb">
        <button type="button" data-nav-route="home"><i class="fa-solid fa-house"></i> Home</button>
        <span>/</span>
        <span>${trailLabel}</span>
      </div>
    </div>
  `;
  }

  function renderProductDetailsPage(container, productId) {
    const prod = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
    trackRecentlyViewed(prod.id);
    const meta = getProductMeta(prod);
    let activeStorage = (cardSelectedStorages[prod.id] && prod.storages && prod.storages.includes(cardSelectedStorages[prod.id]))
      ? cardSelectedStorages[prod.id]
      : getDefaultAvailableStorage(prod);
    let activeColor = cardSelectedColors[prod.id] || (prod.colors ? prod.colors[0] : null);
    const activeStorageStock = activeStorage ? getStorageStockStatus(prod, activeStorage) : meta.stockType;
    const isInitialOut = isProductOutOfStock(prod, activeStorage);
    const activeStockLabel = activeStorageStock === 'out-of-stock'
      ? 'Out of Stock'
      : (activeStorageStock === 'low-stock' ? 'Limited Stock' : 'In Stock');
    const isWishlisted = wishlist.has(prod.id);
    const isCompared = compareIds.includes(prod.id);

    const related = PRODUCTS.filter(p => p.id !== prod.id && (p.category === prod.category || p.tag === prod.tag)).slice(0, 4);
    const fbtPartners = getFrequentlyBoughtTogether(prod);
    const pdpReviews = getStoredReviewsList().filter(r => r.productId === prod.id);

    const computePdpPrices = () => {
      const { price, oldPrice } = getVariantAdjustedPrice(prod, activeColor, activeStorage);
      const discountPct = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
      const img = resolveProductVariantImage(prod, activeColor, activeStorage);
      return { price, oldPrice, discountPct, img };
    };

    const initial = computePdpPrices();
    const gstRate = getProductGstRate(prod);

    container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb(`${prod.categoryLabel} / ${prod.name}`)}
      <div class="pdp-grid">
        <div class="pdp-gallery">
          <img src="${initial.img}" alt="${prod.name}" class="pdp-main-img" id="pdp-main-img">
          <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.84rem;color:var(--text-muted);">
            <span class="product-tag ${prod.tag}">${prod.tagText}</span>
            ${activeColor ? `<span id="pdp-color-label" style="font-weight:600;color:var(--text-main);">Finish: ${activeColor}</span>` : ''}
          </div>
        </div>

        <div class="pdp-info-card">
          <div class="product-meta-row" style="margin-bottom:0.5rem;">
            <span class="product-brand-badge">${meta.brand}</span>
            <span class="product-category-name">${prod.categoryLabel}</span>
          </div>
          <h1 style="font-size:clamp(1.6rem,2.6vw,2.1rem);margin-bottom:0.65rem;">${prod.name}</h1>

          <div class="product-rating-stock-row" style="margin-bottom:1rem;">
            <div class="product-rating">
              <span class="stars">★★★★★</span>
              <span>${prod.rating} (${prod.reviews} verified reviews)</span>
            </div>
            <span class="stock-pill ${activeStorageStock === 'out-of-stock' ? 'out' : (activeStorageStock === 'low-stock' ? 'low' : 'in')}" id="pdp-stock-pill">
              <span class="stock-dot"></span>${activeStockLabel}
            </span>
          </div>

          <div class="product-price-row" style="margin-bottom:1rem;">
            <span class="price-current" id="pdp-price">${formatINR(initial.price)}</span>
            <span class="price-old ${initial.oldPrice ? '' : 'hidden'}" id="pdp-old-price">${initial.oldPrice ? formatINR(initial.oldPrice) : ''}</span>
            <span class="price-discount-badge ${initial.discountPct > 0 ? '' : 'hidden'}" id="pdp-discount">${initial.discountPct}% OFF</span>
          </div>

          <p style="font-size:0.95rem;color:var(--text-muted);line-height:1.65;margin-bottom:1.25rem;">${prod.description}</p>

          ${prod.storages ? `
            <div class="variant-group" style="margin-bottom:1rem;">
              <label class="variant-label"><i class="fa-solid fa-hard-drive"></i> Storage / Edition:</label>
              <div class="variant-pills" id="pdp-storage-pills">
                ${prod.storages.map((s) => {
                  const sStatus = getStorageStockStatus(prod, s);
                  const sOut = sStatus === 'out-of-stock';
                  const sLow = sStatus === 'low-stock';
                  return `<button type="button" class="v-pill ${s === activeStorage ? 'active' : ''} ${sOut ? 'is-unavailable' : (sLow ? 'is-low' : '')}" data-pdp-storage="${s}">${s}${sOut ? ' <span class="v-pill-unavail-tag">(Out)</span>' : ''}</button>`;
                }).join('')}
              </div>
            </div>
          ` : ''}

          ${prod.colors ? `
            <div class="variant-group" style="margin-bottom:1rem;">
              <label class="variant-label"><i class="fa-solid fa-palette"></i> Color Finish:</label>
              <div class="variant-pills" id="pdp-color-pills">
                ${prod.colors.map(c => `<button type="button" class="v-pill ${c === activeColor ? 'active' : ''}" data-pdp-color="${c}"><span class="color-swatch-dot" style="background:${COLOR_HEX_MAP[c] || '#cbd5e1'};"></span>${c}</button>`).join('')}
              </div>
            </div>
          ` : ''}

          <div class="cart-delivery-bar" style="margin:0.75rem 0;">
            <i class="fa-solid fa-truck-fast"></i>
            <span>Estimated Delivery: <strong>${getEstimatedDeliveryWindow()}</strong> • GST: <strong>${gstRate}%</strong> • <strong class="pdp-warranty-badge">${meta.warranty}</strong></span>
          </div>

          <div class="pdp-actions-row">
            <button type="button" class="btn btn-secondary" id="pdp-add-cart-btn" ${isInitialOut ? 'disabled aria-disabled="true"' : ''}><i class="fa-solid ${isInitialOut ? 'fa-ban' : 'fa-cart-plus'}"></i> ${isInitialOut ? 'Out of Stock' : 'Add to Cart'}</button>
            <button type="button" class="btn btn-primary" id="pdp-buy-now-btn" ${isInitialOut ? 'disabled aria-disabled="true"' : ''}><i class="fa-solid ${isInitialOut ? 'fa-ban' : 'fa-bolt'}"></i> ${isInitialOut ? 'Unavailable' : 'Buy Now'}</button>
            <button type="button" class="btn btn-outline ${isWishlisted ? 'active' : ''}" id="pdp-wishlist-btn">
              <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i> ${isWishlisted ? 'Wishlisted' : 'Save to Wishlist'}
            </button>
            <button type="button" class="btn btn-outline btn-sm ${isCompared ? 'active' : ''}" id="pdp-compare-btn">
              <i class="fa-solid fa-code-compare"></i> ${isCompared ? 'Comparing' : 'Compare'}
            </button>
          </div>

          <div class="pdp-specs-grid">
            ${(prod.specs || []).map(sp => `<div class="pdp-spec-item"><i class="fa-solid fa-circle-check"></i><span>${sp}</span></div>`).join('')}
          </div>
        </div>
      </div>

      ${fbtPartners.length > 0 ? `
        <section class="fbt-box" id="pdp-fbt-box">
          <div class="fbt-head">
            <div>
              <h3><i class="fa-solid fa-layer-group" style="color:#6545e8;"></i> Frequently Bought Together</h3>
              <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">Pair this item with compatible essentials</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-pdp-add-bundle">
              <i class="fa-solid fa-cart-plus"></i> Add Bundle (${formatINR(initial.price + fbtPartners.reduce((s, p) => s + p.price, 0))})
            </button>
          </div>
          <div class="fbt-list">
            <div class="fbt-item-card">
              <input type="checkbox" checked disabled aria-label="${prod.name}">
              <img src="${initial.img}" alt="${prod.name}">
              <div class="fbt-item-info">
                <strong>${prod.name} (Main Item)</strong>
                <span>${formatINR(initial.price)}</span>
              </div>
            </div>
            ${fbtPartners.map(partner => `
              <label class="fbt-item-card" style="cursor:pointer;">
                <input type="checkbox" class="fbt-partner-check" value="${partner.id}" checked>
                <img src="${partner.image}" alt="${partner.name}">
                <div class="fbt-item-info">
                  <strong>${partner.name}</strong>
                  <span>${formatINR(partner.price)}</span>
                </div>
              </label>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <section class="pdp-reviews-section" id="pdp-reviews-section">
        <h3><i class="fa-solid fa-comments" style="color:#6545e8;"></i> Customer Reviews (${pdpReviews.length})</h3>
        <div id="pdp-reviews-list" style="margin-top:0.85rem;">
          ${pdpReviews.length === 0 ? `<p style="color:var(--text-muted);font-size:0.86rem;">No customer reviews submitted for this product yet. Share your experience below!</p>` : `
            <div class="reviews-grid">
              ${pdpReviews.map(r => `
                <article class="review-card">
                  <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} <span>${r.rating}.0</span></div>
                  <p class="review-quote">"${String(r.comment || '').replace(/</g, '&lt;')}"</p>
                  <div class="review-author"><div><strong>${String(r.reviewer || 'Customer').replace(/</g, '&lt;')}</strong><span>Submitted Review</span></div></div>
                </article>
              `).join('')}
            </div>
          `}
        </div>
        <form class="pdp-review-form" id="pdp-review-form">
          <input type="text" id="pdp-rev-name" placeholder="Your Name" value="${currentUser?.loggedIn ? (currentUser.name || '') : ''}" required>
          <select id="pdp-rev-rating" class="ob-select">
            <option value="5">5 ★ Excellent</option>
            <option value="4">4 ★ Very Good</option>
            <option value="3">3 ★ Good</option>
            <option value="2">2 ★ Fair</option>
            <option value="1">1 ★ Poor</option>
          </select>
          <textarea id="pdp-rev-comment" rows="2" placeholder="Write your review for ${prod.name}..." required></textarea>
          <button type="submit" class="btn btn-secondary btn-sm"><i class="fa-solid fa-paper-plane"></i> Post Review</button>
        </form>
      </section>

      <section class="pdp-related-section">
        <h2>Related Gear You May Like</h2>
        <div class="products-grid">
          ${related.map(buildProductCardMarkup).join('')}
        </div>
      </section>
    </div>
  `;

    const syncPdpDynamicUI = () => {
      const next = computePdpPrices();
      const imgEl = document.getElementById('pdp-main-img');
      const colorLbl = document.getElementById('pdp-color-label');
      const priceEl = document.getElementById('pdp-price');
      const oldEl = document.getElementById('pdp-old-price');
      const discEl = document.getElementById('pdp-discount');
      if (imgEl) imgEl.src = next.img;
      if (colorLbl && activeColor) colorLbl.textContent = `Finish: ${activeColor}`;
      if (priceEl) priceEl.textContent = formatINR(next.price);
      if (oldEl) {
        oldEl.textContent = next.oldPrice ? formatINR(next.oldPrice) : '';
        oldEl.classList.toggle('hidden', !next.oldPrice);
      }
      if (discEl) {
        discEl.textContent = `${next.discountPct}% OFF`;
        discEl.classList.toggle('hidden', next.discountPct <= 0);
      }
      const st = activeStorage ? getStorageStockStatus(prod, activeStorage) : meta.stockType;
      const stLabel = st === 'out-of-stock' ? 'Out of Stock' : (st === 'low-stock' ? 'Limited Stock' : 'In Stock');
      const stOut = st === 'out-of-stock';
      const stockPillEl = document.getElementById('pdp-stock-pill');
      if (stockPillEl) {
        stockPillEl.className = `stock-pill ${stOut ? 'out' : (st === 'low-stock' ? 'low' : 'in')}`;
        stockPillEl.innerHTML = `<span class="stock-dot"></span>${stLabel}`;
      }
      const pdpAdd = document.getElementById('pdp-add-cart-btn');
      const pdpBuy = document.getElementById('pdp-buy-now-btn');
      if (pdpAdd) {
        pdpAdd.disabled = stOut;
        pdpAdd.innerHTML = `<i class="fa-solid ${stOut ? 'fa-ban' : 'fa-cart-plus'}"></i> ${stOut ? 'Out of Stock' : 'Add to Cart'}`;
      }
      if (pdpBuy) {
        pdpBuy.disabled = stOut;
        pdpBuy.innerHTML = `<i class="fa-solid ${stOut ? 'fa-ban' : 'fa-bolt'}"></i> ${stOut ? 'Unavailable' : 'Buy Now'}`;
      }
    };

    container.querySelectorAll('[data-pdp-storage]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-pdp-storage]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeStorage = btn.getAttribute('data-pdp-storage');
        cardSelectedStorages[prod.id] = activeStorage;
        syncPdpDynamicUI();
      });
    });

    container.querySelectorAll('[data-pdp-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-pdp-color]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeColor = btn.getAttribute('data-pdp-color');
        cardSelectedColors[prod.id] = activeColor;
        syncPdpDynamicUI();
      });
    });

    const getOpts = () => ({ storage: activeStorage, color: activeColor, price: computePdpPrices().price });
    document.getElementById('pdp-add-cart-btn')?.addEventListener('click', (e) => {
      const ok = addToCart(prod.id, 1, getOpts());
      const addBtnEl = e.currentTarget;
      if (ok !== false && addBtnEl) {
        addBtnEl.classList.add('added-confirm');
        addBtnEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Added to Cart!`;
        setTimeout(() => {
          const stNow = activeStorage ? getStorageStockStatus(prod, activeStorage) : meta.stockType;
          const outNow = stNow === 'out-of-stock';
          addBtnEl.classList.remove('added-confirm');
          addBtnEl.innerHTML = `<i class="fa-solid ${outNow ? 'fa-ban' : 'fa-cart-plus'}"></i> ${outNow ? 'Out of Stock' : 'Add to Cart'}`;
        }, 1600);
      }
    });
    document.getElementById('pdp-buy-now-btn')?.addEventListener('click', () => buyProductNow(prod.id, getOpts()));
    document.getElementById('pdp-wishlist-btn')?.addEventListener('click', () => {
      toggleWishlist(prod.id);
      const saved = wishlist.has(prod.id);
      const wBtn = document.getElementById('pdp-wishlist-btn');
      if (wBtn) {
        wBtn.classList.toggle('active', saved);
        wBtn.innerHTML = `<i class="${saved ? 'fa-solid' : 'fa-regular'} fa-heart"></i> ${saved ? 'Wishlisted' : 'Save to Wishlist'}`;
      }
    });
    document.getElementById('pdp-compare-btn')?.addEventListener('click', () => {
      toggleCompareProduct(prod.id);
      const cBtn = document.getElementById('pdp-compare-btn');
      const isCmp = compareIds.includes(prod.id);
      if (cBtn) {
        cBtn.classList.toggle('active', isCmp);
        cBtn.innerHTML = `<i class="fa-solid fa-code-compare"></i> ${isCmp ? 'Comparing' : 'Compare'}`;
      }
    });
    document.getElementById('btn-pdp-add-bundle')?.addEventListener('click', () => {
      const checkedPartnerIds = Array.from(container.querySelectorAll('.fbt-partner-check:checked')).map(cb => cb.value);
      let addedCount = 0;
      if (addToCart(prod.id, 1, getOpts()) !== false) addedCount++;
      checkedPartnerIds.forEach(pid => {
        if (addToCart(pid, 1) !== false) addedCount++;
      });
      if (addedCount > 0) showToast(`Added ${addedCount} bundle item(s) to cart!`);
    });
    document.getElementById('pdp-review-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const reviewerName = document.getElementById('pdp-rev-name')?.value.trim() || 'Customer';
      const ratingVal = document.getElementById('pdp-rev-rating')?.value || '5';
      const commentText = document.getElementById('pdp-rev-comment')?.value.trim();
      if (!commentText) return;
      saveStoredReview({
        productId: prod.id,
        productName: prod.name,
        reviewer: reviewerName,
        rating: ratingVal,
        comment: commentText
      });
      showToast('Thank you! Your review has been published.');
      renderProductDetailsPage(container, prod.id);
    });
  }

  function renderAuthPage(container, initialTab = 'login') {
    const isLogged = Boolean(currentUser && currentUser.loggedIn);
    container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('Account Login & Registration')}
      <div class="auth-page-wrap">
        <div class="auth-card">
          ${isLogged ? `
            <div style="text-align:center;">
              <div class="success-icon-wrap" style="width:64px;height:64px;font-size:2rem;margin:0 auto 1rem;"><i class="fa-solid fa-user-check"></i></div>
              <h2>Signed In as ${currentUser.name}</h2>
              <p style="color:var(--text-muted);font-size:0.9rem;margin:0.4rem 0 1.25rem;">${currentUser.email}</p>
              <div style="display:flex;flex-direction:column;gap:0.65rem;">
                <button type="button" class="btn btn-primary btn-block" data-nav-route="profile"><i class="fa-regular fa-id-badge"></i> Go to My Profile</button>
                <button type="button" class="btn btn-outline btn-block" id="btn-auth-signout"><i class="fa-solid fa-right-from-bracket"></i> Sign Out</button>
              </div>
            </div>
          ` : `
            ${pendingPostOnboardingCheckout ? `
              <div class="guest-checkout-lock-banner" id="auth-buy-notice" style="margin-bottom:1rem;">
                <div>
                  <strong><i class="fa-solid fa-user-lock"></i> Create Account or Sign In to Buy</strong>
                  <p>Without creating and logging into an account, no item can be purchased${pendingBuyNowProductName ? ` (<strong>${pendingBuyNowProductName}</strong> saved in your bag)` : ''}.</p>
                </div>
              </div>
            ` : ''}
            <div class="auth-tabs">
              <button type="button" class="auth-tab-btn ${initialTab !== 'register' ? 'active' : ''}" data-auth-tab="login">Sign In</button>
              <button type="button" class="auth-tab-btn ${initialTab === 'register' ? 'active' : ''}" data-auth-tab="register">Create Account</button>
            </div>
            <p id="auth-error-banner" class="hidden" style="background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:8px;padding:0.55rem 0.75rem;font-size:0.84rem;font-weight:600;margin-bottom:0.85rem;"></p>
            <form id="auth-login-form" class="${initialTab === 'register' ? 'hidden' : ''}" autocomplete="off">
              <div class="form-group">
                <label>Email Address *</label>
                <input type="email" id="login-email" required placeholder="you@example.com" autocomplete="username">
              </div>
              <div class="form-group">
                <label>Password *</label>
                <input type="password" id="login-password" required minlength="6" placeholder="Minimum 6 characters" autocomplete="current-password">
              </div>
              <button type="submit" class="btn btn-primary btn-block"><i class="fa-solid fa-right-to-bracket"></i> Sign In to NexusStore</button>
            </form>
            <form id="auth-register-form" class="${initialTab === 'register' ? '' : 'hidden'}" autocomplete="off">
              <div class="form-group">
                <label>Full Name *</label>
                <input type="text" id="reg-name" required placeholder="Your full name" autocomplete="off">
              </div>
              <div class="form-group">
                <label>Email Address *</label>
                <input type="email" id="reg-email" required placeholder="you@example.com" autocomplete="off">
              </div>
              <div class="form-group">
                <label>Phone Number *</label>
                <input type="tel" id="reg-phone" required placeholder="10-digit mobile number" autocomplete="off">
              </div>
              <div class="form-group">
                <label>Create Password *</label>
                <input type="password" id="reg-password" required minlength="6" placeholder="Minimum 6 characters" autocomplete="new-password">
              </div>
              <button type="submit" class="btn btn-primary btn-block"><i class="fa-solid fa-user-plus"></i> Create NexusStore Account</button>
            </form>
          `}
        </div>
      </div>
    </div>
  `;

    document.getElementById('btn-auth-signout')?.addEventListener('click', () => {
      confirmCustomerLogout(false);
    });

    const authErrBanner = document.getElementById('auth-error-banner');
    const setAuthError = (msg) => {
      if (!authErrBanner) return;
      if (msg) {
        authErrBanner.textContent = msg;
        authErrBanner.classList.remove('hidden');
      } else {
        authErrBanner.textContent = '';
        authErrBanner.classList.add('hidden');
      }
    };

    container.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-auth-tab');
        setAuthError('');
        container.querySelectorAll('[data-auth-tab]').forEach(b => b.classList.toggle('active', b.getAttribute('data-auth-tab') === tab));
        document.getElementById('auth-login-form')?.classList.toggle('hidden', tab !== 'login');
        document.getElementById('auth-register-form')?.classList.toggle('hidden', tab !== 'register');
      });
    });

    document.getElementById('auth-login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const pwd = document.getElementById('login-password').value;
      const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
      const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing In...';
      }

      let result = null;
      try {
        const cloudRes = await cloudApiCall('/api/accounts', {
          method: 'POST',
          body: JSON.stringify({ action: 'login', email, password: pwd })
        });
        if (cloudRes && cloudRes.data && cloudRes.data.configured) {
          if (!cloudRes.ok || !cloudRes.data.ok) {
            result = {
              ok: false,
              reason: cloudRes.data.reason,
              message: cloudRes.data.message || cloudRes.data.error || 'Sign in failed.'
            };
          } else {
            result = { ok: true, account: cloudRes.data.account };
            mergeAccountCacheEntry({ ...result.account, password: pwd });
          }
        } else {
          result = authenticateNexusAccount(email, pwd);
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnHtml;
        }
      }

      if (!result || !result.ok) {
        const errMsg = (result && result.message) || 'Sign in failed. Please check your credentials.';
        setAuthError(errMsg);
        showToast(errMsg, false);
        return;
      }

      setAuthError('');
      const acct = result.account;
      currentUser = {
        loggedIn: true,
        name: acct.name,
        email: acct.email,
        phone: acct.phone || '',
        address: acct.address || '',
        city: acct.city || '',
        state: acct.state || '',
        pin: acct.pin || '',
        role: acct.role,
        onboardingCompleted: Boolean(acct.onboardingCompleted),
        preferredCategories: acct.preferredCategories || ['phones'],
        preferredPayment: acct.preferredPayment || 'Razorpay',
        deliveryPreference: acct.deliveryPreference || 'Standard Free Delivery'
      };
      saveUserSession();
      mergeAccountCacheEntry({ ...currentUser, password: pwd });
      if (isStoreAdminUser()) {
        try {
          localStorage.setItem('nexus_admin_session', JSON.stringify({
            authenticated: true,
            email: STORE_ADMIN_EMAIL,
            pin: ['admin123', '2026', 'bhuvi2026'].includes(pwd) ? pwd : 'admin123',
            loginAt: new Date().toISOString()
          }));
        } catch (err) { }
      }
      pendingPostOnboardingCheckout = false;
      pendingBuyNowProductName = '';
      syncHeaderAccountUI();
      syncCurrentUserOrdersFromCloud();
      navigateToPage('home', {}, { instant: true });
      fireSwal({
        icon: 'success',
        title: `Welcome back, ${currentUser.name}!`,
        timer: 1500,
        showConfirmButton: false,
        returnFocus: false,
        didClose: () => { if (typeof scrollPageToTopInstant === 'function') scrollPageToTopInstant(); }
      }, `Welcome back, ${currentUser.name}!`);
    });

    document.getElementById('auth-register-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const pwd = document.getElementById('reg-password').value;
      const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
      const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creating Account...';
      }

      let result = null;
      try {
        const cloudRes = await cloudApiCall('/api/accounts', {
          method: 'POST',
          body: JSON.stringify({ action: 'register', name, email, phone, password: pwd })
        });
        if (cloudRes && cloudRes.data && cloudRes.data.configured) {
          if (!cloudRes.ok || !cloudRes.data.ok) {
            result = { ok: false, message: cloudRes.data.message || cloudRes.data.error || 'Registration failed.' };
          } else {
            result = { ok: true, account: cloudRes.data.account };
            mergeAccountCacheEntry({ ...result.account, password: pwd });
          }
        } else {
          result = registerNexusAccount({ name, email, phone, password: pwd });
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnHtml;
        }
      }

      if (!result || !result.ok) {
        const regErr = (result && result.message) || 'Registration failed.';
        setAuthError(regErr);
        fireSwal({ icon: 'error', title: 'Registration Failed', text: regErr }, regErr);
        return;
      }

      setAuthError('');
      const acct = result.account;
      currentUser = {
        loggedIn: true,
        name: acct.name,
        email: acct.email,
        phone: acct.phone,
        address: acct.address || '',
        city: acct.city || '',
        state: acct.state || '',
        pin: acct.pin || '',
        role: acct.role,
        onboardingCompleted: false,
        preferredCategories: acct.preferredCategories || ['phones'],
        preferredPayment: acct.preferredPayment || 'Razorpay'
      };
      saveUserSession();
      mergeAccountCacheEntry({ ...currentUser, password: pwd });
      syncHeaderAccountUI();
      navigateToPage('home', {}, { instant: true });
      openFirstTimeOnboardingModal({
        reason: pendingPostOnboardingCheckout ? 'buy-now' : 'onboarding',
        productName: pendingBuyNowProductName
      });
      fireSwal({
        icon: 'success',
        title: 'Account Created!',
        text: 'Complete your shipping address and store preferences below to finish setup.',
        returnFocus: false
      }, `Account created for ${acct.name}! Please complete your store setup.`);
    });
  }

  function renderCheckoutPage(container) {
    if (cart.length === 0) {
      container.innerHTML = `
      <div class="container">
        ${renderPageBreadcrumb('Checkout')}
        <div class="page-card text-center" style="padding:3rem 1.5rem;">
          <i class="fa-solid fa-cart-shopping" style="font-size:3rem;color:var(--text-faint);margin-bottom:0.85rem;"></i>
          <h2>Your Bag Is Empty</h2>
          <p style="color:var(--text-muted);margin:0.4rem 0 1.25rem;">Add electronics or gadgets to proceed with Express Checkout.</p>
          <button type="button" class="btn btn-primary" data-nav-route="home">Browse Catalog</button>
        </div>
      </div>
    `;
      return;
    }

    if (!currentUser || !currentUser.loggedIn) {
      pendingPostOnboardingCheckout = true;
      pendingBuyNowProductName = cart[0]?.name || '';
      container.innerHTML = `
      <div class="container">
        ${renderPageBreadcrumb('Secure Checkout')}
        <div class="page-title-block">
          <h1><i class="fa-solid fa-shield-check" style="color:var(--primary);"></i> Express Checkout</h1>
          <p>Account sign in is required before placing an order.</p>
        </div>
        <div class="page-card text-center" id="guest-account-required-box" style="padding:2.5rem 1.5rem;max-width:620px;margin:0 auto;">
          <i class="fa-solid fa-user-lock" style="font-size:2.8rem;color:var(--primary);margin-bottom:0.85rem;"></i>
          <h2>Create Account or Sign In Required</h2>
          <p style="color:var(--text-muted);margin:0.5rem 0 1.4rem;">Without creating and logging into a NexusStore account, guest shoppers cannot buy or order any item.</p>
          <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-nav-route="register"><i class="fa-solid fa-user-plus"></i> Create Account</button>
            <button type="button" class="btn btn-outline" data-nav-route="login"><i class="fa-solid fa-right-to-bracket"></i> Sign In</button>
          </div>
        </div>
      </div>
    `;
      return;
    }

    const totals = calculateOrderTotals(cart, appliedCoupon);
    if (!totals || totals.subtotal <= 0 || (totals.total <= 0 && totals.discount < totals.subtotal)) {
      fireSwal({
        icon: 'error',
        title: 'Invalid Order Total',
        text: 'Order amount cannot be ₹0 unless fully discounted by a valid promo code.'
      }, 'Order amount cannot be zero.');
      return null;
    }
    const gstLabel = totals.gstRatesUsed.length ? `Estimated GST (${totals.gstRatesUsed.map(r => r + '%').join(' & ')}):` : 'Estimated GST:';
    const accountNeedsOnboarding = !currentUser.onboardingCompleted;
    const savedAddrs = typeof getUserSavedAddresses === 'function' ? getUserSavedAddresses() : [];

    container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('Checkout Simulation')}
      <div class="page-title-block">
        <h1><i class="fa-solid fa-shield-check" style="color:var(--primary);"></i> Express Checkout</h1>
        <p>Complete your delivery details and choose Direct UPI, Online Gateway, or Cash on Delivery.</p>
      </div>

      ${accountNeedsOnboarding ? `
        <div class="guest-checkout-lock-banner" id="guest-checkout-lock-banner">
          <div>
            <strong><i class="fa-solid fa-clipboard-check"></i> Complete Store &amp; Profile Setup</strong>
            <p>Please finish filling your full store preferences, delivery address &amp; payment preference before placing your order.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-open-guest-onboarding">
            <i class="fa-solid fa-pen-to-square"></i> Complete Setup Form
          </button>
        </div>
      ` : ''}

      <div class="checkout-page-grid">
        <div class="page-card">
          <form id="page-checkout-form" autocomplete="off">
            <h4 class="form-section-title"><i class="fa-solid fa-truck"></i> 1. Shipping Address</h4>
            ${savedAddrs.length > 0 ? `
              <div class="checkout-saved-addresses" id="checkout-saved-addresses">
                ${savedAddrs.map(a => `
                  <button type="button" class="checkout-addr-chip ${a.isDefault ? 'active' : ''}" data-pick-addr="${a.id}">
                    <i class="fa-solid fa-location-dot"></i> ${a.label || a.city} — ${a.address.slice(0, 22)}${a.address.length > 22 ? '...' : ''}
                  </button>
                `).join('')}
              </div>
            ` : ''}
            <div class="form-row">
              <div class="form-group">
                <label>Full Name *</label>
                <input type="text" id="p-ship-name" value="${currentUser.name || ''}" placeholder="Enter your full name" autocomplete="off" required>
              </div>
              <div class="form-group">
                <label>Phone Number *</label>
                <input type="tel" id="p-ship-phone" value="${currentUser.phone || ''}" placeholder="10-digit mobile number" autocomplete="off" required>
              </div>
            </div>
            <div class="form-group">
              <label>Street Address *</label>
              <input type="text" id="p-ship-address" value="${currentUser.address || ''}" placeholder="House No., Street, Landmark" autocomplete="off" required>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>City *</label>
                <input type="text" id="p-ship-city" value="${currentUser.city || ''}" placeholder="City" autocomplete="off" required>
              </div>
              <div class="form-group">
                <label>State *</label>
                <input type="text" id="p-ship-state" value="${currentUser.state || ''}" placeholder="State" autocomplete="off" required>
              </div>
              <div class="form-group">
                <label>PIN Code *</label>
                <input type="text" id="p-ship-pin" value="${currentUser.pin || ''}" placeholder="6-digit PIN" autocomplete="off" required maxlength="6">
              </div>
            </div>

            <h4 class="form-section-title" style="margin-top:1.25rem;"><i class="fa-solid fa-credit-card"></i> 2. Payment Method</h4>
            <div class="checkout-gateway-banner ${getCheckoutGatewayBannerState().cls}" id="checkout-gateway-status">
              ${getCheckoutGatewayBannerState().html}
            </div>
            <div class="payment-options" id="page-payment-options">
              <label class="pay-option ${(currentUser.preferredPayment || 'Razorpay') !== 'COD' ? 'active' : ''}">
                <input type="radio" name="page-pay-method" value="Razorpay:upi" ${(currentUser.preferredPayment || 'Razorpay') !== 'COD' ? 'checked' : ''}>
                <div class="pay-info">
                  <strong><i class="fa-solid fa-qrcode"></i> UPI (Google Pay, PhonePe, Paytm, BHIM) <span class="pay-method-tag">Recommended</span></strong>
                  <span>Instant UPI ID or QR verification with zero extra charges</span>
                </div>
              </label>
              <label class="pay-option">
                <input type="radio" name="page-pay-method" value="Razorpay:card">
                <div class="pay-info">
                  <strong><i class="fa-regular fa-credit-card"></i> Credit / Debit / ATM Card</strong>
                  <span>Visa, Mastercard, RuPay &amp; American Express</span>
                </div>
              </label>
              <label class="pay-option">
                <input type="radio" name="page-pay-method" value="Razorpay:netbanking">
                <div class="pay-info">
                  <strong><i class="fa-solid fa-building-columns"></i> NetBanking</strong>
                  <span>HDFC, SBI, ICICI, Axis, Kotak &amp; 50+ Indian Banks</span>
                </div>
              </label>
              <label class="pay-option">
                <input type="radio" name="page-pay-method" value="Razorpay:wallet">
                <div class="pay-info">
                  <strong><i class="fa-solid fa-wallet"></i> Wallets &amp; No-Cost EMI</strong>
                  <span>Amazon Pay, PhonePe Wallet, Paytm Wallet &amp; EMI</span>
                </div>
              </label>
              <label class="pay-option ${currentUser.preferredPayment === 'COD' ? 'active' : ''}">
                <input type="radio" name="page-pay-method" value="COD" ${currentUser.preferredPayment === 'COD' ? 'checked' : ''}>
                <div class="pay-info">
                  <strong><i class="fa-solid fa-hand-holding-dollar"></i> Cash on Delivery (COD) / Pay on Delivery</strong>
                  <span>Pay via Cash or UPI QR when package arrives at your door</span>
                </div>
              </label>
            </div>

            <button type="submit" class="btn btn-primary btn-block" id="btn-page-place-order" style="margin-top:1.25rem;">
              <i class="fa-solid fa-lock"></i> Pay &amp; Place Order (${formatINR(totals.total)})
            </button>
          </form>
        </div>

        <aside class="checkout-summary-card">
          <h3>Order Summary (${cart.reduce((a, i) => a + i.qty, 0)} Items)</h3>
          <div class="checkout-items-list">
            ${cart.map(it => {
      const prod = PRODUCTS.find(p => p.id === it.id) || PRODUCTS[0];
      const img = resolveProductVariantImage(prod, it.color, it.storage);
      return `
                <div class="checkout-mini-item">
                  <img src="${img}" alt="${prod.name}" class="checkout-mini-thumb">
                  <div style="flex:1;min-width:0;">
                    <strong style="display:block;font-size:0.86rem;">${prod.name}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted);">${[it.storage, it.color, `Qty ${it.qty}`].filter(Boolean).join(' • ')}</span>
                  </div>
                  <strong style="font-size:0.88rem;">${formatINR((it.unitPrice || prod.price) * it.qty)}</strong>
                </div>
              `;
    }).join('')}
          </div>

          <div class="cart-delivery-bar" style="margin-bottom:0.75rem;">
            <i class="fa-regular fa-calendar-check"></i>
            <span>Estimated Delivery: <strong>${getEstimatedDeliveryWindow()}</strong></span>
          </div>

          ${totals.totalSavings > 0 ? `
            <div class="cart-savings-banner" style="margin-bottom:0.85rem;">
              <i class="fa-solid fa-piggy-bank"></i>
              <span>Total Savings: ${formatINR(totals.totalSavings)}</span>
            </div>
          ` : ''}

          <div class="coupon-box">
            <input type="text" id="page-coupon-input" placeholder="Enter Promo Code">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-page-apply-coupon">Apply</button>
          </div>
          ${totals.discount > 0 && appliedCoupon ? `
            <div class="coupon-tag">
              <span><i class="fa-solid fa-check"></i> Code <strong>${appliedCoupon}</strong> Applied</span>
              <button type="button" id="btn-page-remove-coupon" title="Remove Coupon">&times;</button>
            </div>
          ` : ''}
          <div class="cart-offers-box" id="checkout-offers-box">
            ${buildAvailableOffersMarkup(totals.subtotal)}
          </div>

          <div class="cart-summary-breakdown">
            <div class="summary-line"><span>Subtotal:</span><span>${formatINR(totals.subtotal)}</span></div>
            ${totals.discount > 0 ? `<div class="summary-line" style="color:#10b981;"><span>Coupon Discount${appliedCoupon ? ` (${appliedCoupon})` : ''}:</span><span>-${formatINR(totals.discount)}</span></div>` : ''}
            <div class="summary-line"><span>Shipping:</span><span>${totals.shippingFree ? 'FREE' : formatINR(totals.shipping)}</span></div>
            <div class="summary-line"><span>${gstLabel}</span><span>${formatINR(totals.gst)}</span></div>
            <div class="summary-total-line"><span>Total Payable:</span><strong>${formatINR(totals.total)}</strong></div>
          </div>
        </aside>
      </div>
    </div>
  `;

    container.querySelectorAll('#page-payment-options .pay-option').forEach(opt => {
      opt.addEventListener('click', () => {
        container.querySelectorAll('#page-payment-options .pay-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
      });
    });

    document.getElementById('btn-page-apply-coupon')?.addEventListener('click', () => {
      const pInput = document.getElementById('page-coupon-input');
      const drawerInput = document.getElementById('coupon-input');
      if (pInput && drawerInput) {
        drawerInput.value = pInput.value;
        applyCouponCode();
        renderCheckoutPage(container);
      }
    });

    document.getElementById('btn-page-remove-coupon')?.addEventListener('click', () => {
      removeCouponCode();
      renderCheckoutPage(container);
    });

    document.getElementById('checkout-offers-box')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-apply-coupon]');
      if (!btn) return;
      quickApplyCouponCode(btn.getAttribute('data-quick-apply-coupon'));
      renderCheckoutPage(container);
    });

    document.getElementById('checkout-saved-addresses')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-addr]');
      if (!btn) return;
      const addrId = btn.getAttribute('data-pick-addr');
      const picked = getUserSavedAddresses().find(a => a.id === addrId);
      if (!picked) return;
      container.querySelectorAll('.checkout-addr-chip').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      if (document.getElementById('p-ship-name')) document.getElementById('p-ship-name').value = picked.name || currentUser.name || '';
      if (document.getElementById('p-ship-phone')) document.getElementById('p-ship-phone').value = picked.phone || currentUser.phone || '';
      if (document.getElementById('p-ship-address')) document.getElementById('p-ship-address').value = picked.address || '';
      if (document.getElementById('p-ship-city')) document.getElementById('p-ship-city').value = picked.city || '';
      if (document.getElementById('p-ship-state')) document.getElementById('p-ship-state').value = picked.state || '';
      if (document.getElementById('p-ship-pin')) document.getElementById('p-ship-pin').value = picked.pin || '';
      showToast(`Loaded "${picked.label || 'Saved'}" delivery address.`);
    });

    document.getElementById('btn-open-guest-onboarding')?.addEventListener('click', () => {
      pendingPostOnboardingCheckout = true;
      pendingBuyNowProductName = cart[0]?.name || '';
      openFirstTimeOnboardingModal({ reason: 'checkout', productName: pendingBuyNowProductName });
    });

    document.getElementById('page-checkout-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!requireLoggedInAccountForOrder(cart[0]?.name || '')) {
        fireSwal({
          icon: 'warning',
          title: 'Create Account or Sign In Required',
          text: 'Without creating and logging into an account, you cannot buy any item on NexusStore.'
        }, 'Please create an account or sign in before ordering.');
        return;
      }
      const acctActive = await syncCurrentUserAccountStatusFromCloud();
      if (!acctActive) return;
  const payload = {
    name: document.getElementById('p-ship-name').value,
    phone: document.getElementById('p-ship-phone').value,
    address: document.getElementById('p-ship-address').value,
    city: document.getElementById('p-ship-city').value,
    state: document.getElementById('p-ship-state').value,
    pin: document.getElementById('p-ship-pin').value,
    payMethod: document.querySelector('input[name="page-pay-method"]:checked')?.value || 'Razorpay'
  };

  if (String(payload.payMethod || '').startsWith('Razorpay')) {
    initiateRazorpayCheckout(payload);
  } else {
    const ord = completeOrderSubmission(payload);
    if (ord) {
      fireSwal({
        icon: 'success',
        title: 'Order Confirmed (COD)!',
        html: `Order <strong>#${ord.orderId}</strong> has been placed cleanly. Payable on delivery: <strong>${formatINR(ord.total)}</strong>.`
      }, `Order #${ord.orderId} placed successfully!`);
    }
  }
});
  syncPaymentGatewayStatus();
}

function renderPaymentSuccessPage(container, orderIdParam) {
  const orders = getCurrentUserOrders();
  const order = orders.find(o => o.orderId === (orderIdParam || lastPlacedOrderId)) || orders[0];
  if (!order) {
    navigateToPage('home');
    return;
  }

  const isCodOrder = order.payMethod === 'COD';
  const payBadgeLabel = isCodOrder
    ? 'Pay on Delivery'
    : (order.paymentVerified
      ? 'Verified Payment'
      : (order.paymentStatus || 'Awaiting Merchant UTR Verification'));

  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb(`Order Confirmation #${order.orderId}`)}
      <div class="payment-success-card text-center">
        <div class="success-icon-wrap" style="margin:0 auto 1rem;"><i class="fa-solid fa-circle-check"></i></div>
        <h1 style="font-size:clamp(1.6rem,3vw,2.1rem);margin-bottom:0.4rem;">${order.paymentVerified ? 'Payment &amp; Order Confirmed!' : 'Order Placed Successfully!'}</h1>
        <p style="color:var(--text-muted);margin-bottom:1.5rem;">${order.paymentVerified ? 'Your online payment is verified and confirmed.' : (isCodOrder ? 'Pay via Cash or UPI QR when your package is delivered.' : 'Your UPI UTR reference is recorded for merchant verification.')} (${payBadgeLabel})</p>

        <div class="order-receipt-box" style="text-align:left;">
          <div class="receipt-line"><span>Order ID:</span><strong>#${order.orderId}</strong></div>
          <div class="receipt-line"><span>Reference ID:</span><strong>${order.transactionId || ('REF-' + order.orderId)}</strong></div>
          <div class="receipt-line"><span>Order Date &amp; Time:</span><strong>${formatOrderTimestamp(order)}</strong></div>
          <div class="receipt-line"><span>Payment Mode:</span><strong>${order.payMethod} (${payBadgeLabel})</strong></div>
          <div class="receipt-line"><span>Deliver To:</span><strong>${order.name} — ${order.address}</strong></div>
          <div class="receipt-line"><span>Estimated Delivery:</span><strong>${order.estimatedDelivery}</strong></div>
          <div class="receipt-line"><span>Subtotal:</span><span>${formatINR(order.subtotal)}</span></div>
          ${order.discount > 0 ? `<div class="receipt-line" style="color:#15803d;"><span>Coupon Discount:</span><strong>-${formatINR(order.discount)}</strong></div>` : ''}
          <div class="receipt-line"><span>Shipping:</span><strong>${order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</strong></div>
          <div class="receipt-line"><span>Estimated GST:</span><span>${formatINR(order.gst)}</span></div>
          <div class="receipt-line" style="border-top:1px solid var(--border-color);padding-top:0.5rem;margin-top:0.35rem;">
            <span><strong>Total Paid:</strong></span>
            <strong class="highlight-price">${formatINR(order.total)}</strong>
          </div>
        </div>

        <div class="payment-success-actions">
          <button type="button" class="btn btn-primary" id="btn-ps-track"><i class="fa-solid fa-route"></i> Track Order</button>
          <button type="button" class="btn btn-secondary" id="btn-ps-invoice"><i class="fa-solid fa-file-arrow-down"></i> Download Invoice</button>
          <button type="button" class="btn btn-outline" data-nav-route="home"><i class="fa-solid fa-bag-shopping"></i> Continue Shopping</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-ps-track')?.addEventListener('click', () => navigateToPage('track-order', { id: order.orderId }));
  document.getElementById('btn-ps-invoice')?.addEventListener('click', () => downloadOrderInvoice(order.orderId));
}

const SAVED_ADDRESSES_KEY = 'nexus_saved_addresses';

function getAddressOwnerKey() {
  return (currentUser && currentUser.loggedIn && currentUser.email)
    ? String(currentUser.email).trim().toLowerCase()
    : 'guest';
}

function getAllSavedAddressesMap() {
  try {
    const raw = localStorage.getItem(SAVED_ADDRESSES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    }
  } catch (e) { }
  return {};
}

function getUserSavedAddresses() {
  const key = getAddressOwnerKey();
  const map = getAllSavedAddressesMap();
  let list = Array.isArray(map[key]) ? map[key] : [];
  if (list.length === 0 && currentUser && currentUser.loggedIn && currentUser.address && currentUser.city) {
    list = [{
      id: 'addr-default',
      label: 'Primary Home',
      name: currentUser.name || '',
      phone: currentUser.phone || '',
      address: currentUser.address || '',
      city: currentUser.city || '',
      state: currentUser.state || '',
      pin: currentUser.pin || '',
      isDefault: true
    }];
    saveUserSavedAddresses(list);
  }
  return list;
}

function saveUserSavedAddresses(list) {
  const map = getAllSavedAddressesMap();
  map[getAddressOwnerKey()] = Array.isArray(list) ? list : [];
  try { localStorage.setItem(SAVED_ADDRESSES_KEY, JSON.stringify(map)); } catch (e) { }
}

function addSavedDeliveryAddress(entry) {
  const list = getUserSavedAddresses();
  const id = 'addr-' + Date.now();
  const makeDefault = list.length === 0 || Boolean(entry.isDefault);
  const next = list.map(a => makeDefault ? { ...a, isDefault: false } : a);
  next.push({
    id,
    label: String(entry.label || 'Saved Address').trim(),
    name: String(entry.name || currentUser.name || '').trim(),
    phone: String(entry.phone || currentUser.phone || '').trim(),
    address: String(entry.address || '').trim(),
    city: String(entry.city || '').trim(),
    state: String(entry.state || '').trim(),
    pin: String(entry.pin || '').trim(),
    isDefault: makeDefault
  });
  saveUserSavedAddresses(next);
  return next;
}

function setDefaultDeliveryAddress(addrId) {
  const list = getUserSavedAddresses();
  const target = list.find(a => a.id === addrId);
  if (!target) return;
  const next = list.map(a => ({ ...a, isDefault: a.id === addrId }));
  saveUserSavedAddresses(next);
  if (currentUser && currentUser.loggedIn) {
    currentUser = {
      ...currentUser,
      address: target.address || currentUser.address,
      city: target.city || currentUser.city,
      state: target.state || currentUser.state,
      pin: target.pin || currentUser.pin
    };
    saveUserSession();
  }
}

function deleteSavedDeliveryAddress(addrId) {
  let list = getUserSavedAddresses().filter(a => a.id !== addrId);
  if (list.length > 0 && !list.some(a => a.isDefault)) {
    list[0] = { ...list[0], isDefault: true };
  }
  saveUserSavedAddresses(list);
}

function renderProfilePage(container) {
  const orders = getCurrentUserOrders();
  const isLogged = Boolean(currentUser && currentUser.loggedIn);
  const savedAddresses = isLogged ? getUserSavedAddresses() : [];
  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('My Profile')}
      <div class="page-title-block">
        <h1>My Profile &amp; Account</h1>
        <p>Manage your personal details, default delivery address, and quick store shortcuts.</p>
      </div>

      ${!isLogged ? `
        <div class="page-card text-center" style="padding:3rem 1.5rem;max-width:560px;margin:0 auto;">
          <i class="fa-solid fa-user-lock" style="font-size:2.75rem;color:var(--primary);margin-bottom:0.85rem;"></i>
          <h2>Account Sign In Required</h2>
          <p style="color:var(--text-muted);margin:0.45rem 0 1.4rem;">Please create an account first or sign in with your registered email to access profile settings.</p>
          <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-nav-route="login"><i class="fa-solid fa-right-to-bracket"></i> Sign In</button>
            <button type="button" class="btn btn-outline" data-nav-route="register"><i class="fa-solid fa-user-plus"></i> Create Account</button>
          </div>
        </div>
      ` : `
        <div class="profile-stats-row">
          <div class="profile-stat-box"><strong>${orders.length}</strong><span>Total Orders Placed</span></div>
          <div class="profile-stat-box"><strong>${wishlist.size}</strong><span>Wishlist Items Saved</span></div>
          <div class="profile-stat-box"><strong>${(getManagedCoupons().find(c => c.active !== false)?.code) || 'INSIDER'}</strong><span>${(getManagedCoupons().find(c => c.active !== false)) ? `Active Promo (${getManagedCoupons().find(c => c.active !== false).discountPct}% OFF)` : 'NexusStore Member'}</span></div>
        </div>

        <div class="profile-page-grid">
          <div class="page-card">
            <h3 style="margin-bottom:1rem;">Account Information</h3>
            <form id="profile-save-form" autocomplete="off">
              <div class="form-group">
                <label>Full Name</label>
                <input type="text" id="prof-name" value="${currentUser.name || ''}" autocomplete="off" required>
              </div>
              <div class="form-group">
                <label>Email Address (Registered)</label>
                <input type="email" id="prof-email" value="${currentUser.email || ''}" autocomplete="off" readonly>
              </div>
              <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" id="prof-phone" value="${currentUser.phone || ''}" autocomplete="off" required>
              </div>
              <div class="form-group">
                <label>Default Street Address</label>
                <input type="text" id="prof-address" value="${currentUser.address || ''}" autocomplete="off" required>
              </div>
              <div class="form-row">
                <div class="form-group"><label>City</label><input type="text" id="prof-city" value="${currentUser.city || ''}" autocomplete="off" required></div>
                <div class="form-group"><label>PIN</label><input type="text" id="prof-pin" value="${currentUser.pin || ''}" autocomplete="off" required></div>
              </div>
              <button type="submit" class="btn btn-primary btn-block"><i class="fa-solid fa-floppy-disk"></i> Save Profile Changes</button>
            </form>
          </div>

          <div class="page-card" style="display:flex;flex-direction:column;gap:0.85rem;">
            <h3>Quick Account Actions</h3>
            <button type="button" class="btn btn-outline btn-block" id="btn-prof-orders"><i class="fa-solid fa-box-open"></i> View Order History (${orders.length})</button>
            <button type="button" class="btn btn-outline btn-block" data-nav-route="track-order"><i class="fa-solid fa-route"></i> Track an Order</button>
            <button type="button" class="btn btn-outline btn-block" data-nav-route="wishlist"><i class="fa-regular fa-heart"></i> View Saved Wishlist (${wishlist.size})</button>
            <button type="button" class="btn btn-secondary btn-block" id="btn-profile-signout"><i class="fa-solid fa-right-from-bracket"></i> Sign Out</button>
          </div>
        </div>

        <div class="page-card" style="margin-top:1.5rem;" id="profile-addresses-section">
          <h3><i class="fa-solid fa-location-dot" style="color:var(--primary);"></i> Saved Delivery Addresses (${savedAddresses.length})</h3>
          <div class="saved-addresses-grid" id="profile-addresses-list">
            ${savedAddresses.length === 0 ? `<p style="color:var(--text-muted);font-size:0.86rem;">No saved addresses yet. Add one below.</p>` : savedAddresses.map(a => `
              <div class="saved-address-card ${a.isDefault ? 'is-default' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${a.label || 'Address'}</strong>
                  ${a.isDefault ? '<span class="stock-pill in"><span class="stock-dot"></span>Default</span>' : ''}
                </div>
                <div style="font-size:0.84rem;color:var(--text-main);">${a.name} • ${a.phone}</div>
                <div style="font-size:0.82rem;color:var(--text-muted);">${a.address}, ${a.city}, ${a.state} - ${a.pin}</div>
                <div class="saved-address-actions">
                  ${!a.isDefault ? `<button type="button" class="btn btn-outline btn-sm" data-addr-default="${a.id}">Set Default</button>` : ''}
                  <button type="button" class="btn btn-outline btn-sm btn-order-cancel" data-addr-del="${a.id}">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>

          <h4 style="margin-bottom:0.65rem;">Add New Delivery Address</h4>
          <form id="profile-add-address-form" autocomplete="off">
            <div class="form-row">
              <div class="form-group"><label>Label (Home / Office) *</label><input type="text" id="new-addr-label" placeholder="e.g. Office" required></div>
              <div class="form-group"><label>Recipient Name *</label><input type="text" id="new-addr-name" value="${currentUser.name || ''}" required></div>
              <div class="form-group"><label>Phone *</label><input type="tel" id="new-addr-phone" value="${currentUser.phone || ''}" required></div>
            </div>
            <div class="form-group"><label>Street Address *</label><input type="text" id="new-addr-line" placeholder="House No., Street, Landmark" required></div>
            <div class="form-row">
              <div class="form-group"><label>City *</label><input type="text" id="new-addr-city" required></div>
              <div class="form-group"><label>State *</label><input type="text" id="new-addr-state" required></div>
              <div class="form-group"><label>PIN *</label><input type="text" id="new-addr-pin" maxlength="6" required></div>
            </div>
            <button type="submit" class="btn btn-primary btn-sm"><i class="fa-solid fa-plus"></i> Save New Address</button>
          </form>
        </div>
      `}
    </div>
  `;

  document.getElementById('profile-addresses-list')?.addEventListener('click', (e) => {
    const defBtn = e.target.closest('[data-addr-default]');
    if (defBtn) {
      setDefaultDeliveryAddress(defBtn.getAttribute('data-addr-default'));
      showToast('Default delivery address updated!');
      renderProfilePage(container);
      return;
    }
    const delBtn = e.target.closest('[data-addr-del]');
    if (delBtn) {
      deleteSavedDeliveryAddress(delBtn.getAttribute('data-addr-del'));
      showToast('Address removed.');
      renderProfilePage(container);
    }
  });

  document.getElementById('profile-add-address-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    addSavedDeliveryAddress({
      label: document.getElementById('new-addr-label')?.value,
      name: document.getElementById('new-addr-name')?.value,
      phone: document.getElementById('new-addr-phone')?.value,
      address: document.getElementById('new-addr-line')?.value,
      city: document.getElementById('new-addr-city')?.value,
      state: document.getElementById('new-addr-state')?.value,
      pin: document.getElementById('new-addr-pin')?.value
    });
    showToast('New delivery address added!');
    renderProfilePage(container);
  });

  document.getElementById('btn-prof-orders')?.addEventListener('click', openOrders);
  document.getElementById('btn-profile-signout')?.addEventListener('click', () => {
    confirmCustomerLogout(true);
  });
  document.getElementById('profile-save-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentUser || !currentUser.loggedIn) {
      showToast('Please sign in first.', false);
      navigateToPage('login');
      return;
    }
    const updatedName = document.getElementById('prof-name').value.trim();
    const updatedPhone = document.getElementById('prof-phone').value.trim();
    const updatedAddress = document.getElementById('prof-address').value.trim();
    const updatedCity = document.getElementById('prof-city').value.trim();
    const updatedPin = document.getElementById('prof-pin').value.trim();

    currentUser = {
      ...currentUser,
      name: updatedName,
      phone: updatedPhone,
      address: updatedAddress,
      city: updatedCity,
      pin: updatedPin
    };
    const accounts = getRegisteredAccounts().map(a =>
      String(a.email || '').trim().toLowerCase() === String(currentUser.email || '').trim().toLowerCase()
        ? { ...a, name: updatedName, phone: updatedPhone, address: updatedAddress, city: updatedCity, pin: updatedPin }
        : a
    );
    saveRegisteredAccounts(accounts);
    saveUserSession();
    pushAccountProfileToCloud(currentUser);
    syncHeaderAccountUI();
    showToast('Profile details saved successfully!');
  });
}

function renderWishlistPage(container) {
  const savedItems = Array.from(wishlist).map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('Wishlist')}
      <div class="section-header-row">
        <div>
          <h1 class="catalog-title">Saved Wishlist (${savedItems.length})</h1>
          <p class="catalog-subtitle">Keep track of favorite tech items before moving them to your bag.</p>
        </div>
        ${savedItems.length > 0 ? `<button type="button" class="btn btn-primary btn-sm" id="btn-wishlist-move-all"><i class="fa-solid fa-cart-plus"></i> Move All to Cart</button>` : ''}
      </div>

      ${savedItems.length === 0 ? `
        <div class="page-card text-center" style="padding:3.5rem 1.5rem;">
          <i class="fa-regular fa-heart" style="font-size:3rem;color:var(--text-faint);margin-bottom:0.85rem;"></i>
          <h3>Your Wishlist Is Empty</h3>
          <p style="color:var(--text-muted);margin:0.4rem 0 1.25rem;">Tap the heart button on any product card to save items for later.</p>
          <button type="button" class="btn btn-primary" data-nav-route="home">Explore Tech Catalog</button>
        </div>
      ` : `
        <div class="products-grid">
          ${savedItems.map(buildProductCardMarkup).join('')}
        </div>
      `}
    </div>
  `;

  document.getElementById('btn-wishlist-move-all')?.addEventListener('click', () => {
    savedItems.forEach(p => addToCart(p.id, 1));
    showToast(`Added ${savedItems.length} wishlist item(s) to cart!`);
    openCart();
  });
}

function renderOrderTrackingPage(container, targetOrderId = null) {
  const orders = getCurrentUserOrders();
  const activeOrder = orders.find(o => o.orderId === targetOrderId) || orders[0];

  const renderTrackingResultHtml = (ord) => {
    if (!ord) {
      if (!currentUser || !currentUser.loggedIn) {
        return `<div class="page-card text-center" style="padding:2rem;"><p style="color:var(--text-muted);margin-bottom:1rem;">Sign in to track orders booked in your NexusStore account.</p><button type="button" class="btn btn-primary btn-sm" data-nav-route="login">Sign In</button></div>`;
      }
      return `<div class="page-card text-center"><p style="color:var(--text-muted);">No matching order found in your account history.</p></div>`;
    }
    const activeIdx = Math.min(ORDER_TIMELINE_STEPS.length - 1, Math.max(0, ord.trackingStep));
    const lowerSt = String(ord.status || '').toLowerCase();
    const isCancelled = lowerSt.includes('cancel');
    const isReturned = lowerSt.includes('return');
    const isDelivered = !isCancelled && !isReturned && activeIdx === ORDER_TIMELINE_STEPS.length - 1;
    const pillCls = isCancelled ? 'cancelled' : (isReturned ? 'returned' : (isDelivered ? 'delivered' : 'active'));
    const actorTag = ord.placedBy === 'admin'
      ? '<span class="order-actor-tag admin"><i class="fa-solid fa-user-shield"></i> Order by Admin</span>'
      : '<span class="order-actor-tag user"><i class="fa-regular fa-user"></i> Order by User</span>';
    const awbCode = `NXS-${ord.orderId.replace(/\D/g, '') || '84920'}IN`;

    const timelineHtml = ORDER_TIMELINE_STEPS.map((step, idx) => {
      const cls = isCancelled
        ? ''
        : (idx < activeIdx || (isDelivered && idx === activeIdx)
          ? 'completed'
          : idx === activeIdx
            ? 'active'
            : '');
      return `
        <div class="timeline-step ${cls}" data-step="${step.key}">
          <div class="timeline-dot"><i class="fa-solid ${cls === 'completed' ? 'fa-check' : step.icon}"></i></div>
          <span class="timeline-label">${step.label}</span>
        </div>
      `;
    }).join('');

    const checkpoints = ORDER_TIMELINE_STEPS.slice(0, activeIdx + 1).map((step, idx) => `
      <div class="tracking-log-row">
        <span><i class="fa-solid fa-circle-check" style="color:#10b981;"></i> <strong>${step.label}</strong></span>
        <span>${idx === 0 ? formatOrderTimestamp(ord) : (idx === activeIdx && isDelivered ? ord.estimatedDelivery : 'NexusStore Express Logistics')}</span>
      </div>
    `).reverse().join('') + (isCancelled ? `
      <div class="tracking-log-row">
        <span><i class="fa-solid fa-ban" style="color:#dc2626;"></i> <strong>${ord.cancelledBy === 'admin' ? 'Cancelled by Admin' : 'Cancelled by User'}</strong></span>
        <span>${ord.cancelReason || 'Order cancelled'}</span>
      </div>
    ` : '');

    return `
      <div class="page-card" style="display:flex;flex-direction:column;gap:1.25rem;">
        <div class="order-hero-box">
          <div>
            <h4>Order #${ord.orderId}</h4>
            <div class="order-hero-meta">
              <span>Ordered: <strong>${formatOrderTimestamp(ord)}</strong></span>
              <span>Delivery: <strong>${ord.estimatedDelivery}</strong></span>
              <span>Ship To: <strong>${ord.address}</strong></span>
              ${actorTag}
            </div>
          </div>
          <span class="order-status-pill ${pillCls}">${ord.status}</span>
        </div>

        <div class="order-tracking-box highlighted">
          <div class="order-tracking-header">
            <h5><i class="fa-solid fa-route"></i> Live Shipment Timeline</h5>
            <span class="tracking-awb-tag">AWB: ${awbCode}</span>
          </div>
          <div class="order-timeline">${timelineHtml}</div>
          <div class="tracking-checkpoints">${checkpoints}</div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.75rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-track-download-inv" data-oid="${ord.orderId}"><i class="fa-solid fa-file-arrow-down"></i> Download Invoice</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-track-all-orders"><i class="fa-solid fa-box-archive"></i> View All Orders</button>
        </div>
      </div>
    `;
  };

  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('Order Tracking')}
      <div class="page-title-block">
        <h1><i class="fa-solid fa-route" style="color:var(--primary);"></i> Track Your Order</h1>
        <p>Enter your NexusStore Order ID or select one of your recent orders below.</p>
      </div>

      <form class="track-lookup-bar" id="track-lookup-form">
        <input type="text" id="track-order-input" placeholder="Enter Order ID (e.g. ORD-84920)" value="${activeOrder ? activeOrder.orderId : ''}">
        <button type="submit" class="btn btn-primary"><i class="fa-solid fa-magnifying-glass"></i> Track Order</button>
      </form>

      <div class="track-quick-chips">
        <span style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">Recent Orders:</span>
        ${orders.map(o => `<button type="button" class="track-chip-btn ${activeOrder && o.orderId === activeOrder.orderId ? 'active' : ''}" data-pick-order="${o.orderId}">#${o.orderId}</button>`).join('')}
      </div>

      <div id="track-result-slot">${renderTrackingResultHtml(activeOrder)}</div>
    </div>
  `;

  const bindTrackActions = () => {
    document.getElementById('btn-track-download-inv')?.addEventListener('click', (e) => {
      downloadOrderInvoice(e.currentTarget.getAttribute('data-oid'));
    });
    document.getElementById('btn-track-all-orders')?.addEventListener('click', openOrders);
  };
  bindTrackActions();

  container.querySelectorAll('[data-pick-order]').forEach(btn => {
    btn.addEventListener('click', () => renderOrderTrackingPage(container, btn.getAttribute('data-pick-order')));
  });

  document.getElementById('track-lookup-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = (document.getElementById('track-order-input').value || '').trim().replace(/^#/, '').toUpperCase();
    const found = orders.find(o => o.orderId.toUpperCase() === raw);
    const slot = document.getElementById('track-result-slot');
    if (slot) slot.innerHTML = renderTrackingResultHtml(found);
    bindTrackActions();
    if (!found) showToast(`Order #${raw} not found in order history.`, false);
  });
}

function renderContactPage(container) {
  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('Contact Us')}
      <div class="page-title-block">
        <h1>Contact NexusStore Support</h1>
        <p>Questions about specifications, shipping timelines, or promo codes? Reach out anytime.</p>
      </div>
      <div class="contact-page-grid">
        <div class="page-card" style="display:flex;flex-direction:column;gap:1rem;">
          <h3>Customer Care Details</h3>
          <div class="order-info-panel">
            <h5><i class="fa-solid fa-envelope"></i> Email Support</h5>
            <p><a href="mailto:rathorebhuvi52@gmail.com">rathorebhuvi52@gmail.com</a></p>
          </div>
          <div class="order-info-panel">
            <h5><i class="fa-solid fa-phone"></i> Phone Helpline</h5>
            <p><a href="tel:+917999510832">+91 7999510832</a></p>
            <p class="order-info-sub">Mon – Sat: 9:00 AM – 8:00 PM IST</p>
          </div>
          <div class="order-info-panel">
            <h5><i class="fa-solid fa-location-dot"></i> Office Location</h5>
            <p>Gwalior, Madhya Pradesh, India</p>
          </div>
        </div>
        <div class="page-card">
          <h3 style="margin-bottom:1rem;">Send Us a Message</h3>
          <form id="contact-support-form">
            <div class="form-row">
              <div class="form-group"><label>Your Name *</label><input type="text" id="contact-name" value="${currentUser.name || ''}" required></div>
              <div class="form-group"><label>Email Address *</label><input type="email" id="contact-email" value="${currentUser.email || ''}" required></div>
            </div>
            <div class="form-group"><label>Order ID (Optional)</label><input type="text" id="contact-order" placeholder="e.g. ORD-84920"></div>
            <div class="form-group">
              <label>Message *</label>
              <textarea id="contact-msg" rows="4" required placeholder="How can we help?" style="width:100%;padding:0.65rem 0.9rem;border:1px solid var(--border-color);border-radius:var(--radius-sm);font-family:inherit;"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block"><i class="fa-solid fa-paper-plane"></i> Submit Inquiry</button>
          </form>
        </div>
      </div>
    </div>
  `;

  document.getElementById('contact-support-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ticketId = 'TKT-' + Math.floor(1000 + Math.random() * 9000);
    showToast(`Message received! Ticket #${ticketId} created.`);
    e.target.reset();
  });
}

function renderAboutPage(container) {
  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('About Us')}
      <div class="page-card">
        <div class="page-title-block">
          <span class="section-eyebrow"><i class="fa-solid fa-bag-shopping"></i> Our Story</span>
          <h1>Discover Quality Tech at NexusStore</h1>
          <p>Engineered by Bhuvi Rathore to deliver a fast, transparent, full-featured electronics storefront with authentic Indian MRP &amp; GST pricing.</p>
        </div>
        <div class="about-metrics-grid">
          <div class="profile-stat-box"><strong>19+</strong><span>Curated Flagship Products</span></div>
          <div class="profile-stat-box"><strong>100%</strong><span>Sealed Brand Warranty</span></div>
          <div class="profile-stat-box"><strong>2–3 Days</strong><span>Nationwide Express Shipping</span></div>
          <div class="profile-stat-box"><strong>30 Days</strong><span>Easy Return Policy</span></div>
        </div>
        <div class="legal-section-block">
          <h3>Why Customers Choose NexusStore</h3>
          <p>Every item features interactive variant selectors (capacity and finish), transparent pre-tax &amp; GST (18% / 28%) invoice computation, real-time cart discount calculations, and end-to-end 6-stage order tracking.</p>
        </div>
        <div style="margin-top:1.25rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-nav-route="home">Shop Catalog</button>
          <button type="button" class="btn btn-outline" data-nav-route="contact">Contact Support</button>
        </div>
      </div>
    </div>
  `;
}

function renderPolicyPage(container, policyKey) {
  const data = POLICY_PAGE_DATA[policyKey];
  if (!data) {
    navigateToPage('home');
    return;
  }
  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb(data.title)}
      <div class="legal-page-card">
        <div class="page-title-block">
          <span class="section-eyebrow">${data.updated}</span>
          <h1>${data.title}</h1>
          <p>${data.subtitle}</p>
        </div>
        ${data.sections.map(sec => `
          <div class="legal-section-block">
            <h3>${sec.heading}</h3>
            ${sec.body ? `<p>${sec.body}</p>` : ''}
            ${sec.bullets ? `<ul>${sec.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderOffersPage(container) {
  const activeCoupons = getActiveCouponsList();
  const dealProducts = PRODUCTS.filter(p => p.oldPrice && p.oldPrice > p.price).slice(0, 4);

  container.innerHTML = `
    <div class="container">
      ${renderPageBreadcrumb('Offers & Coupons')}
      <div class="page-card">
        <div class="orders-page-head" style="margin-bottom:1.1rem;">
          <div>
            <h2><i class="fa-solid fa-tags"></i> Offers &amp; Promo Coupons</h2>
            <p style="color:var(--text-muted);font-size:0.88rem;">Live coupons activated from Store Admin — apply any code directly to your order summary.</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-offers-open-cart">
            <i class="fa-solid fa-cart-shopping"></i> Open Cart Summary
          </button>
        </div>

        ${activeCoupons.length === 0 ? `
          <div style="text-align:center;padding:2rem 1rem;border:1px dashed var(--border-color);border-radius:12px;">
            <i class="fa-solid fa-ticket" style="font-size:2rem;color:#94a3b8;margin-bottom:0.5rem;"></i>
            <h3>No Active Promo Coupons Right Now</h3>
            <p style="color:var(--text-muted);margin-top:0.35rem;">Check back soon or explore instant price markdowns below.</p>
          </div>
        ` : `
          <div class="offers-page-grid" id="offers-page-cards">
            ${activeCoupons.map(c => {
              const isApplied = appliedCoupon && String(appliedCoupon).toUpperCase() === String(c.code).toUpperCase();
              const minReq = Number(c.minOrder) || 0;
              return `
                <article class="offer-ticket-card">
                  <div class="offer-chip-top" style="justify-content:space-between;">
                    <span class="offer-chip-code" style="font-size:0.9rem;padding:0.22rem 0.65rem;">${c.code}</span>
                    <span class="offer-chip-pct" style="font-size:0.95rem;">${c.discountPct}% OFF</span>
                  </div>
                  <strong style="font-size:0.96rem;color:#0f172a;">${c.label || 'Storewide Promo Discount'}</strong>
                  <div style="font-size:0.8rem;color:var(--text-muted);">
                    ${minReq > 0 ? `Minimum Order: ${formatINR(minReq)}` : 'Valid on all products (No minimum order)'}
                  </div>
                  <div style="display:flex;gap:0.5rem;margin-top:auto;">
                    <button type="button" class="btn btn-primary btn-sm" data-offer-apply="${c.code}" ${isApplied ? 'disabled' : ''}>
                      <i class="fa-solid ${isApplied ? 'fa-check' : 'fa-bolt'}"></i> ${isApplied ? 'Applied' : 'Apply to Order'}
                    </button>
                    <button type="button" class="btn btn-outline btn-sm" data-offer-copy="${c.code}">
                      <i class="fa-regular fa-copy"></i> Copy Code
                    </button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        `}

        ${dealProducts.length > 0 ? `
          <div style="margin-top:2rem;">
            <h3 style="margin-bottom:0.85rem;">Top Instant Markdowns</h3>
            <div class="products-grid">${dealProducts.map(buildProductCardMarkup).join('')}</div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  document.getElementById('btn-offers-open-cart')?.addEventListener('click', openCart);
  document.getElementById('offers-page-cards')?.addEventListener('click', (e) => {
    const applyBtn = e.target.closest('[data-offer-apply]');
    if (applyBtn) {
      const code = applyBtn.getAttribute('data-offer-apply');
      quickApplyCouponCode(code);
      renderOffersPage(container);
      return;
    }
    const copyBtn = e.target.closest('[data-offer-copy]');
    if (copyBtn) {
      const code = copyBtn.getAttribute('data-offer-copy');
      navigator.clipboard?.writeText(code);
      showToast(`Copied coupon code "${code}"!`);
    }
  });
}

function scrollPageToTopInstant() {
  if (typeof document !== 'undefined' && document.documentElement) {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    document.documentElement.style.scrollBehavior = prev;
  } else if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
}

function navigateToPage(route = 'home', params = {}) {
  const landing = document.getElementById('storefront-home');
  const pageView = document.getElementById('store-page-view');
  if (!landing || !pageView) return;

  const cleanRoute = route || 'home';
  currentPageState = { route: cleanRoute, param: params.id || null };
  if (typeof syncSubnavActiveState === 'function') {
    syncSubnavActiveState(cleanRoute === 'offers' ? 'offers' : (cleanRoute === 'home' ? (activeSubnavKey === 'shop-all' ? 'shop-all' : 'home') : cleanRoute));
  }

  const targetHash = cleanRoute === 'home'
    ? '#home'
    : (params.id ? `#${cleanRoute}/${params.id}` : `#${cleanRoute}`);
  if (typeof window !== 'undefined' && window.location && window.location.hash !== targetHash) {
    try { history.pushState(null, '', targetHash); } catch (e) { }
  }

  if (cleanRoute === 'home') {
    pageView.classList.add('hidden');
    pageView.innerHTML = '';
    landing.classList.remove('hidden');
    renderProducts();
    scrollPageToTopInstant();
    return;
  }

  landing.classList.add('hidden');
  pageView.classList.remove('hidden');

  if (cleanRoute === 'product') renderProductDetailsPage(pageView, params.id);
  else if (cleanRoute === 'login' || cleanRoute === 'register') renderAuthPage(pageView, cleanRoute);
  else if (cleanRoute === 'checkout') renderCheckoutPage(pageView);
  else if (cleanRoute === 'payment-success') renderPaymentSuccessPage(pageView, params.id);
  else if (cleanRoute === 'profile') renderProfilePage(pageView);
  else if (cleanRoute === 'wishlist') renderWishlistPage(pageView);
  else if (cleanRoute === 'offers') renderOffersPage(pageView);
  else if (cleanRoute === 'track-order') renderOrderTrackingPage(pageView, params.id);
  else if (cleanRoute === 'contact') renderContactPage(pageView);
  else if (cleanRoute === 'about') renderAboutPage(pageView);
  else if (POLICY_PAGE_DATA[cleanRoute]) renderPolicyPage(pageView, cleanRoute);
  else {
    pageView.classList.add('hidden');
    landing.classList.remove('hidden');
  }

  scrollPageToTopInstant();
}

function handleHashRoute() {
  const hash = (typeof window !== 'undefined' && window.location && window.location.hash) || '';
  if (!hash || hash === '#' || hash === '#home') {
    if (currentPageState.route !== 'home') navigateToPage('home');
    return;
  }
  const clean = hash.replace(/^#/, '');
  const [route, ...rest] = clean.split('/');
  const knownRoutes = ['product', 'login', 'register', 'checkout', 'payment-success', 'profile', 'wishlist', 'offers', 'track-order', 'contact', 'about', 'privacy', 'terms', 'refund', 'faqs', 'shipping', 'payment-methods', 'warranty', 'cancellation-policy'];
  if (knownRoutes.includes(route)) {
    navigateToPage(route, { id: rest.join('/') || null });
  }
}

// Order Success Receipt Modal
function openSuccessReceipt(order) {
  const modal = document.getElementById('order-success-modal');
  if (!modal) return;

  const idEl = document.getElementById('order-receipt-id');
  const nameEl = document.getElementById('order-receipt-name');
  const cityEl = document.getElementById('order-receipt-city');
  const totalEl = document.getElementById('order-receipt-total');
  const etaEl = document.getElementById('order-receipt-eta');

  if (idEl) idEl.textContent = `#${order.orderId}`;
  if (nameEl) nameEl.textContent = order.name;
  if (cityEl) cityEl.textContent = `${order.city}, ${order.state}`;
  if (totalEl) totalEl.textContent = formatINR(order.total);
  if (etaEl) etaEl.textContent = order.estimatedDelivery || getEstimatedDeliveryWindow();

  modal.classList.remove('hidden');
  setStorefrontScrollLock(true);
}

function closeSuccessReceipt() {
  const modal = document.getElementById('order-success-modal');
  if (modal) {
    modal.classList.add('hidden');
    setStorefrontScrollLock(false);
  }
}

// ==========================================
// 5. EVENT HANDLERS & CART ACTIONS
// ==========================================

// Add product to cart with variant support
function addToCart(productId, qty = 1, variantOpts = null) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return false;

  const storage = variantOpts?.storage || getDefaultAvailableStorage(prod);
  if (isProductOutOfStock(prod, storage)) {
    showOutOfStockAlert(`${prod.name}${storage ? ` (${storage})` : ''}`, 'cannot be added to your cart');
    return false;
  }

  const color = variantOpts?.color || (prod.colors ? prod.colors[0] : null);
  const { price: computedVariantPrice } = getVariantAdjustedPrice(prod, color, storage);
  const unitPrice = (variantOpts && Number(variantOpts.price) > 0) ? Number(variantOpts.price) : computedVariantPrice;
  const cartKey = `${productId}_${storage || ''}_${color || ''}`;

  const existing = cart.find(item => (item.cartKey || item.id) === cartKey);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: productId,
      cartKey: cartKey,
      name: prod.name,
      storage: storage,
      color: color,
      unitPrice: unitPrice,
      qty: qty
    });
  }

  saveCart();
  recentlyAddedProductIds.add(productId);
  renderCart();
  renderProducts();
  setTimeout(() => {
    if (recentlyAddedProductIds.delete(productId)) {
      renderProducts();
    }
  }, 1600);

  const variantLabel = [storage, color].filter(Boolean).join(' • ');
  showToast(`Added ${prod.name}${variantLabel ? ` (${variantLabel})` : ''} to cart!`);
  return true;
}

// Buy product directly (adds default/chosen variant; guest shoppers are taken to Create Account before ordering)
function buyProductNow(productId, variantOpts = null) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const storage = variantOpts?.storage || getDefaultAvailableStorage(prod);
  if (isProductOutOfStock(prod, storage)) {
    showOutOfStockAlert(`${prod.name}${storage ? ` (${storage})` : ''}`, 'cannot be ordered');
    return false;
  }

  const color = variantOpts?.color || (prod.colors ? prod.colors[0] : null);
  const { price: computedVariantPrice } = getVariantAdjustedPrice(prod, color, storage);
  const unitPrice = (variantOpts && Number(variantOpts.price) > 0) ? Number(variantOpts.price) : computedVariantPrice;
  const cartKey = `${productId}_${storage || ''}_${color || ''}`;
  const existing = cart.find(item => (item.cartKey || item.id) === cartKey);

  if (!existing) {
    if (addToCart(productId, 1, { ...(variantOpts || {}), storage, color, price: unitPrice }) === false) return;
  }

  if (!requireLoggedInAccountForOrder(prod.name)) {
    showToast(`Create an account or sign in to buy ${prod.name}.`, false);
    return;
  }

  if (!currentUser.onboardingCompleted) {
    pendingPostOnboardingCheckout = true;
    pendingBuyNowProductName = prod.name;
    closeCart();
    openFirstTimeOnboardingModal({ reason: 'buy-now', productName: prod.name });
    showToast(`Complete your setup form details before ordering ${prod.name}.`, false);
    return;
  }

  openCheckout();
}

  // Remove from cart by cartKey or id
  function removeFromCart(cartKey) {
    pendingRemoveKey = null;
    cart = cart.filter(item => (item.cartKey || item.id) !== cartKey);
    saveCart();
    renderCart();
    renderProducts();
    showToast('Item removed from cart.');
  }

  // Modify cart quantity by cartKey (asks inline confirmation before removing on 0 qty)
  function updateCartQty(cartKey, delta) {
    const item = cart.find(i => (i.cartKey || i.id) === cartKey);
    if (!item) return;

    if (item.qty + delta <= 0) {
      pendingRemoveKey = cartKey;
      renderCart();
      return;
    }

    pendingRemoveKey = null;
    item.qty += delta;
    saveCart();
    renderCart();
    renderProducts();
  }

  // Toggle Wishlist
  function toggleWishlist(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (wishlist.has(productId)) {
      wishlist.delete(productId);
      showToast(`Removed from wishlist.`);
    } else {
      wishlist.add(productId);
      showToast(`Saved to your wishlist! ❤️`);
    }

    saveWishlist();
    updateWishlistBadge();
    renderProducts();
  }

  // Apply Coupon Engine
  function quickApplyCouponCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) return false;
    if (appliedCoupon) {
      if (code === appliedCoupon) {
        showToast(`Promo code ${appliedCoupon} is already applied.`, false);
      } else {
        showToast(`Promo code ${appliedCoupon} is already applied. Remove it before applying "${code}".`, false);
      }
      return false;
    }
    const matchedCoupon = resolveActiveCoupon(code);
    if (!matchedCoupon) {
      showToast(`Code "${code}" is invalid or inactive.`, false);
      return false;
    }
    const subtotalNow = calculateOrderTotals(cart, null).subtotal;
    const minReq = Number(matchedCoupon.minOrder) || 0;
    if (subtotalNow < minReq) {
      showToast(`Code ${matchedCoupon.code} requires minimum order of ${formatINR(minReq)}.`, false);
      return false;
    }
    appliedCoupon = matchedCoupon.code;
    try { localStorage.setItem('nexus_coupon', matchedCoupon.code); } catch (e) { }
    renderCart();
    showToast(`Promo code ${matchedCoupon.code} applied! ${matchedCoupon.discountPct}% discount added.`);
    return true;
  }

  function applyCouponCode() {
    const input = document.getElementById('coupon-input');
    if (!input) return;

    const code = input.value.trim().toUpperCase();
    if (appliedCoupon) {
      if (code === '' || code === appliedCoupon) {
        showToast(`Promo code ${appliedCoupon} is already applied.`, false);
      } else {
        showToast(`Promo code ${appliedCoupon} is already applied. Remove it before applying "${code}".`, false);
      }
      input.value = '';
      return;
    }

    if (code === '') {
      showToast('Please enter a promo code.', false);
      return;
    }
    if (quickApplyCouponCode(code)) {
      input.value = '';
    }
  }

  function removeCouponCode() {
    appliedCoupon = null;
    try { localStorage.removeItem('nexus_coupon'); } catch (e) { }
    renderCart();
    showToast('Coupon code removed.');
  }

  // ==========================================
  // 6. DOM SETUP & LISTENER ATTACHMENT
  // ==========================================
  document.addEventListener('DOMContentLoaded', () => {
    loadState();
    applyWebsiteSettingsToStorefront();
    syncHeaderAccountUI();
    renderProducts();
    renderCart();
    updateWishlistBadge();
    handleHashRoute();
    syncStoreConfigFromCloud();
    syncPaymentGatewayStatus();
    syncCurrentUserAccountStatusFromCloud();
    syncCurrentUserOrdersFromCloud();

    window.addEventListener('hashchange', handleHashRoute);

    // Delegated router links & product grid card clicks inside dedicated page views
    const pageViewEl = document.getElementById('store-page-view');
    if (pageViewEl) {
      pageViewEl.addEventListener('click', (e) => {
        const navEl = e.target.closest('[data-nav-route]');
        if (navEl) {
          navigateToPage(navEl.getAttribute('data-nav-route'), { id: navEl.getAttribute('data-nav-id') });
          return;
        }
        const actionTarget = e.target.closest('[data-action]');
        if (actionTarget) {
          const action = actionTarget.getAttribute('data-action');
          const id = actionTarget.getAttribute('data-id');
          if (action === 'card-color') {
            cardSelectedColors[id] = actionTarget.getAttribute('data-color');
            if (currentPageState.route === 'wishlist') renderWishlistPage(pageViewEl);
            else if (currentPageState.route === 'product') renderProductDetailsPage(pageViewEl, currentPageState.param);
            return;
          }
          if (action === 'card-storage') {
            const pickedStorage = actionTarget.getAttribute('data-storage');
            if (pickedStorage) {
              cardSelectedStorages[id] = pickedStorage;
              if (currentPageState.route === 'wishlist') renderWishlistPage(pageViewEl);
              else if (currentPageState.route === 'product') renderProductDetailsPage(pageViewEl, currentPageState.param);
            }
            return;
          }
          const variantOverride = resolveCardVariantOverride(id);
          if (action === 'add-cart') addToCart(id, 1, variantOverride);
          else if (action === 'buy-now') buyProductNow(id, variantOverride);
          else if (action === 'wishlist') {
            toggleWishlist(id);
            if (currentPageState.route === 'wishlist') renderWishlistPage(pageViewEl);
          }
          else if (action === 'compare') {
            toggleCompareProduct(id);
            if (currentPageState.route === 'wishlist') renderWishlistPage(pageViewEl);
            else if (currentPageState.route === 'product') renderProductDetailsPage(pageViewEl, currentPageState.param);
          }
          else if (action === 'quickview') openQuickView(id);
          else if (action === 'product-details') navigateToPage('product', { id });
        }
      });
    }

    // Navbar brand link & Home returns to main storefront
    document.querySelector('.navbar .brand')?.addEventListener('click', (e) => {
      if (currentPageState.route !== 'home') {
        e.preventDefault();
        navigateToPage('home');
      }
    });

    // Search input live filtering & suggestion dropdown
    const navSearchBox = document.getElementById('nav-search-box');
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear-btn');
    const searchSuggestions = document.getElementById('search-suggestions');
    let activeSugIndex = -1;

    function hideSearchSuggestions() {
      activeSugIndex = -1;
      if (searchSuggestions) searchSuggestions.classList.add('hidden');
    }

    function escapeHtmlInline(str) {
      return String(str || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    }

    function highlightSearchMatch(label, query) {
      const safe = escapeHtmlInline(label);
      const q = String(query || '').trim();
      if (!q) return safe;
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return safe.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="search-sug-hl">$1</mark>');
    }

    function renderSearchSuggestions(rawQuery) {
      if (!searchSuggestions) return;
      activeSugIndex = -1;
      const trimmed = rawQuery.trim();
      const matches = trimmed
        ? PRODUCTS.filter(p => matchesSearchProduct(p, trimmed)).slice(0, 6)
        : PRODUCTS.filter(p => p.tag === 'tag-popular' || p.tag === 'tag-new').slice(0, 5);

      const quickChipsMarkup = !trimmed ? `
        <div class="search-sug-quick-chips">
          <button type="button" class="search-sug-chip" data-sug-cat="phones">Smartphones</button>
          <button type="button" class="search-sug-chip" data-sug-cat="laptops">Laptops</button>
          <button type="button" class="search-sug-chip" data-sug-cat="gaming">Gaming</button>
          <button type="button" class="search-sug-chip" data-sug-cat="audio">Audio</button>
          <button type="button" class="search-sug-chip" data-sug-cat="fashion">Fashion</button>
        </div>
      ` : '';

      if (matches.length === 0) {
        searchSuggestions.innerHTML = `
        <div class="search-sug-header">No matches for "${escapeHtmlInline(trimmed)}"</div>
        <button type="button" class="search-sug-footer" data-sug-action="reset">
          <i class="fa-solid fa-rotate-left"></i> Reset Search Filters
        </button>
      `;
      } else {
        const heading = trimmed ? `Matching Products (${matches.length})` : 'Popular Searches & Quick Categories';
        searchSuggestions.innerHTML = `
        <div class="search-sug-header"><span>${heading}</span></div>
        ${quickChipsMarkup}
        ${matches.map(p => `
          <button type="button" class="search-sug-item" data-sug-id="${p.id}" role="option">
            <img src="${p.image}" alt="${escapeHtmlInline(p.name)}" class="search-sug-thumb">
            <div class="search-sug-meta">
              <strong>${highlightSearchMatch(p.name, trimmed)}</strong>
              <span>${escapeHtmlInline(p.categoryLabel)} • ★ ${p.rating}</span>
            </div>
            <span class="search-sug-price">${formatINR(p.price)}</span>
          </button>
        `).join('')}
        ${trimmed ? `
          <button type="button" class="search-sug-footer" data-sug-action="catalog">
            <i class="fa-solid fa-arrow-down"></i> View matching results in catalog
          </button>
        ` : ''}
      `;
      }

      searchSuggestions.classList.remove('hidden');
    }

    if (searchInput) {
      searchInput.addEventListener('focus', () => {
        renderSearchSuggestions(searchInput.value);
      });
      searchInput.addEventListener('input', (e) => {
        specialTagFilter = null;
        searchQuery = e.target.value;
        if (searchClear) {
          searchClear.classList.toggle('hidden', searchQuery.length === 0);
        }
        renderProducts();
        renderSearchSuggestions(searchQuery);
      });
      searchInput.addEventListener('keydown', (e) => {
        if (!searchSuggestions || searchSuggestions.classList.contains('hidden')) return;
        const items = Array.from(searchSuggestions.querySelectorAll('.search-sug-item'));
        if (e.key === 'ArrowDown' && items.length > 0) {
          e.preventDefault();
          activeSugIndex = (activeSugIndex + 1) % items.length;
          items.forEach((el, idx) => el.classList.toggle('active-sug', idx === activeSugIndex));
        } else if (e.key === 'ArrowUp' && items.length > 0) {
          e.preventDefault();
          activeSugIndex = (activeSugIndex - 1 + items.length) % items.length;
          items.forEach((el, idx) => el.classList.toggle('active-sug', idx === activeSugIndex));
        } else if (e.key === 'Enter') {
          if (activeSugIndex >= 0 && items[activeSugIndex]) {
            e.preventDefault();
            items[activeSugIndex].click();
          } else {
            hideSearchSuggestions();
            if (typeof closeMobileSearchBar === 'function') closeMobileSearchBar();
            document.getElementById('product-section')?.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    }

    if (searchSuggestions) {
      searchSuggestions.addEventListener('click', (e) => {
        const chipBtn = e.target.closest('[data-sug-cat]');
        if (chipBtn) {
          const cat = chipBtn.getAttribute('data-sug-cat') || 'all';
          hideSearchSuggestions();
          if (typeof closeMobileSearchBar === 'function') closeMobileSearchBar();
          applyCatalogDiscoveryFilter(cat);
          return;
        }
        const itemBtn = e.target.closest('[data-sug-id]');
        if (itemBtn) {
          const id = itemBtn.getAttribute('data-sug-id');
          hideSearchSuggestions();
          if (typeof closeMobileSearchBar === 'function') closeMobileSearchBar();
          openQuickView(id);
          return;
        }
        const actionBtn = e.target.closest('[data-sug-action]');
        if (actionBtn) {
          const act = actionBtn.getAttribute('data-sug-action');
          hideSearchSuggestions();
          if (typeof closeMobileSearchBar === 'function') closeMobileSearchBar();
          if (act === 'reset') {
            resetFilters();
          } else if (act === 'catalog') {
            if (currentPageState.route !== 'home') navigateToPage('home');
            const prodSec = document.getElementById('product-section');
            if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', () => {
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        searchClear.classList.add('hidden');
        renderProducts();
        hideSearchSuggestions();
      });
    }

    // Sticky navbar elevation shadow while scrolling
    const navbarEl = document.querySelector('.navbar');
    if (navbarEl) {
      const syncStickyState = () => {
        navbarEl.classList.toggle('scrolled', window.scrollY > 12);
      };
      syncStickyState();
      window.addEventListener('scroll', syncStickyState, { passive: true });
    }

    // Hamburger Category Menu Drawer
    const btnMenuToggle = document.getElementById('btn-menu-toggle');
    const menuDrawer = document.getElementById('menu-drawer');
    const menuOverlay = document.getElementById('menu-drawer-overlay');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const drawerSearchInput = document.getElementById('drawer-search-input');

    function openMenuDrawer() {
      if (menuDrawer && menuOverlay) {
        menuDrawer.classList.add('open');
        menuDrawer.setAttribute('aria-hidden', 'false');
        menuOverlay.classList.remove('hidden');
        if (btnMenuToggle) btnMenuToggle.setAttribute('aria-expanded', 'true');
        setStorefrontScrollLock(true);
      }
    }

    function closeMenuDrawer() {
      if (menuDrawer && menuOverlay) {
        menuDrawer.classList.remove('open');
        menuDrawer.setAttribute('aria-hidden', 'true');
        menuOverlay.classList.add('hidden');
        if (btnMenuToggle) btnMenuToggle.setAttribute('aria-expanded', 'false');
        setStorefrontScrollLock(false);
      }
    }

    if (btnMenuToggle) {
      btnMenuToggle.addEventListener('click', () => {
        if (menuDrawer && menuDrawer.classList.contains('open')) {
          closeMenuDrawer();
        } else {
          openMenuDrawer();
        }
      });
    }
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenuDrawer);
    if (menuOverlay) menuOverlay.addEventListener('click', closeMenuDrawer);

    if (drawerSearchInput) {
      drawerSearchInput.addEventListener('input', (e) => {
        specialTagFilter = null;
        searchQuery = e.target.value;
        if (searchInput) searchInput.value = searchQuery;
        if (searchClear) searchClear.classList.toggle('hidden', searchQuery.length === 0);
        renderProducts();
      });
    }

    // Sidebar collapsible accordion toggles & My Account / Support actions
    if (menuDrawer) {
      menuDrawer.addEventListener('click', (e) => {
        const trigger = e.target.closest('.menu-accordion-trigger');
        if (trigger) {
          const group = trigger.closest('.menu-accordion-group');
          const panel = group?.querySelector('.menu-accordion-panel');
          if (group && panel) {
            const isOpen = group.classList.toggle('open');
            panel.classList.toggle('hidden', !isOpen);
            trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          }
          return;
        }

        const drawerCatBtn = e.target.closest('[data-drawer-cat]');
        if (drawerCatBtn) {
          const cat = drawerCatBtn.getAttribute('data-drawer-cat') || 'all';
          closeMenuDrawer();
          activeSubnavKey = cat;
          applyCatalogDiscoveryFilter(cat);
          return;
        }

        const drawerBtn = e.target.closest('[data-drawer-action]');
        if (!drawerBtn) return;

        const action = drawerBtn.getAttribute('data-drawer-action');
        closeMenuDrawer();

        if (action === 'home') {
          activeSubnavKey = 'home';
          searchQuery = '';
          specialTagFilter = null;
          currentCategory = 'all';
          if (searchInput) searchInput.value = '';
          if (searchClear) searchClear.classList.add('hidden');
          navigateToPage('home');
          syncCategoryActiveStates('all');
        } else if (action === 'shop-all') {
          activeSubnavKey = 'shop-all';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          if (searchClear) searchClear.classList.add('hidden');
          applyCatalogDiscoveryFilter('all');
        } else if (action === 'orders') {
          openOrders();
        } else if (action === 'wishlist') {
          clearNavUpdateIndicator('wishlist');
          navigateToPage('wishlist');
        } else if (action === 'notifications') {
          e.stopPropagation();
          renderNotificationsDropdown();
          const wrap = document.getElementById('nav-notify-wrap');
          const dd = document.getElementById('notify-dropdown');
          if (wrap && dd) {
            wrap.classList.add('mobile-notify-open');
            dd.classList.remove('hidden');
          }
        } else if (action === 'offers') {
          navigateToPage('offers');
        } else if (action === 'profile') {
          navigateToPage('profile');
        } else if (action === 'account') {
          navigateToPage(currentUser?.loggedIn ? 'profile' : 'login');
        } else if (action === 'addresses') {
          if (currentUser?.loggedIn) {
            navigateToPage('profile');
            setTimeout(() => document.getElementById('prof-address')?.focus(), 120);
          } else {
            showToast('Sign in to manage your saved addresses.', false);
            navigateToPage('login');
          }
        } else if (action === 'contact') {
          navigateToPage('contact');
        } else if (action === 'about') {
          navigateToPage('about');
        } else if (action === 'help') {
          openStoreInfoModal('faqs');
        } else if (action === 'return-policy') {
          navigateToPage('refund');
        }
      });
    }

    // Category navigation tabs inside Hamburger Drawer & Shop by Category cards
    function applyCatalogDiscoveryFilter(cat, tagFilter = null, sortBy = null) {
      if (currentPageState.route !== 'home') {
        navigateToPage('home');
      }
      currentCategory = cat || 'all';
      specialTagFilter = tagFilter;
      if (sortBy) {
        currentSort = sortBy;
        const sortSelectEl = document.getElementById('sort-select');
        if (sortSelectEl) sortSelectEl.value = sortBy;
      }
      syncCategoryActiveStates(currentCategory);
      renderProducts();
      const prodSec = document.getElementById('product-section');
      if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
    }

    const categoryContainer = document.querySelector('.category-container');
    if (categoryContainer) {
      categoryContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.cat-pill');
        if (!btn) return;

        closeMenuDrawer();
        applyCatalogDiscoveryFilter(btn.getAttribute('data-cat') || 'all');
      });
    }

    const categoryShowcaseGrid = document.getElementById('category-showcase-grid');
    if (categoryShowcaseGrid) {
      categoryShowcaseGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.category-card');
        if (!card) return;

        const selectedCat = card.getAttribute('data-cat') || 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        if (searchClear) searchClear.classList.add('hidden');
        applyCatalogDiscoveryFilter(selectedCat);
      });
    }

    document.querySelectorAll('.js-section-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.getAttribute('data-tag');
        applyCatalogDiscoveryFilter('all', tag);
      });
    });

    document.querySelectorAll('.js-section-sort').forEach(btn => {
      btn.addEventListener('click', () => {
        const sortBy = btn.getAttribute('data-sort') || 'featured';
        applyCatalogDiscoveryFilter('all', null, sortBy);
      });
    });

    // Left Filter Sidebar & Mobile Filter Toggle
    const sidebarFiltersEl = document.getElementById('catalog-filters-sidebar');
    const btnToggleFiltersMobile = document.getElementById('btn-toggle-filters-mobile');
    const btnClearSidebarFilters = document.getElementById('btn-clear-sidebar-filters');
    const activeFiltersBar = document.getElementById('active-filters-bar');

    if (btnToggleFiltersMobile && sidebarFiltersEl) {
      btnToggleFiltersMobile.addEventListener('click', () => {
        const isOpen = sidebarFiltersEl.classList.toggle('open');
        btnToggleFiltersMobile.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    if (btnClearSidebarFilters) {
      btnClearSidebarFilters.addEventListener('click', () => {
        resetFilters();
        showToast('All catalog filters cleared.');
      });
    }

    if (sidebarFiltersEl) {
      sidebarFiltersEl.addEventListener('change', (e) => {
        const input = e.target;
        if (!input || !input.name) return;

        if (input.name === 'filter-category') {
          specialTagFilter = null;
          currentCategory = input.value;
          syncCategoryActiveStates(currentCategory);
        } else if (input.name === 'filter-brand') {
          if (input.checked) selectedBrands.add(input.value);
          else selectedBrands.delete(input.value);
        } else if (input.name === 'filter-price') {
          priceRangeFilter = input.value;
        } else if (input.name === 'filter-rating') {
          minRatingFilter = parseFloat(input.value) || 0;
        } else if (input.name === 'filter-availability') {
          availabilityFilter = input.value;
        } else if (input.name === 'filter-discount') {
          minDiscountFilter = parseFloat(input.value) || 0;
        }
        renderProducts();
      });
    }

    if (activeFiltersBar) {
      activeFiltersBar.addEventListener('click', (e) => {
        const chip = e.target.closest('.active-filter-chip');
        if (!chip) return;
        const key = chip.getAttribute('data-chip-key');
        const val = chip.getAttribute('data-chip-val');

        if (key === 'category') {
          currentCategory = 'all';
          syncCategoryActiveStates('all');
        } else if (key === 'brand' && val) {
          selectedBrands.delete(val);
        } else if (key === 'price') {
          priceRangeFilter = 'all';
        } else if (key === 'rating') {
          minRatingFilter = 0;
        } else if (key === 'availability') {
          availabilityFilter = 'all';
        } else if (key === 'discount') {
          minDiscountFilter = 0;
        } else if (key === 'tag') {
          specialTagFilter = null;
        }
        syncSidebarControls();
        renderProducts();
      });
    }

    // Sort dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
      });
    }

    // View Coupons & Deals Code -> Open Offers & Coupons Page
    const btnViewCoupons = document.getElementById('btn-view-coupons');
    const btnDealsCopyCode = document.getElementById('btn-deals-copy-code');
    if (btnViewCoupons) btnViewCoupons.addEventListener('click', () => navigateToPage('offers'));
    if (btnDealsCopyCode) btnDealsCopyCode.addEventListener('click', () => navigateToPage('offers'));

    document.querySelectorAll('.js-footer-offers').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToPage('offers');
      });
    });

    // Newsletter Subscription Handler
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmailInput = document.getElementById('newsletter-email');
    if (newsletterForm && newsletterEmailInput) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterEmailInput.value.trim().toLowerCase();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast('Please enter a valid email address to subscribe.', false);
          return;
        }

        let existingSub = null;
        try { existingSub = localStorage.getItem('nexus_newsletter_email'); } catch (err) { }
        if (existingSub === email) {
          showToast(`"${email}" is already subscribed to NexusStore updates.`, false);
          newsletterEmailInput.value = '';
          return;
        }

        try { localStorage.setItem('nexus_newsletter_email', email); } catch (err) { }
        newsletterEmailInput.value = '';
        showToast('Subscribed! You will receive NexusStore updates and deal alerts.');
      });
    }

    // Cart drawer open button
    const btnCartToggle = document.getElementById('btn-cart-toggle');
    if (btnCartToggle) {
      btnCartToggle.addEventListener('click', openCart);
    }

    // Cart drawer close & Continue Shopping
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const btnCartContinue = document.getElementById('btn-cart-continue-shopping');
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (btnCartContinue) {
      btnCartContinue.addEventListener('click', () => {
        closeCart();
        const prodSec = document.getElementById('product-section');
        if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Cart actions delegation (qty +/-, remove with inline confirmation)
    const cartDrawerBody = document.getElementById('cart-drawer-body');
    if (cartDrawerBody) {
      cartDrawerBody.addEventListener('click', (e) => {
        const target = e.target.closest('button');
        if (!target) return;

        const action = target.getAttribute('data-action');
        const key = target.getAttribute('data-key') || target.getAttribute('data-id');

        if (action === 'qty-increase') {
          updateCartQty(key, 1);
        } else if (action === 'qty-decrease') {
          updateCartQty(key, -1);
        } else if (action === 'request-remove' || action === 'remove-item') {
          pendingRemoveKey = key;
          renderCart();
        } else if (action === 'confirm-remove') {
          removeFromCart(key);
        } else if (action === 'cancel-remove') {
          pendingRemoveKey = null;
          renderCart();
        }
      });
    }

    // Products grids delegation (add to cart, buy now, wishlist, quickview, color swatch preview across catalog & showcase sections)
    document.querySelectorAll('.products-grid').forEach(grid => {
      grid.addEventListener('click', (e) => {
        const target = e.target.closest('[data-action]');
        if (!target) return;

        const action = target.getAttribute('data-action');
        const id = target.getAttribute('data-id');

        if (action === 'card-color') {
          const pickedColor = target.getAttribute('data-color');
          if (pickedColor) {
            cardSelectedColors[id] = pickedColor;
            renderProducts();
          }
          return;
        }

        if (action === 'card-storage') {
          const pickedStorage = target.getAttribute('data-storage');
          if (pickedStorage) {
            cardSelectedStorages[id] = pickedStorage;
            renderProducts();
          }
          return;
        }

        const variantOverride = resolveCardVariantOverride(id);

        if (action === 'add-cart') {
          addToCart(id, 1, variantOverride);
        } else if (action === 'buy-now') {
          buyProductNow(id, variantOverride);
        } else if (action === 'wishlist') {
          toggleWishlist(id);
        } else if (action === 'compare') {
          toggleCompareProduct(id);
        } else if (action === 'quickview') {
          openQuickView(id);
        } else if (action === 'product-details') {
          navigateToPage('product', { id });
        }
      });
    });

    // User Account / Profile dropdown, Notification Bell, Mobile Search & Secondary Subnav
    const navAccountWrap = document.getElementById('nav-account-wrap');
    const btnAccountToggle = document.getElementById('btn-account-toggle');
    const accountDropdown = document.getElementById('account-dropdown');
    const acctProfileBtn = document.getElementById('acct-profile-btn');
    const acctAccountBtn = document.getElementById('acct-account-btn');
    const acctOrdersBtn = document.getElementById('acct-orders-btn');
    const acctWishlistBtn = document.getElementById('acct-wishlist-btn');
    const acctAddressesBtn = document.getElementById('acct-addresses-btn');
    const acctLoginBtn = document.getElementById('acct-login-btn');
    const acctLogoutBtn = document.getElementById('acct-logout-btn');

    const navNotifyWrap = document.getElementById('nav-notify-wrap');
    const btnNotifyToggle = document.getElementById('btn-notify-toggle');
    const notifyDropdown = document.getElementById('notify-dropdown');
    const notifyMarkReadBtn = document.getElementById('notify-mark-read-btn');
    const btnMobileSearch = document.getElementById('btn-mobile-search');
    const storeSubnav = document.getElementById('store-subnav');

    function closeAccountDropdown() {
      if (accountDropdown) accountDropdown.classList.add('hidden');
      if (btnAccountToggle) btnAccountToggle.setAttribute('aria-expanded', 'false');
    }

    function closeNotifyDropdown() {
      if (notifyDropdown) notifyDropdown.classList.add('hidden');
      if (navNotifyWrap) navNotifyWrap.classList.remove('mobile-notify-open');
      if (btnNotifyToggle) btnNotifyToggle.setAttribute('aria-expanded', 'false');
    }

    function closeMobileSearchBar() {
      if (navSearchBox) navSearchBox.classList.remove('mobile-open');
      if (btnMobileSearch) btnMobileSearch.setAttribute('aria-expanded', 'false');
    }

    if (btnAccountToggle && accountDropdown) {
      btnAccountToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        closeNotifyDropdown();
        const isHidden = accountDropdown.classList.toggle('hidden');
        btnAccountToggle.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      });
    }

    if (btnNotifyToggle && notifyDropdown) {
      renderNotificationsDropdown();
      btnNotifyToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAccountDropdown();
        renderNotificationsDropdown();
        const isHidden = notifyDropdown.classList.toggle('hidden');
        btnNotifyToggle.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      });
    }

    if (notifyMarkReadBtn) {
      notifyMarkReadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notificationsMarkedRead = true;
        renderNotificationsDropdown();
        showToast('All notifications marked as read.');
      });
    }

    if (notifyDropdown) {
      notifyDropdown.addEventListener('click', (e) => {
        const item = e.target.closest('.notify-item');
        if (!item) return;
        const key = item.getAttribute('data-notify-key');
        const action = item.getAttribute('data-notify-action');
        const orderId = item.getAttribute('data-notify-order');
        if (key) {
          readNotificationKeys.add(key);
          renderNotificationsDropdown();
        }
        closeNotifyDropdown();
        if (action === 'track') {
          navigateToPage('track-order', { id: orderId });
          showToast(orderId ? `Tracking order #${orderId}` : 'Opening order tracking');
        } else if (action === 'offers') {
          navigateToPage('offers');
        } else {
          if (currentPageState.route !== 'home') navigateToPage('home');
          document.getElementById('product-section')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    if (btnMobileSearch && navSearchBox) {
      btnMobileSearch.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAccountDropdown();
        closeNotifyDropdown();
        const opened = navSearchBox.classList.toggle('mobile-open');
        btnMobileSearch.setAttribute('aria-expanded', opened ? 'true' : 'false');
        if (opened && searchInput) {
          setTimeout(() => searchInput.focus(), 60);
        }
      });
    }

    if (storeSubnav) {
      storeSubnav.addEventListener('click', (e) => {
        const link = e.target.closest('.subnav-link');
        if (!link) return;

        const routeAttr = link.getAttribute('data-subnav-route');
        const catAttr = link.getAttribute('data-subnav-cat');
        const offersAttr = link.getAttribute('data-subnav-offers');

        if (routeAttr === 'home') {
          activeSubnavKey = 'home';
          searchQuery = '';
          specialTagFilter = null;
          currentCategory = 'all';
          if (searchInput) searchInput.value = '';
          if (searchClear) searchClear.classList.add('hidden');
          navigateToPage('home');
          syncCategoryActiveStates('all');
        } else if (catAttr) {
          activeSubnavKey = catAttr === 'all' ? 'shop-all' : catAttr;
          applyCatalogDiscoveryFilter(catAttr);
        } else if (offersAttr) {
          navigateToPage('offers');
        }
      });
    }

    if (acctProfileBtn) {
      acctProfileBtn.addEventListener('click', () => {
        closeAccountDropdown();
        navigateToPage('profile');
      });
    }
    if (acctAccountBtn) {
      acctAccountBtn.addEventListener('click', () => {
        closeAccountDropdown();
        navigateToPage(currentUser?.loggedIn ? 'profile' : 'login');
      });
    }
    if (acctOrdersBtn) {
      acctOrdersBtn.addEventListener('click', () => {
        closeAccountDropdown();
        openOrders();
      });
    }
    if (acctWishlistBtn) {
      acctWishlistBtn.addEventListener('click', () => {
        closeAccountDropdown();
        clearNavUpdateIndicator('wishlist');
        navigateToPage('wishlist');
      });
    }
    if (acctAddressesBtn) {
      acctAddressesBtn.addEventListener('click', () => {
        closeAccountDropdown();
        if (currentUser?.loggedIn) {
          navigateToPage('profile');
          setTimeout(() => document.getElementById('prof-address')?.focus(), 120);
        } else {
          showToast('Sign in to view or edit your saved addresses.', false);
          navigateToPage('login');
        }
      });
    }
    if (acctLoginBtn) {
      acctLoginBtn.addEventListener('click', () => {
        closeAccountDropdown();
        navigateToPage('login');
      });
    }
    if (acctLogoutBtn) {
      acctLogoutBtn.addEventListener('click', () => {
        closeAccountDropdown();
        confirmCustomerLogout(true);
      });
    }

    // Close header dropdowns on outside click
    document.addEventListener('click', (e) => {
      if (navSearchBox && !navSearchBox.contains(e.target) && !(btnMobileSearch && btnMobileSearch.contains(e.target))) {
        hideSearchSuggestions();
        closeMobileSearchBar();
      }
      if (navAccountWrap && !navAccountWrap.contains(e.target)) {
        closeAccountDropdown();
      }
      if (navNotifyWrap && !navNotifyWrap.contains(e.target)) {
        closeNotifyDropdown();
      }
    });

    // Wishlist Navbar Button -> Wishlist Page
    const btnWishlist = document.getElementById('btn-wishlist');
    if (btnWishlist) {
      btnWishlist.addEventListener('click', () => {
        clearNavUpdateIndicator('wishlist');
        navigateToPage('wishlist');
      });
    }

    // Orders Toggle Button
    const btnOrders = document.getElementById('btn-orders-toggle');
    if (btnOrders) {
      btnOrders.addEventListener('click', openOrders);
    }
    const ordersCloseBtn = document.getElementById('orders-close-btn');
    if (ordersCloseBtn) ordersCloseBtn.addEventListener('click', closeOrders);

    const ordersListBody = document.getElementById('orders-list-body');
    if (ordersListBody) {
      const handleOrderAction = (target) => {
        if (!target) return;
        const action = target.getAttribute('data-order-action');
        const orderId = target.getAttribute('data-order-id');
        if (action === 'view-details' && orderId) {
          renderOrderDetailsView(orderId);
        } else if (action === 'back-to-orders') {
          openOrders();
        } else if (action === 'download-invoice' && orderId) {
          downloadOrderInvoice(orderId);
        } else if (action === 'track-order' && orderId) {
          closeOrders();
          navigateToPage('track-order', { id: orderId });
        } else if (action === 'cancel-order' && orderId) {
          cancelCustomerOrder(orderId);
        } else if (action === 'request-return' && orderId) {
          requestOrderReturn(orderId);
        }
      };

      ordersListBody.addEventListener('click', (e) => {
        handleOrderAction(e.target.closest('[data-order-action]'));
      });

      ordersListBody.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const target = e.target.closest('[data-order-action]');
          if (target) {
            e.preventDefault();
            handleOrderAction(target);
          }
        }
      });
    }

    // Coupon apply & remove buttons
    const btnApplyCoupon = document.getElementById('btn-apply-coupon');
    const btnRemoveCoupon = document.getElementById('btn-remove-coupon');
    if (btnApplyCoupon) btnApplyCoupon.addEventListener('click', applyCouponCode);
    if (btnRemoveCoupon) btnRemoveCoupon.addEventListener('click', removeCouponCode);
    document.getElementById('cart-offers-box')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-apply-coupon]');
      if (!btn) return;
      quickApplyCouponCode(btn.getAttribute('data-quick-apply-coupon'));
    });

    // Quick View Modal
    const qvCloseBtn = document.getElementById('qv-close-btn');
    if (qvCloseBtn) qvCloseBtn.addEventListener('click', closeQuickView);

    const getQuickViewVariantOpts = () => ({
      storage: quickViewProduct._selectedStorage,
      color: quickViewProduct._selectedColor,
      price: quickViewProduct._currentVariantPrice
    });

    const qvAddCartBtn = document.getElementById('qv-add-cart-btn');
    if (qvAddCartBtn) {
      qvAddCartBtn.addEventListener('click', () => {
        if (quickViewProduct) {
          const status = checkQuickViewVariantSelection(quickViewProduct, quickViewProduct._selectedStorage, quickViewProduct._selectedColor);
          if (!status.ok) {
            if (status.reason === 'missing-storage') {
              document.getElementById('vg-storage')?.classList.add('needs-selection');
            }
            showToast(status.message, false);
            return;
          }
          addToCart(quickViewProduct.id, 1, getQuickViewVariantOpts());
          closeQuickView();
        }
      });
    }

    const qvBuyNowBtn = document.getElementById('qv-buy-now-btn');
    if (qvBuyNowBtn) {
      qvBuyNowBtn.addEventListener('click', () => {
        if (quickViewProduct) {
          const status = checkQuickViewVariantSelection(quickViewProduct, quickViewProduct._selectedStorage, quickViewProduct._selectedColor);
          if (!status.ok) {
            if (status.reason === 'missing-storage') {
              document.getElementById('vg-storage')?.classList.add('needs-selection');
            }
            showToast(status.message, false);
            return;
          }
          const prodId = quickViewProduct.id;
          const variantOpts = getQuickViewVariantOpts();
          closeQuickView();
          buyProductNow(prodId, variantOpts);
        }
      });
    }

    const qvCompareBtn = document.getElementById('qv-compare-btn');
    if (qvCompareBtn) {
      qvCompareBtn.addEventListener('click', () => {
        if (!quickViewProduct) return;
        toggleCompareProduct(quickViewProduct.id);
        const isCmp = compareIds.includes(quickViewProduct.id);
        qvCompareBtn.classList.toggle('active', isCmp);
        qvCompareBtn.innerHTML = `<i class="fa-solid fa-code-compare"></i> ${isCmp ? 'Comparing' : 'Compare'}`;
      });
    }

    // Comparison Tray & Modal & Recently Viewed Clear
    document.getElementById('btn-clear-recently-viewed')?.addEventListener('click', clearRecentlyViewedHistory);
    document.getElementById('btn-compare-clear')?.addEventListener('click', () => {
      compareIds = [];
      syncCompareTrayUI();
      renderProducts();
    });
    document.getElementById('btn-compare-open')?.addEventListener('click', openCompareModal);
    document.getElementById('compare-close-btn')?.addEventListener('click', closeCompareModal);
    document.getElementById('compare-tray-items')?.addEventListener('click', (e) => {
      const rmBtn = e.target.closest('[data-compare-remove]');
      if (!rmBtn) return;
      compareIds = compareIds.filter(cid => cid !== rmBtn.getAttribute('data-compare-remove'));
      syncCompareTrayUI();
      renderProducts();
    });
    document.getElementById('compare-modal-body')?.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-compare-add-cart]');
      if (!addBtn) return;
      addToCart(addBtn.getAttribute('data-compare-add-cart'), 1);
    });

    const qvFullDetailsBtn = document.getElementById('qv-full-details-btn');
    if (qvFullDetailsBtn) {
      qvFullDetailsBtn.addEventListener('click', () => {
        if (quickViewProduct) {
          const prodId = quickViewProduct.id;
          closeQuickView();
          navigateToPage('product', { id: prodId });
        }
      });
    }

    // Hero Featured Promo Card Shop Now / Image trigger
    const openFeaturedPromo = () => openQuickView('p1');
    const promoShopNowBtn = document.getElementById('promo-shop-now-btn');
    const promoImgTrigger = document.getElementById('promo-img-trigger');
    if (promoShopNowBtn) promoShopNowBtn.addEventListener('click', openFeaturedPromo);
    if (promoImgTrigger) {
      promoImgTrigger.addEventListener('click', openFeaturedPromo);
      promoImgTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFeaturedPromo();
        }
      });
    }

    // Proceed to Checkout
    const btnProceedCheckout = document.getElementById('btn-proceed-checkout');
    if (btnProceedCheckout) {
      btnProceedCheckout.addEventListener('click', openCheckout);
    }
    const checkoutCloseBtn = document.getElementById('checkout-close-btn');
    if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckout);

    // Checkout Payment Option selection visual toggle
    const payOptions = document.querySelectorAll('.pay-option');
    payOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        payOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
      });
    });

    // Checkout Form Submission (Fallback Modal)
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!requireLoggedInAccountForOrder(cart[0]?.name || '')) {
          fireSwal({
            icon: 'warning',
            title: 'Create Account or Sign In Required',
            text: 'Without creating and logging into an account, you cannot buy any item on NexusStore.'
          }, 'Please create an account or sign in before ordering.');
          return;
        }
        const acctActive = await syncCurrentUserAccountStatusFromCloud();
        if (!acctActive) return;
    const payload = {
      name: document.getElementById('ship-name').value,
      phone: document.getElementById('ship-phone').value,
      address: document.getElementById('ship-address').value,
      city: document.getElementById('ship-city').value,
      state: document.getElementById('ship-state').value,
      pin: document.getElementById('ship-pin').value,
      payMethod: document.querySelector('input[name="pay-method"]:checked')?.value || 'Razorpay'
    };
    closeCheckout();
    if (String(payload.payMethod || '').startsWith('Razorpay')) {
      initiateRazorpayCheckout(payload);
    } else {
      const ord = completeOrderSubmission(payload);
      if (ord) {
        fireSwal({
          icon: 'success',
          title: 'Order Confirmed (COD)!',
          text: `Order #${ord.orderId} placed successfully!`
        }, `Order #${ord.orderId} placed successfully!`);
      }
    }
  });
}

// First-Time New User / Guest Shopper Onboarding Form Listeners
document.getElementById('ob-close-btn')?.addEventListener('click', closeFirstTimeOnboardingModal);
document.getElementById('onboarding-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const obName = document.getElementById('ob-name').value.trim();
  const obEmail = (document.getElementById('ob-email')?.value || currentUser.email || '').trim().toLowerCase();
  const obPhone = document.getElementById('ob-phone').value.trim();
  const obAddress = document.getElementById('ob-address').value.trim();
  const obCity = document.getElementById('ob-city').value.trim();
  const obState = document.getElementById('ob-state').value.trim();
  const obPin = document.getElementById('ob-pin').value.trim();
  const obPayPref = document.getElementById('ob-pay-pref').value || 'Razorpay';
  const obDeliveryPref = document.getElementById('ob-delivery-pref')?.value || 'Standard Free Delivery';
  const obPromoCode = (document.getElementById('ob-promo-code')?.value || '').trim().toUpperCase();
  const obNewsletter = Boolean(document.getElementById('ob-newsletter')?.checked);
  const preferredCategories = Array.from(document.querySelectorAll('input[name="ob-cat"]:checked')).map(cb => cb.value);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(obEmail)) {
    fireSwal({ icon: 'warning', title: 'Valid Email Required', text: 'Please enter a valid email address.' }, 'Please enter a valid email address.');
    return;
  }
  const validation = validateOrderShippingPayload({
    name: obName,
    phone: obPhone,
    address: obAddress,
    city: obCity,
    state: obState,
    pin: obPin
  });
  if (!validation.ok) {
    fireSwal({ icon: 'warning', title: 'Complete All Required Fields', text: validation.message }, validation.message);
    return;
  }

  const wasLoggedIn = Boolean(currentUser && currentUser.loggedIn);
  const resolvedAccountName = (wasLoggedIn && currentUser.name) ? currentUser.name : obName;
  currentUser = {
    ...currentUser,
    loggedIn: wasLoggedIn,
    name: resolvedAccountName,
    email: obEmail,
    phone: obPhone,
    address: obAddress,
    city: obCity,
    state: obState,
    pin: obPin,
    preferredCategories: preferredCategories.length ? preferredCategories : ['phones'],
    preferredPayment: obPayPref,
    deliveryPreference: obDeliveryPref,
    onboardingCompleted: true,
    guestProfileCompleted: !wasLoggedIn
  };

  if (wasLoggedIn) {
    const accounts = getRegisteredAccounts().map(a =>
      String(a.email || '').trim().toLowerCase() === obEmail
        ? {
          ...a,
          name: resolvedAccountName,
          phone: obPhone,
          address: obAddress,
          city: obCity,
          state: obState,
          pin: obPin,
          preferredCategories: currentUser.preferredCategories,
          preferredPayment: obPayPref,
          deliveryPreference: obDeliveryPref,
          onboardingCompleted: true
        }
        : a
    );
    saveRegisteredAccounts(accounts);
    saveUserSession();
    pushAccountProfileToCloud(currentUser);
  } else {
    try {
      localStorage.setItem(GUEST_PROFILE_STORAGE_KEY, JSON.stringify(currentUser));
    } catch (err) { }
  }

  if (obPromoCode && resolveActiveCoupon(obPromoCode)) {
    appliedCoupon = obPromoCode;
    try { localStorage.setItem('nexus_coupon', appliedCoupon); } catch (err) { }
    renderCart();
  }
  if (obNewsletter && obEmail) {
    try { localStorage.setItem('nexus_newsletter', obEmail); } catch (err) { }
  }

  const shouldContinueToCheckout = pendingPostOnboardingCheckout;
  pendingPostOnboardingCheckout = false;
  pendingBuyNowProductName = '';

  syncHeaderAccountUI();
  closeFirstTimeOnboardingModal();

  if (!shouldContinueToCheckout && preferredCategories.length === 1) {
    currentCategory = preferredCategories[0];
    syncCategoryActiveStates(currentCategory);
    renderProducts();
  }

  if (shouldContinueToCheckout && cart.length > 0) {
    navigateToPage('checkout');
    fireSwal({
      icon: 'success',
      title: 'Details Saved!',
      html: `Thank you <strong>${resolvedAccountName}</strong>! Your full details are saved — proceed with <strong>${obPayPref}</strong> below to confirm your order.`
    }, `Details saved for ${resolvedAccountName}! Proceed to place your order.`);
  } else {
    fireSwal({
      icon: 'success',
      title: 'Setup Complete!',
      html: `Welcome <strong>${resolvedAccountName}</strong>! Your shipping address &amp; Razorpay preferences are ready across NexusStore.`
    }, `Welcome ${resolvedAccountName}! Your details are saved.`);
  }
});

// Razorpay Simulator Gateway Modal Listeners
document.querySelectorAll('.rzp-tab').forEach(tabBtn => {
  tabBtn.addEventListener('click', () => {
    selectRazorpayTab(tabBtn.getAttribute('data-rzp-tab') || 'upi');
  });
});

document.querySelectorAll('.rzp-upi-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const app = chip.getAttribute('data-upi-app') || 'UPI';
    const upiInput = document.getElementById('rzp-upi-id');
    if (upiInput) {
      const handle = app === 'GPay' ? 'okicici' : (app === 'PhonePe' ? 'ybl' : (app === 'Paytm' ? 'paytm' : 'upi'));
      const prefix = (currentUser.name || 'customer').toLowerCase().replace(/[^a-z0-9]/g, '') || 'customer';
      upiInput.value = `${prefix}@${handle}`;
    }
  });
});

document.getElementById('rzp-close-btn')?.addEventListener('click', () => {
  closeRazorpaySimulatorModal();
  fireSwal({
    icon: 'warning',
    title: 'Payment Cancelled',
    text: 'Your Razorpay transaction was cancelled. No amount was charged.'
  }, 'Razorpay payment cancelled.');
});

document.getElementById('rzp-copy-upi-btn')?.addEventListener('click', () => {
  const vpa = readMerchantUpiConfig().upiId;
  if (!vpa) return;
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(vpa).catch(() => {});
  }
  showToast(`Copied Merchant UPI ID: ${vpa}`);
});

document.getElementById('rzp-switch-cod-btn')?.addEventListener('click', () => {
  if (!pendingRazorpayCheckout) {
    closeRazorpaySimulatorModal();
    return;
  }
  const { orderPayload } = pendingRazorpayCheckout;
  closeRazorpaySimulatorModal();
  const order = completeOrderSubmission({
    ...orderPayload,
    payMethod: 'COD',
    paymentVerified: false,
    paymentStatus: 'Pending COD'
  });
  if (order) {
    fireSwal({
      icon: 'success',
      title: 'Order Placed with Cash on Delivery!',
      html: `Order <strong>#${order.orderId}</strong> is confirmed for <strong>${formatINR(order.total)}</strong> (Pay on Delivery).`,
      confirmButtonText: 'View Order Confirmation'
    }, `COD Order #${order.orderId} Confirmed!`);
  }
});

document.querySelectorAll('[data-switch-rzp-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    selectRazorpayTab(btn.getAttribute('data-switch-rzp-tab') || 'upi');
  });
});

document.getElementById('razorpay-pay-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!pendingRazorpayCheckout) return;
  const upiCfg = readMerchantUpiConfig();
  if (!upiCfg.upiId) {
    fireSwal({
      icon: 'warning',
      title: 'Merchant UPI ID Not Configured',
      text: 'Store Admin must enter a Merchant UPI ID in Admin Settings first, or click Switch to Cash on Delivery (COD).'
    }, 'Merchant UPI ID not configured yet.');
    return;
  }
  const rawUtr = (document.getElementById('rzp-utr-input')?.value || '').trim();
  const cleanUtr = rawUtr.replace(/\s+/g, '');
  if (!/^[A-Za-z0-9]{6,28}$/.test(cleanUtr)) {
    fireSwal({
      icon: 'warning',
      title: 'Enter Valid UPI UTR / Ref ID',
      text: 'Please pay via the QR code or UPI app first, then enter your 12-digit UPI Transaction Reference / UTR number (minimum 6 alphanumeric characters).'
    }, 'Please enter your valid UPI UTR / Reference ID.');
    return;
  }

  const { orderPayload } = pendingRazorpayCheckout;
  const payerVpa = (document.getElementById('rzp-upi-id')?.value || '').trim();
  closeRazorpaySimulatorModal();
  const order = completeOrderSubmission({
    ...orderPayload,
    transactionId: cleanUtr,
    utrNumber: cleanUtr,
    payMethod: payerVpa ? `UPI Direct (${payerVpa})` : 'UPI Direct (QR/App)',
    paymentVerified: false,
    paymentStatus: 'Awaiting Merchant UTR Verification'
  });
  if (order) {
    fireSwal({
      icon: 'success',
      title: 'Order Placed — UTR Submitted!',
      html: `Paid <strong>${formatINR(order.total)}</strong> via UPI.<br>UTR Reference: <code>${cleanUtr}</code><br>Order: <strong>#${order.orderId}</strong> (Awaiting Merchant Verification).`,
      confirmButtonText: 'View Order Confirmation'
    }, `Order #${order.orderId} placed with UTR ${cleanUtr}`);
  }
});

// Continue shopping receipt button
const btnContinueShopping = document.getElementById('btn-continue-shopping');
if (btnContinueShopping) {
  btnContinueShopping.addEventListener('click', () => {
    closeSuccessReceipt();
  });
}

// Footer Info Modal (About Us, FAQs, Shipping, Refund, Privacy, Terms)
const storeInfoModal = document.getElementById('store-info-modal');
const storeInfoTitle = document.getElementById('store-info-title');
const storeInfoBody = document.getElementById('store-info-body');
const storeInfoCloseBtn = document.getElementById('store-info-close-btn');

const STORE_INFO_CONTENT = {
  profile: {
    title: '<i class="fa-regular fa-id-badge"></i> My Profile',
    html: '<h4>Bhuvi Rathore</h4><p><strong>Email:</strong> rathorebhuvi52@gmail.com<br><strong>Phone:</strong> +91 7999510832<br><strong>Membership:</strong> NexusStore Insider</p><h4>Quick Shortcuts</h4><p>Use the top bar or sidebar to view your order history, tracking timelines, and saved wishlist items.</p>'
  },
  addresses: {
    title: '<i class="fa-solid fa-location-dot"></i> Saved Addresses',
    html: '<h4>Default Delivery Address</h4><p><strong>Bhuvi Rathore</strong><br>City Center, Near MPCT Campus<br>Gwalior, Madhya Pradesh - 474001<br>Phone: +91 7999510832</p><p style="color:#64748b;font-size:0.85rem;">You can review or edit shipping details directly during Checkout.</p>'
  },
  contact: {
    title: '<i class="fa-solid fa-envelope"></i> Contact Support',
    html: '<h4>NexusStore Help Desk</h4><p><strong>Email:</strong> rathorebhuvi52@gmail.com<br><strong>Phone:</strong> +91 7999510832<br><strong>Hours:</strong> Mon – Sat, 9:00 AM – 8:00 PM IST</p>'
  },
  about: {
    title: '<i class="fa-solid fa-bag-shopping"></i> About NexusStore',
    html: '<h4>Modern Curated Tech Storefront</h4><p>NexusStore offers verified smartphones, laptops, audio gear, gaming consoles, and productivity accessories with transparent India MRP pricing, variant customization, and instant simulated checkout.</p><h4>Why Shop With Us</h4><p>Built by Bhuvi Rathore as a full-stack e-commerce platform with live search, wishlist persistence, dynamic promo code support, and responsive multi-device design.</p>'
  },
  faqs: {
    title: '<i class="fa-solid fa-circle-question"></i> Help Center &amp; FAQs',
    html: '<h4>How do I apply a promo code?</h4><p>Open your Shopping Cart drawer and enter an active promo code in the coupon field for an instant checkout discount.</p><h4>Can I change storage capacity or color finish?</h4><p>Yes! Click the eye icon or any product card image to open Quick View and customize capacity and color before adding to cart.</p><h4>How do I track an order?</h4><p>Open My Orders and click any order card to inspect the 6-step tracking timeline, AWB number, and downloadable GST invoice.</p>'
  },
  shipping: {
    title: '<i class="fa-solid fa-truck-fast"></i> Shipping Information',
    html: '<h4>Free Express Shipping Nationwide</h4><p>All NexusStore orders qualify for complimentary free express courier shipping across India.</p><h4>Estimated Delivery Window</h4><p>In-stock products dispatch within 24 hours and typically arrive within 2–3 business days.</p>'
  },
  refund: {
    title: '<i class="fa-solid fa-rotate-left"></i> Return &amp; Refund Policy',
    html: '<h4>30-Day Hassle-Free Returns</h4><p>Unused products in original factory packaging with all accessories can be returned within 30 days of delivery.</p><h4>Refund Timeline</h4><p>Approved refunds are processed back to your original UPI, card, or bank payment method within 3–5 business days.</p>'
  },
  privacy: {
    title: '<i class="fa-solid fa-shield-halved"></i> Privacy Policy',
    html: '<h4>Data Protection</h4><p>NexusStore stores cart, wishlist, and order preferences locally in your browser (localStorage) for a seamless experience and does not sell personal contact information.</p>'
  },
  terms: {
    title: '<i class="fa-solid fa-file-contract"></i> Terms &amp; Conditions',
    html: '<h4>Order &amp; Pricing Terms</h4><p>All listed prices are in Indian Rupees (INR). Promotional coupon discounts apply before applicable Indian GST (18% / 28%) calculations at checkout.</p>'
  }
};

function closeStoreInfo() {
  if (storeInfoModal) {
    storeInfoModal.classList.add('hidden');
    setStorefrontScrollLock(false);
  }
}

function openStoreInfoModal(key) {
  const data = STORE_INFO_CONTENT[key];
  if (!data || !storeInfoModal || !storeInfoTitle || !storeInfoBody) return;
  storeInfoTitle.innerHTML = data.title;
  storeInfoBody.innerHTML = data.html;
  storeInfoModal.classList.remove('hidden');
  setStorefrontScrollLock(true);
}

function openWishlistModalView() {
  if (!storeInfoModal || !storeInfoTitle || !storeInfoBody) return;
  storeInfoTitle.innerHTML = `<i class="fa-regular fa-heart"></i> Saved Wishlist (${wishlist.size})`;
  const items = Array.from(wishlist).map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  if (items.length === 0) {
    storeInfoBody.innerHTML = '<h4>Your wishlist is empty</h4><p>Tap the heart icon on any product card to save items for later.</p>';
  } else {
    storeInfoBody.innerHTML = items.map(p => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0;border-bottom:1px solid #e2e8f0;">
          <div style="display:flex;align-items:center;gap:0.7rem;min-width:0;">
            <img src="${p.image}" alt="${p.name}" style="width:42px;height:42px;object-fit:contain;border:1px solid #e2e8f0;border-radius:8px;padding:3px;">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;color:#0f172a;">${p.name}</strong>
              <span style="font-size:0.8rem;color:#4f46e5;font-weight:700;">${formatINR(p.price)}</span>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-sm js-wishlist-qv" data-id="${p.id}">View</button>
        </div>
      `).join('');
    storeInfoBody.querySelectorAll('.js-wishlist-qv').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        closeStoreInfo();
        openQuickView(id);
      });
    });
  }
  storeInfoModal.classList.remove('hidden');
  setStorefrontScrollLock(true);
}

if (storeInfoCloseBtn) {
  storeInfoCloseBtn.addEventListener('click', closeStoreInfo);
}

document.querySelectorAll('.js-footer-info').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const key = link.getAttribute('data-info');
    const routedPages = ['about', 'contact', 'track-order', 'refund', 'privacy', 'terms', 'faqs', 'shipping', 'payment-methods', 'warranty', 'cancellation-policy'];
    if (routedPages.includes(key)) {
      navigateToPage(key);
    } else {
      openStoreInfoModal(key);
    }
  });
});

document.querySelectorAll('.js-footer-filter').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const filterType = link.getAttribute('data-filter');
    currentCategory = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.classList.add('hidden');

    syncCategoryActiveStates('all');

    if (filterType === 'new-arrivals') {
      specialTagFilter = 'tag-new';
      showToast('Showing New Arrivals in NexusStore');
    } else if (filterType === 'best-sellers') {
      specialTagFilter = 'tag-popular';
      showToast('Showing Best Sellers in NexusStore');
    } else {
      specialTagFilter = null;
    }

    if (currentPageState.route !== 'home') {
      navigateToPage('home');
    }
    renderProducts();
    if (filterType === 'categories') {
      openMenuDrawer();
    } else {
      const prodSec = document.getElementById('product-section');
      if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.querySelector('.footer-brand-link')?.addEventListener('click', (e) => {
  if (currentPageState.route !== 'home') {
    e.preventDefault();
    navigateToPage('home');
  }
});

// Close modals & dropdowns on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideSearchSuggestions();
    closeMobileSearchBar();
    closeAccountDropdown();
    closeNotifyDropdown();
    closeMenuDrawer();
    closeCart();
    closeQuickView();
    closeCompareModal();
    closeCheckout();
    closeOrders();
    closeSuccessReceipt();
    closeStoreInfo();
  }
});

// Close modal when clicking on modal backdrop
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.add('hidden');
      setStorefrontScrollLock(false);
    }
  });
});

// Sync Admin catalog/order/coupon updates made in another tab
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('storage', (e) => {
    if (!e || !e.key || ['nexus_admin_products', 'nexus_coupons', 'nexus_orders', 'nexus_store_settings', 'nexus_admin_reviews'].includes(e.key)) {
      applyAdminProductState();
      applyWebsiteSettingsToStorefront();
      renderProducts();
      renderCart();
    }
  });
  window.addEventListener('focus', () => {
    syncStoreConfigFromCloud();
    syncPaymentGatewayStatus();
    syncCurrentUserAccountStatusFromCloud();
  });
}
});

// Shared store API for NexusStore Admin Dashboard (admin.html)
if (typeof window !== 'undefined') {
  window.NexusShared = {
    DEFAULT_PRODUCTS,
    DEFAULT_COUPONS,
    COLOR_HEX_MAP,
    ORDER_TIMELINE_STEPS,
    getProducts: () => PRODUCTS,
    reloadAdminProducts: applyAdminProductState,
    getManagedCoupons,
    resolveActiveCoupon,
    getOrders,
    saveOrders,
    formatINR,
    getProductMeta,
    getProductGstRate,
    buildOrderInvoiceHtml,
    formatOrderTimestamp
  };
}
