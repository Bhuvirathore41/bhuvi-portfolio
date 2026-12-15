/**
 * Nexus Operations Desk - Standalone Store Catalog & Order Helpers (store-shared.js)
 * Extracted for independent deployment away from the customer website.
 */

const STORE_ADMIN_EMAIL = 'rathorebhuvi52@gmail.com';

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
  'Aqua Blue': '#0ea5e9'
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
    colorImages: { 'Eclipse Gray': 'assets/products/laptop-rog-zephyrus.jpg' },
    description: 'Ultra-slim CNC aluminum gaming & creator laptop featuring a 240Hz ROG Nebula OLED display, Intel Core Ultra 9 processor, and RTX 4070 graphics.',
    specs: ['16" 2.5K 240Hz ROG Nebula OLED Display', 'Intel Core Ultra 9 + NVIDIA RTX 4070 GPU', 'Slash Lighting CNC Aluminum Chassis (1.85kg)', 'Tri-Fan Cooling with Liquid Metal Thermal Compound']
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
    colorImages: { 'Platinum Silver': 'assets/products/laptop-dell-xps15.jpg' },
    description: 'Precision-crafted 15.6-inch 3.5K InfinityEdge OLED touchscreen laptop paired with a woven carbon-fiber palm rest and quad studio speakers.',
    specs: ['15.6" 3.5K InfinityEdge OLED Anti-Reflective Touch', 'Intel Core i7 H-Series + 32GB DDR5 Support', 'CNC Machined Aluminum & Carbon-Fiber Deck', 'Dual Thunderbolt 4 Ports & SD Card Reader']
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
    colorImages: { 'Carbon Black': 'assets/products/laptop-thinkpad-x1.jpg' },
    description: 'Featherlight 1.09kg MIL-STD-810H business flagship engineered with recycled carbon fiber, legendary tactile keyboard, and dual Thunderbolt 4.',
    specs: ['14" 2.8K 120Hz OLED Anti-Glare Display', 'MIL-STD-810H Certified Carbon Weave Chassis', 'Dolby Voice AI Mic Array & FHD IR Privacy Camera', 'Rapid Charge (0–80% in 60 Mins) Ultrabook']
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
    colorImages: { 'Nightfall Black': 'assets/products/laptop-hp-spectre.jpg' },
    description: 'Gem-cut convertible 2-in-1 laptop featuring a 360-degree hinge, 9MP AI privacy camera, haptic ForcePad, and vivid 2.8K IMAX Enhanced OLED screen.',
    specs: ['14" 2.8K 120Hz OLED Touchscreen (360° Hinge)', 'Intel Evo Core Ultra 7 + Intel Arc Graphics', 'HP Rechargeable Tilt Pen Compatible', 'Poly Studio Tuned Quad Speakers & Wi-Fi 7']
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
    image: 'assets/products/ps5-slim-1tb.webp',
    price: 44990,
    oldPrice: 49990,
    tag: 'tag-deal',
    tagText: 'Deal of the Day',
    icon: 'fa-gamepad',
    rating: 4.9,
    reviews: 540,
    storages: ['1TB Slim Digital', '1TB Slim Disc Edition'],
    storagePrices: { '1TB Slim Digital': 0, '1TB Slim Disc Edition': 10000 },
    colors: ['Classic White'],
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
    colorImages: { 'Cloud White': 'assets/products/audio-airpods-pro2.jpg' },
    description: 'Powered by the Apple H2 chip for up to 2x Active Noise Cancellation, Adaptive Audio, Personalized Spatial Audio, and IP54 dust & water resistance.',
    specs: ['Apple H2 Headphone Chip + Precision U1 Case', 'Up to 2x Active Noise Cancellation & Transparency', 'MagSafe USB-C Case with Precision Finding Speaker', 'Up to 30 Hours Total Listening Time']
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
    colorImages: { 'Sandstone White': 'assets/products/audio-bose-qc-ultra.jpg' },
    description: 'Breakthrough Bose Immersive Audio meets CustomTune acoustic calibration and plush protein-leather cushions for effortless all-day studio silence.',
    specs: ['CustomTune World-Class Noise Cancellation', 'Bose Immersive Spatial Audio + Snapdragon Sound', 'Up to 24 Hours Battery Life & Multipoint Bluetooth', 'Foldable Aluminum Yoke with Luxe Carry Case']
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
    colorImages: { 'Classic White': 'assets/products/gaming-switch-oled.jpg' },
    description: '7-inch vibrant OLED handheld & docked home gaming system featuring a wide adjustable stand, wired LAN dock, and detachable Joy-Con controllers.',
    specs: ['7.0-Inch Vibrant OLED Touchscreen Display', 'Play Handheld, Tabletop, or Docked TV Modes', '64GB Internal Storage + Wired LAN Dock', 'Up to 9 Hours Battery Life']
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
    colorImages: { 'Matte Black': 'assets/products/gaming-rog-ally.jpg' },
    description: 'Next-gen Windows 11 portable gaming powerhouse equipped with AMD Ryzen Z1 Extreme, massive 80Wh battery, 24GB LPDDR5X RAM, and 120Hz VRR panel.',
    specs: ['AMD Ryzen Z1 Extreme + 24GB 7500MHz RAM', '7" FHD 120Hz FreeSync Premium Touchscreen', 'Massive 80Wh Long-Endurance Battery + Dual USB-C', '1TB M.2 2280 SSD with Zero Gravity Thermal System']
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
    colorImages: { 'Obsidian': 'assets/products/acc-anker-maggo.jpg' },
    description: 'Official Qi2-certified 15W ultra-fast magnetic wireless power bank featuring a live smart LCD battery gauge, kickstand, and 27W USB-C PD bidirectional port.',
    specs: ['Certified Qi2 15W Magnetic Wireless Fast Charge', '10,000mAh High-Density Cell + Smart LCD Display', 'Integrated Foldable Hands-Free Kickstand', 'ActiveShield 2.0 Real-Time Thermal Protection']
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
    colorImages: { 'Matte White': 'assets/products/acc-belkin-3in1.jpg' },
    description: 'Architectural weighted desk dock simultaneously fast-charging iPhone, Apple Watch, and AirPods via official magnetic MagSafe alignment.',
    specs: ['15W Official MagSafe Fast Wireless Charging', 'Dedicated Apple Watch Fast-Charge Magnetic Puck', 'StandBy Mode Landscape Desk Support', 'Weighted Stainless Steel & Soft-Touch Base']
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
    colorImages: { 'Cloud White': 'assets/products/acc-magic-trackpad.jpg' },
    description: 'Wireless and rechargeable Force Touch glass trackpad bringing full Multi-Touch macOS gestures to any Mac Studio, MacBook desk dock, or iPad setup.',
    specs: ['Edge-to-Edge Multi-Touch Glass Surface', 'Sub-Surface Force Touch Haptic Pressure Sensors', 'USB-C Fast Charging (1+ Month Battery Life)', 'Automatic Bluetooth Pairing with macOS & iPadOS']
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
    colorImages: { 'Matte Black': 'assets/products/acc-razer-blackwidow.jpg' },
    description: 'Flagship mechanical desktop keyboard equipped with a programmable Razer Command Dial, 8 dedicated macro keys, plush leatherette wrist rest, and per-key Chroma RGB.',
    specs: ['Programmable Command Dial + 8 Macro Keys', '5052 Aluminum Alloy Top Case with Doubleshot ABS Caps', 'Magnetic Leatherette Wrist Rest with Underglow', '8,000Hz HyperPolling Wired + Dual USB Passthrough']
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

function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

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
      <p style="margin:4px 0 0;color:#475569;font-size:13px;">Retail Tax Invoice (Simulated Demo Receipt)</p>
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

if (typeof window !== 'undefined') {
  applyAdminProductState();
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
    normalizeOrderRecord,
    resolveOrderTrackingStep,
    formatINR,
    getProductMeta,
    getProductGstRate,
    buildOrderInvoiceHtml,
    formatOrderTimestamp
  };
}
