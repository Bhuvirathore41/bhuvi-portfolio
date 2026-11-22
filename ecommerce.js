/**
 * NexusStore - Modern E-Commerce Platform JavaScript
 * Full-featured client-side store logic with persistent Cart, Wishlist,
 * Dynamic Filtering, Variant Selectors, Coupon Engine, Quick View, and Simulated Checkout.
 * Developed by Bhuvi Rathore
 */

// ==========================================
// 1. PRODUCT CATALOG DATA (WITH ALL IPHONE VARIANTS)
// ==========================================
const PRODUCTS = [
  // --- LAPTOPS ---
  {
    id: 'p1',
    name: 'MacBook Pro 16" M3 Max',
    category: 'laptops',
    categoryLabel: 'Laptops',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    price: 249999,
    oldPrice: 289999,
    tag: 'tag-popular',
    tagText: 'Bestseller',
    icon: 'fa-laptop',
    rating: 4.9,
    reviews: 142,
    storages: ['512GB SSD', '1TB SSD', '2TB SSD'],
    storagePrices: { '512GB SSD': 0, '1TB SSD': 20000, '2TB SSD': 60000 },
    colors: ['Space Black', 'Silver'],
    description: 'Apple M3 Max chip with 16-core CPU and 40-core GPU, 36GB Unified Memory, 1TB SSD, and Liquid Retina XDR display with ProMotion 120Hz.',
    specs: [
      'Apple M3 Max 16-Core CPU & 40-Core GPU',
      '36GB Unified Memory + 1TB Fast NVMe SSD',
      '16.2" Liquid Retina XDR (1600 nits peak)',
      'Up to 22 Hours Battery Life & MagSafe 3'
    ]
  },

  // --- ALL IPHONE VARIANTS (SMARTPHONES) ---
  // --- NEXT-GEN IPHONE 17 SERIES (2026) ---
  {
    id: 'p2_17promax',
    name: 'iPhone 17 Pro Max',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80',
    price: 159900,
    oldPrice: 174900,
    tag: 'tag-new',
    tagText: 'Next-Gen 2026',
    icon: 'fa-mobile-screen',
    rating: 5.0,
    reviews: 110,
    storages: ['256GB', '512GB', '1TB', '2TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000, '2TB': 80000 },
    colors: ['Cosmic Orange Titanium', 'Deep Blue Titanium', 'Natural Titanium', 'Space Black'],
    description: 'Next-generation iPhone 17 Pro Max powered by the breakthrough A19 Pro 2nm processor with 12GB Unified RAM, triple 48MP periscope telephoto lens system, anti-reflective ceramic shield, and sub-1mm micro bezels.',
    specs: [
      'A19 Pro 2nm Chip with 16-Core Neural Engine',
      '6.9" 120Hz ProMotion Super Retina XDR Display',
      'Triple 48MP Fusion + Periscope Ultra-Zoom Cameras',
      'Anti-Reflective Scratch-Resistant Ceramic Shield 2'
    ]
  },
  {
    id: 'p2_17pro',
    name: 'iPhone 17 Pro',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    price: 134900,
    oldPrice: 149900,
    tag: 'tag-popular',
    tagText: 'Pro Flagship',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 95,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Natural Titanium', 'Deep Blue Titanium', 'Space Black', 'White Titanium'],
    description: 'Compact Pro powerhouse boasting the 6.3-inch edge-to-edge ProMotion display, A19 Pro silicon, aluminum-titanium hybrid cooling chamber, and 24MP Center Stage front camera.',
    specs: [
      'A19 Pro Bionic with Apple Intelligence 2.0',
      '6.3" ProMotion 1-120Hz Always-On OLED',
      '48MP Pro Triple Camera with 4K Spatial Audio',
      'Face ID Under-Display & Action Control'
    ]
  },
  {
    id: 'p2_17air',
    name: 'iPhone 17 Air (Ultra-Slim)',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1575695342320-d2d2d2f9b73f?auto=format&fit=crop&w=800&q=80',
    price: 99900,
    oldPrice: 109900,
    tag: 'tag-new',
    tagText: '5.5mm Slim',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 140,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Sky Blue', 'Silver Cloud', 'Starlight', 'Midnight'],
    description: 'The thinnest iPhone ever engineered at just 5.5mm. Featherlight aerospace aluminum enclosure, 6.6-inch ProMotion display, and A19 performance without compromising battery life.',
    specs: [
      'Revolutionary 5.5mm Ultra-Thin Profile',
      '6.6" 120Hz ProMotion Dynamic Island Display',
      'A19 Next-Gen Architecture with On-Device AI',
      'Single 48MP High-Resolution Fusion Camera'
    ]
  },
  {
    id: 'p2_17',
    name: 'iPhone 17',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=800&q=80',
    price: 82900,
    oldPrice: 92900,
    tag: 'tag-popular',
    tagText: '120Hz Base',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 210,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Lavender', 'Mint Green', 'Ultramarine', 'White', 'Black'],
    description: 'The standard iPhone redefined. Now featuring a smooth 120Hz ProMotion display, A19 Bionic chip, upgraded 24MP selfie camera, and tactile Camera Control button.',
    specs: [
      '6.3" Super Retina XDR with 120Hz ProMotion',
      'A19 Bionic Chip with High-Speed Neural Engine',
      'Dual 48MP Fusion Camera System',
      'All-Day 28-Hour Video Playback Battery'
    ]
  },

  // --- IPHONE 16 SERIES ---
  {
    id: 'p2_16promax',
    name: 'iPhone 16 Pro Max',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
    price: 144900,
    oldPrice: 159900,
    tag: 'tag-new',
    tagText: 'Flagship 2026',
    icon: 'fa-mobile-screen',
    rating: 4.9,
    reviews: 320,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Desert Titanium', 'Natural Titanium', 'Black Titanium', 'White Titanium'],
    description: 'The pinnacle of iPhone innovation. Grade 5 Titanium design, groundbreaking tactile Camera Control button, 48MP Fusion camera with 5x Telephoto, and A18 Pro 3nm chip.',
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
    image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80',
    price: 119900,
    oldPrice: 134900,
    tag: 'tag-popular',
    tagText: 'Pro Power',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 245,
    storages: ['128GB', '256GB', '512GB', '1TB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000, '1TB': 50000 },
    colors: ['Natural Titanium', 'Desert Titanium', 'Black Titanium', 'White Titanium'],
    description: 'Pro performance in a 6.3-inch form factor. Features the A18 Pro processor, advanced 48MP camera system, and ultra-durable titanium construction.',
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
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80',
    price: 89900,
    oldPrice: 99900,
    tag: 'tag-new',
    tagText: 'Big Screen',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 180,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Ultramarine', 'Teal', 'Pink', 'White', 'Black'],
    description: 'Expansive 6.7-inch display packed with the ultra-efficient A18 chip, Camera Control, 48MP Fusion 2-in-1 camera, and best-in-class battery life.',
    specs: [
      '6.7" Super Retina XDR with Ceramic Shield',
      'A18 Next-Gen 3nm Bionic Processor',
      '48MP 2-in-1 Fusion Camera with 2x Telephoto',
      'Up to 27 Hours Video Playback Battery'
    ]
  },
  {
    id: 'p2_16',
    name: 'iPhone 16',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80',
    price: 79900,
    oldPrice: 89900,
    tag: 'tag-popular',
    tagText: 'Latest Base',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 412,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Teal', 'Ultramarine', 'Pink', 'White', 'Black'],
    description: 'Built for Apple Intelligence. Includes the versatile Action Button, Camera Control, 48MP Fusion camera system, and aerospace-grade aluminum enclosure.',
    specs: [
      '6.1" Super Retina XDR with 2000 nits peak',
      'A18 Chip with 16-Core Neural Engine',
      'Spatial Photos & Video Capture for Vision Pro',
      'Action Button for customizable shortcuts'
    ]
  },
  {
    id: 'p2_15promax',
    name: 'iPhone 15 Pro Max',
    category: 'phones',
    categoryLabel: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=800&q=80',
    price: 129900,
    oldPrice: 149900,
    tag: 'tag-deal',
    tagText: '₹20K OFF',
    icon: 'fa-mobile-screen',
    rating: 4.8,
    reviews: 580,
    storages: ['256GB', '512GB', '1TB'],
    storagePrices: { '256GB': 0, '512GB': 20000, '1TB': 40000 },
    colors: ['Blue Titanium', 'Natural Titanium', 'Black Titanium', 'White Titanium'],
    description: 'Forged in titanium with the ground-breaking A17 Pro chip, customizable Action button, and 5x optical telephoto camera.',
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
    image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=800&q=80',
    price: 64990,
    oldPrice: 79900,
    tag: 'tag-deal',
    tagText: '19% OFF',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 620,
    storages: ['128GB', '256GB', '512GB'],
    storagePrices: { '128GB': 0, '256GB': 10000, '512GB': 30000 },
    colors: ['Pink', 'Blue', 'Green', 'Yellow', 'Black'],
    description: 'Features Dynamic Island, 48MP main camera with 2x Telephoto, color-infused glass back, and convenient universal USB-C charging.',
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
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80',
    price: 54990,
    oldPrice: 69900,
    tag: 'tag-deal',
    tagText: 'Great Value',
    icon: 'fa-mobile-screen',
    rating: 4.7,
    reviews: 790,
    storages: ['128GB', '256GB'],
    storagePrices: { '128GB': 0, '256GB': 10000 },
    colors: ['Midnight', 'Starlight', 'Blue', 'Purple', '(PRODUCT)RED'],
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
    image: 'https://images.unsplash.com/photo-1530319067432-f2a729c03db5?auto=format&fit=crop&w=800&q=80',
    price: 42900,
    oldPrice: 49900,
    tag: 'tag-deal',
    tagText: 'Budget King',
    icon: 'fa-mobile-screen',
    rating: 4.6,
    reviews: 350,
    storages: ['64GB', '128GB', '256GB'],
    storagePrices: { '64GB': 0, '128GB': 5000, '256GB': 15000 },
    colors: ['Midnight', 'Starlight', '(PRODUCT)RED'],
    description: 'Iconic compact design with Touch ID home button, driven by the blazing-fast A15 Bionic chip and ultra-fast 5G wireless capabilities.',
    specs: [
      'Compact 4.7" Retina HD display',
      'A15 Bionic Chip (Same as iPhone 13/14)',
      'Touch ID Home Button for secure authentication',
      'IP67 Water Resistance & 5G Cellular'
    ]
  },

  // --- AUDIO, GAMING, ACCESSORIES ---
  {
    id: 'p3',
    name: 'Sony WH-1000XM5 Wireless',
    category: 'audio',
    categoryLabel: 'Audio & Sound',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    price: 26990,
    oldPrice: 34990,
    tag: 'tag-deal',
    tagText: '23% OFF',
    icon: 'fa-headphones',
    rating: 4.8,
    reviews: 310,
    colors: ['Black', 'Silver', 'Midnight Blue'],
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
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
    price: 44990,
    oldPrice: 54990,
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
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    price: 89999,
    oldPrice: 119999,
    tag: 'tag-popular',
    tagText: 'Top Pick',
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
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    price: 17499,
    oldPrice: 19999,
    tag: 'tag-new',
    tagText: 'Custom Mod',
    icon: 'fa-keyboard',
    rating: 4.9,
    reviews: 95,
    colors: ['Carbon Black', 'Silver Grey', 'Shell White'],
    description: 'Full metal QMK/VIA wireless custom mechanical keyboard with double-gasket design, CNC aluminum body, and hot-swappable tactile switches.',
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
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
    price: 46900,
    oldPrice: 52900,
    tag: 'tag-new',
    tagText: 'Series 10',
    icon: 'fa-stopwatch',
    rating: 4.8,
    reviews: 167,
    storages: ['42mm Case', '46mm Case'],
    storagePrices: { '42mm Case': 0, '46mm Case': 3000 },
    colors: ['Jet Black', 'Rose Gold', 'Silver Aluminum'],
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
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    price: 8995,
    oldPrice: 10995,
    tag: 'tag-popular',
    tagText: 'Productivity King',
    icon: 'fa-computer-mouse',
    rating: 4.9,
    reviews: 420,
    colors: ['Graphite Black', 'Pale Grey'],
    description: 'Performance wireless ergonomic mouse with Quiet Clicks, 8,000 DPI track-on-glass sensor, and MagSpeed electromagnetic scroll wheel.',
    specs: [
      '8,000 DPI Sensor (Tracks on any surface)',
      'MagSpeed Scroll: 1,000 lines per second',
      '90% Less Click Noise with Quiet Clicks',
      'Flow Cross-Computer Multi-OS Control'
    ]
  }
];

// ==========================================
// 2. STATE INITIALIZATION
// ==========================================
let cart = [];
let wishlist = new Set();
let appliedCoupon = null; // 'BHUVI10'
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'featured';
let quickViewProduct = null;

// Load persisted state from localStorage
function loadState() {
  try {
    const savedCart = localStorage.getItem('nexus_cart');
    if (savedCart) {
      cart = JSON.parse(savedCart);
    } else {
      // Default initial starter item (iPhone 16 Pro Max Desert Titanium)
      cart = [{
        id: 'p2_16promax',
        cartKey: 'p2_16promax_256GB_Desert Titanium',
        name: 'iPhone 16 Pro Max',
        storage: '256GB',
        color: 'Desert Titanium',
        unitPrice: 144900,
        qty: 1
      }];
    }

    const savedWishlist = localStorage.getItem('nexus_wishlist');
    if (savedWishlist) {
      wishlist = new Set(JSON.parse(savedWishlist));
    }

    const savedCoupon = localStorage.getItem('nexus_coupon');
    if (savedCoupon === 'BHUVI10') {
      appliedCoupon = 'BHUVI10';
    }
  } catch (err) {
    console.warn('Error loading localStorage state', err);
  }
}

function saveCart() {
  try {
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
  } catch (e) {}
}

function saveWishlist() {
  try {
    localStorage.setItem('nexus_wishlist', JSON.stringify(Array.from(wishlist)));
  } catch (e) {}
}

// Format currency in Indian Rupees (₹)
function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

// ==========================================
// 3. UI RENDERING FUNCTIONS
// ==========================================

// Render Product Catalog Cards
function renderProducts() {
  const grid = document.getElementById('products-grid');
  const countLabel = document.getElementById('catalog-count-label');
  if (!grid) return;

  // Filter by category
  let list = PRODUCTS.filter(p => {
    if (currentCategory !== 'all' && p.category !== currentCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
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

      if (!matchName && !matchCat && !matchDesc && !matchSpecs && !allWordsMatch) return false;
    }
    return true;
  });

  // Sort
  if (currentSort === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }

  // Update counter
  if (countLabel) {
    countLabel.textContent = `Showing ${list.length} of ${PRODUCTS.length} premium products & iPhone variants`;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
        <i class="fa-solid fa-box-open" style="font-size: 3.5rem; color: #94a3b8; margin-bottom: 1rem;"></i>
        <h3>No matching products found</h3>
        <p style="color: #64748b; margin-top: 0.5rem;">Try adjusting your search terms or selecting a different category.</p>
        <button class="btn btn-primary btn-sm" style="margin-top: 1.25rem;" onclick="resetFilters()">
          <i class="fa-solid fa-rotate-left"></i> Reset All Filters
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(product => {
    const isWishlisted = wishlist.has(product.id);
    const inCartItem = cart.find(item => item.id === product.id);

    return `
      <article class="product-card" data-id="${product.id}">
        <!-- Top Badges -->
        <div class="card-top-badges">
          <span class="product-tag ${product.tag}">${product.tagText}</span>
          <button class="btn-wishlist-card ${isWishlisted ? 'active' : ''}" 
                  data-action="wishlist" 
                  data-id="${product.id}" 
                  title="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>

        <!-- Product Image / Icon Box -->
        <div class="product-img-box" data-action="quickview" data-id="${product.id}">
          <img src="${product.image}" 
               alt="${product.name}" 
               class="product-img" 
               loading="lazy" 
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="product-fallback-icon" style="display: none; align-items: center; justify-content: center; height: 100%; width: 100%;">
            <i class="fa-solid ${product.icon} product-icon-large"></i>
          </div>
        </div>

        <!-- Product Info Body -->
        <div class="product-info">
          <div class="product-category-name">${product.categoryLabel}</div>
          <h3 class="product-title" data-action="quickview" data-id="${product.id}">${product.name}</h3>

          <div class="product-rating">
            <span class="stars">★★★★★</span>
            <span>${product.rating} (${product.reviews})</span>
          </div>

          <div class="product-price-row">
            <span class="price-current">${formatINR(product.price)}</span>
            <span class="price-old">${formatINR(product.oldPrice)}</span>
          </div>

          ${product.storages ? `
            <div class="card-variant-snippet">
              <i class="fa-solid fa-layer-group"></i>
              <span>${product.storages.length} Capacities • ${product.colors ? product.colors.length + ' Colors' : ''}</span>
            </div>
          ` : ''}

          <div class="product-actions">
            <button class="btn btn-primary btn-add-cart" data-action="add-cart" data-id="${product.id}">
              <i class="fa-solid fa-cart-plus"></i> ${inCartItem ? `Added (${inCartItem.qty})` : 'Add to Cart'}
            </button>
            <button class="btn-quick-view" data-action="quickview" data-id="${product.id}" title="Quick View & Customize Variants">
              <i class="fa-solid fa-eye"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Render Cart Drawer & Calculate Subtotal / Discounts / Tax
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
  const summaryTax = document.getElementById('summary-tax');
  const summaryTotal = document.getElementById('summary-total');
  const couponAppliedTag = document.getElementById('coupon-applied-tag');
  const checkoutDisplay = document.getElementById('checkout-amount-display');

  // Total quantity count
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountBadges.forEach(badge => {
    if (badge) badge.textContent = totalQty;
  });

  if (!drawerBody) return;

  if (cart.length === 0) {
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
    if (summaryTax) summaryTax.textContent = '₹0';
    if (summaryTotal) summaryTotal.textContent = '₹0';
    if (checkoutDisplay) checkoutDisplay.textContent = '₹0';
    return;
  }

  // Calculate numbers
  let subtotal = 0;
  drawerBody.innerHTML = cart.map(item => {
    const prod = PRODUCTS.find(p => p.id === item.id) || PRODUCTS[0];
    const itemPrice = item.unitPrice || prod.price;
    const itemTotal = itemPrice * item.qty;
    subtotal += itemTotal;
    const itemKey = item.cartKey || item.id;
    const variantTag = [item.storage, item.color].filter(Boolean).join(' • ');

    return `
      <div class="cart-item" data-key="${itemKey}">
        <div class="cart-item-img">
          <img src="${prod.image}" alt="${prod.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <i class="fa-solid ${prod.icon}" style="display: none;"></i>
        </div>
        <div class="cart-item-details">
          <h4>${prod.name}</h4>
          ${variantTag ? `<div style="font-size: 0.76rem; color: #64748b; margin-bottom: 0.25rem;"><i class="fa-solid fa-tag" style="font-size: 0.68rem; color: #4f46e5;"></i> ${variantTag}</div>` : ''}
          <div class="cart-item-price">${formatINR(itemPrice)}</div>
          <div class="cart-qty-controls">
            <button class="btn-qty" data-action="qty-decrease" data-key="${itemKey}">-</button>
            <span class="qty-num">${item.qty}</span>
            <button class="btn-qty" data-action="qty-increase" data-key="${itemKey}">+</button>
          </div>
        </div>
        <button class="btn-remove-item" data-action="remove-item" data-key="${itemKey}" title="Remove item">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `;
  }).join('');

  // Discount calculation
  let discount = 0;
  if (appliedCoupon === 'BHUVI10') {
    discount = Math.round(subtotal * 0.10);
    if (discountLine) discountLine.style.display = 'flex';
    if (summaryDiscount) summaryDiscount.textContent = `-${formatINR(discount)}`;
    if (couponAppliedTag) couponAppliedTag.classList.remove('hidden');
  } else {
    if (discountLine) discountLine.style.display = 'none';
    if (couponAppliedTag) couponAppliedTag.classList.add('hidden');
  }

  const taxableAmount = Math.max(0, subtotal - discount);
  const gst = Math.round(taxableAmount * 0.18);
  const grandTotal = taxableAmount + gst;

  if (summarySubtotal) summarySubtotal.textContent = formatINR(subtotal);
  if (summaryShipping) summaryShipping.textContent = 'FREE';
  if (summaryTax) summaryTax.textContent = formatINR(gst);
  if (summaryTotal) summaryTotal.textContent = formatINR(grandTotal);
  if (checkoutDisplay) checkoutDisplay.textContent = formatINR(grandTotal);
}

// Update Wishlist Badge
function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-count');
  if (badge) badge.textContent = wishlist.size;
}

// Reset filters
window.resetFilters = function() {
  currentCategory = 'all';
  searchQuery = '';
  currentSort = 'featured';

  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const searchClear = document.getElementById('search-clear-btn');
  if (searchClear) searchClear.classList.add('hidden');

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = 'featured';

  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === 'all');
  });

  renderProducts();
};

// ==========================================
// 4. MODALS & DRAWER INTERACTIONS
// ==========================================

// Cart Drawer open/close
function openCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (drawer && overlay) {
    drawer.classList.add('open');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (drawer && overlay) {
    drawer.classList.remove('open');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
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

// Quick View Modal with Interactive Storage & Color Selectors
function openQuickView(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  quickViewProduct = prod;

  const modal = document.getElementById('quick-view-modal');
  const title = document.getElementById('qv-title');
  const name = document.getElementById('qv-name');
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
  if (category) category.textContent = prod.categoryLabel;
  if (oldPrice) oldPrice.textContent = formatINR(prod.oldPrice);
  if (ratingCount) ratingCount.textContent = `(${prod.reviews} customer reviews)`;
  if (desc) desc.textContent = prod.description;

  const pct = Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100);
  if (discount) discount.textContent = `${pct}% OFF`;

  if (imgBox) {
    imgBox.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}" class="qv-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
      <i class="fa-solid ${prod.icon} qv-icon" style="display: none;"></i>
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

  // --- Dynamic Variant Options ---
  let selectedStorage = prod.storages ? prod.storages[0] : null;
  let selectedColor = prod.colors ? prod.colors[0] : null;

  function updateQuickViewPrice() {
    let currentPrice = prod.price;
    if (selectedStorage && prod.storagePrices && prod.storagePrices[selectedStorage]) {
      currentPrice += prod.storagePrices[selectedStorage];
    }
    if (price) price.textContent = formatINR(currentPrice);
    quickViewProduct._currentVariantPrice = currentPrice;
    quickViewProduct._selectedStorage = selectedStorage;
    quickViewProduct._selectedColor = selectedColor;
  }

  // Handle storage pills
  const storagePillsWrap = document.getElementById('qv-storage-pills');
  const vgStorage = document.getElementById('vg-storage');
  if (storagePillsWrap && vgStorage) {
    if (prod.storages && prod.storages.length > 0) {
      vgStorage.style.display = 'flex';
      storagePillsWrap.innerHTML = prod.storages.map((s, idx) => `
        <button class="v-pill ${idx === 0 ? 'active' : ''}" data-storage="${s}">${s}</button>
      `).join('');

      storagePillsWrap.querySelectorAll('.v-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          storagePillsWrap.querySelectorAll('.v-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          selectedStorage = pill.getAttribute('data-storage');
          updateQuickViewPrice();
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
      colorPillsWrap.innerHTML = prod.colors.map((c, idx) => `
        <button class="v-pill ${idx === 0 ? 'active' : ''}" data-color="${c}">${c}</button>
      `).join('');

      colorPillsWrap.querySelectorAll('.v-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          colorPillsWrap.querySelectorAll('.v-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          selectedColor = pill.getAttribute('data-color');
          updateQuickViewPrice();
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
    document.body.style.overflow = 'hidden';
  }
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  quickViewProduct = null;
}

// Checkout Modal
function openCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty! Add items to checkout.', false);
    return;
  }
  closeCart();
  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeCheckout() {
  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// My Orders Modal
function getOrders() {
  try {
    const saved = localStorage.getItem('nexus_orders');
    if (saved) return JSON.parse(saved);
  } catch (e) {}

  return [
    {
      orderId: 'ORD-84920',
      date: 'May 12, 2026',
      items: [
        { name: 'iPhone 16 Pro Max (256GB • Desert Titanium)', qty: 1, price: 144900 }
      ],
      total: 170982,
      status: 'Delivered',
      address: 'City Center, Gwalior, MP'
    }
  ];
}

function saveOrders(orders) {
  try {
    localStorage.setItem('nexus_orders', JSON.stringify(orders));
  } catch (e) {}
}

function openOrders() {
  const modal = document.getElementById('orders-modal');
  const body = document.getElementById('orders-list-body');
  if (!modal || !body) return;

  const orders = getOrders();

  if (orders.length === 0) {
    body.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem;">
        <i class="fa-solid fa-box-open" style="font-size: 3rem; color: #94a3b8; margin-bottom: 0.85rem;"></i>
        <h4>No past orders found</h4>
        <p style="color: #64748b;">Once you complete a purchase, your simulated order status and receipts will show up here.</p>
      </div>
    `;
  } else {
    body.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 1.25rem;">
        ${orders.map(ord => `
          <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.25rem; background: #ffffff;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; border-bottom: 1px solid #f1f5f9; padding-bottom: 0.5rem;">
              <div>
                <strong style="color: #4f46e5; font-size: 1rem;">#${ord.orderId}</strong>
                <span style="color: #64748b; font-size: 0.82rem; margin-left: 0.5rem;"><i class="fa-regular fa-calendar"></i> ${ord.date}</span>
              </div>
              <span style="font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.65rem; border-radius: 999px; background: ${ord.status === 'Delivered' ? '#dcfce7' : '#e0e7ff'}; color: ${ord.status === 'Delivered' ? '#15803d' : '#4338ca'};">
                <i class="fa-solid ${ord.status === 'Delivered' ? 'fa-check' : 'fa-truck-fast'}"></i> ${ord.status}
              </span>
            </div>
            
            <div style="margin-bottom: 0.75rem;">
              ${ord.items.map(it => `
                <div style="display: flex; justify-content: space-between; font-size: 0.88rem; padding: 0.25rem 0;">
                  <span>${it.name} <strong style="color: #64748b;">x${it.qty}</strong></span>
                  <strong>${formatINR(it.price * it.qty)}</strong>
                </div>
              `).join('')}
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 0.6rem; font-size: 0.92rem;">
              <span style="color: #64748b;">Total Paid:</span>
              <strong style="color: #0f172a; font-size: 1.1rem;">${formatINR(ord.total)}</strong>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeOrders() {
  const modal = document.getElementById('orders-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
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

  if (idEl) idEl.textContent = `#${order.orderId}`;
  if (nameEl) nameEl.textContent = order.name;
  if (cityEl) cityEl.textContent = `${order.city}, ${order.state}`;
  if (totalEl) totalEl.textContent = formatINR(order.total);

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeSuccessReceipt() {
  const modal = document.getElementById('order-success-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// ==========================================
// 5. EVENT HANDLERS & CART ACTIONS
// ==========================================

// Add product to cart with variant support
function addToCart(productId, qty = 1, variantOpts = null) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const storage = variantOpts?.storage || (prod.storages ? prod.storages[0] : null);
  const color = variantOpts?.color || (prod.colors ? prod.colors[0] : null);
  const addPrice = (storage && prod.storagePrices && prod.storagePrices[storage]) || 0;
  const unitPrice = variantOpts?.price || (prod.price + addPrice);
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
  renderCart();
  renderProducts();

  const variantLabel = [storage, color].filter(Boolean).join(' • ');
  showToast(`Added ${prod.name}${variantLabel ? ` (${variantLabel})` : ''} to cart!`);
}

// Remove from cart by cartKey or id
function removeFromCart(cartKey) {
  cart = cart.filter(item => (item.cartKey || item.id) !== cartKey);
  saveCart();
  renderCart();
  renderProducts();
  showToast('Item removed from cart.');
}

// Modify cart quantity by cartKey
function updateCartQty(cartKey, delta) {
  const item = cart.find(i => (i.cartKey || i.id) === cartKey);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(cartKey);
  } else {
    saveCart();
    renderCart();
    renderProducts();
  }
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
function applyCouponCode() {
  const input = document.getElementById('coupon-input');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (code === 'BHUVI10') {
    appliedCoupon = 'BHUVI10';
    try { localStorage.setItem('nexus_coupon', 'BHUVI10'); } catch(e){}
    renderCart();
    showToast('Promo code BHUVI10 applied! 10% discount added.');
    input.value = '';
  } else if (code === '') {
    showToast('Please enter a promo code (Try BHUVI10).', false);
  } else {
    showToast(`Code "${code}" is invalid or expired. Try "BHUVI10".`, false);
  }
}

function removeCouponCode() {
  appliedCoupon = null;
  try { localStorage.removeItem('nexus_coupon'); } catch(e){}
  renderCart();
  showToast('Coupon code removed.');
}

// ==========================================
// 6. DOM SETUP & LISTENER ATTACHMENT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderProducts();
  renderCart();
  updateWishlistBadge();

  // Search input live filtering
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (searchClear) {
        searchClear.classList.toggle('hidden', searchQuery.length === 0);
      }
      renderProducts();
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      searchClear.classList.add('hidden');
      renderProducts();
    });
  }

  // Category navigation tabs
  const categoryContainer = document.querySelector('.category-container');
  if (categoryContainer) {
    categoryContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;

      document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentCategory = btn.getAttribute('data-cat') || 'all';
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

  // View Coupons Banner Button
  const btnViewCoupons = document.getElementById('btn-view-coupons');
  if (btnViewCoupons) {
    btnViewCoupons.addEventListener('click', () => {
      showToast('Exclusive 10% OFF code: BHUVI10 — Auto-copied to clipboard!');
      navigator.clipboard?.writeText('BHUVI10');
    });
  }

  // Cart drawer open button
  const btnCartToggle = document.getElementById('btn-cart-toggle');
  if (btnCartToggle) {
    btnCartToggle.addEventListener('click', openCart);
  }

  // Cart drawer close
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartOverlay = document.getElementById('cart-drawer-overlay');
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  // Cart actions delegation (qty +/-, remove)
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
      } else if (action === 'remove-item') {
        removeFromCart(key);
      }
    });
  }

  // Products grid delegation (add to cart, wishlist, quickview)
  const productsGrid = document.getElementById('products-grid');
  if (productsGrid) {
    productsGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;

      const action = target.getAttribute('data-action');
      const id = target.getAttribute('data-id');

      if (action === 'add-cart') {
        addToCart(id, 1);
      } else if (action === 'wishlist') {
        toggleWishlist(id);
      } else if (action === 'quickview') {
        openQuickView(id);
      }
    });
  }

  // Wishlist Navbar Button
  const btnWishlist = document.getElementById('btn-wishlist');
  if (btnWishlist) {
    btnWishlist.addEventListener('click', () => {
      if (wishlist.size === 0) {
        showToast('Your wishlist is empty. Tap the heart on any card to save!', false);
      } else {
        showToast(`You have ${wishlist.size} item(s) saved in your wishlist!`);
      }
    });
  }

  // Orders Toggle Button
  const btnOrders = document.getElementById('btn-orders-toggle');
  if (btnOrders) {
    btnOrders.addEventListener('click', openOrders);
  }
  const ordersCloseBtn = document.getElementById('orders-close-btn');
  if (ordersCloseBtn) ordersCloseBtn.addEventListener('click', closeOrders);

  // Coupon apply & remove buttons
  const btnApplyCoupon = document.getElementById('btn-apply-coupon');
  const btnRemoveCoupon = document.getElementById('btn-remove-coupon');
  if (btnApplyCoupon) btnApplyCoupon.addEventListener('click', applyCouponCode);
  if (btnRemoveCoupon) btnRemoveCoupon.addEventListener('click', removeCouponCode);

  // Quick View Modal
  const qvCloseBtn = document.getElementById('qv-close-btn');
  if (qvCloseBtn) qvCloseBtn.addEventListener('click', closeQuickView);

  const qvAddCartBtn = document.getElementById('qv-add-cart-btn');
  if (qvAddCartBtn) {
    qvAddCartBtn.addEventListener('click', () => {
      if (quickViewProduct) {
        addToCart(quickViewProduct.id, 1, {
          storage: quickViewProduct._selectedStorage,
          color: quickViewProduct._selectedColor,
          price: quickViewProduct._currentVariantPrice
        });
        closeQuickView();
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

  // Checkout Form Submission (Simulate Order Placement)
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (cart.length === 0) {
        showToast('Cart is empty!', false);
        return;
      }

      const name = document.getElementById('ship-name').value;
      const phone = document.getElementById('ship-phone').value;
      const address = document.getElementById('ship-address').value;
      const city = document.getElementById('ship-city').value;
      const state = document.getElementById('ship-state').value;
      const pin = document.getElementById('ship-pin').value;
      const payMethod = document.querySelector('input[name="pay-method"]:checked')?.value || 'Instant UPI';

      // Calculate total
      let subtotal = 0;
      const orderItems = cart.map(item => {
        const prod = PRODUCTS.find(p => p.id === item.id);
        const itemPrice = item.unitPrice || (prod ? prod.price : 0);
        const itemTotal = itemPrice * item.qty;
        subtotal += itemTotal;
        const variantTag = [item.storage, item.color].filter(Boolean).join(' • ');
        return {
          id: item.id,
          name: prod ? (prod.name + (variantTag ? ` (${variantTag})` : '')) : 'Tech Item',
          qty: item.qty,
          price: itemPrice
        };
      });

      let discount = appliedCoupon === 'BHUVI10' ? Math.round(subtotal * 0.10) : 0;
      let gst = Math.round((subtotal - discount) * 0.18);
      let grandTotal = (subtotal - discount) + gst;

      const randomOrderId = 'ORD-' + Math.floor(10000 + Math.random() * 90000);
      const newOrder = {
        orderId: randomOrderId,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: orderItems,
        total: grandTotal,
        status: 'Processing (Shipment Scheduled)',
        name: name,
        city: city,
        state: state,
        address: `${address}, ${city}, ${state} - ${pin}`,
        phone: phone,
        payMethod: payMethod
      };

      // Save to order history
      const currentOrders = getOrders();
      currentOrders.unshift(newOrder);
      saveOrders(currentOrders);

      // Clear cart
      cart = [];
      appliedCoupon = null;
      saveCart();
      try { localStorage.removeItem('nexus_coupon'); } catch(e){}
      renderCart();
      renderProducts();

      // Close checkout, open receipt
      closeCheckout();
      openSuccessReceipt(newOrder);
    });
  }

  // Continue shopping receipt button
  const btnContinueShopping = document.getElementById('btn-continue-shopping');
  if (btnContinueShopping) {
    btnContinueShopping.addEventListener('click', () => {
      closeSuccessReceipt();
    });
  }

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeQuickView();
      closeCheckout();
      closeOrders();
      closeSuccessReceipt();
    }
  });

  // Close modal when clicking on modal backdrop
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  });
});
