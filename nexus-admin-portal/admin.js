/**
 * NexusStore Admin Dashboard Controller (admin.js)
 * Manages Authentication, Store Analytics, Order Status Tracking,
 * Product Catalog CRUD, and Promo Coupons synced via localStorage.
 */

const ADMIN_EMAIL = 'rathorebhuvi52@gmail.com';

const FA_TO_LUCIDE_MAP = {
  'fa-shield-halved': 'shield-check',
  'fa-gauge-high': 'layout-dashboard',
  'fa-box-open': 'package',
  'fa-circle-plus': 'plus-circle',
  'fa-layer-group': 'layers',
  'fa-warehouse': 'warehouse',
  'fa-bag-shopping': 'shopping-bag',
  'fa-clock': 'clock',
  'fa-gears': 'settings-2',
  'fa-truck-fast': 'truck',
  'fa-circle-check': 'check-circle-2',
  'fa-ban': 'ban',
  'fa-rotate-left': 'rotate-ccw',
  'fa-users': 'users',
  'fa-star': 'star',
  'fa-sack-dollar': 'wallet',
  'fa-credit-card': 'credit-card',
  'fa-file-invoice-dollar': 'file-spreadsheet',
  'fa-money-bill-transfer': 'arrow-left-right',
  'fa-chart-line': 'trending-up',
  'fa-ranking-star': 'award',
  'fa-user-chart': 'user-check',
  'fa-ticket': 'ticket',
  'fa-percent': 'percent',
  'fa-bullhorn': 'megaphone',
  'fa-user-shield': 'shield',
  'fa-key': 'key-round',
  'fa-gear': 'settings',
  'fa-right-from-bracket': 'log-out',
  'fa-bell': 'bell',
  'fa-plug': 'plug',
  'fa-rotate': 'refresh-cw',
  'fa-crown': 'crown',
  'fa-indian-rupee-sign': 'indian-rupee',
  'fa-receipt': 'receipt',
  'fa-boxes-stacked': 'boxes',
  'fa-hourglass-half': 'hourglass',
  'fa-chart-column': 'bar-chart-3',
  'fa-route': 'git-branch',
  'fa-fire': 'flame',
  'fa-clock-rotate-left': 'history',
  'fa-store': 'store'
};

function refreshLucideIcons() {
  if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;
  document.querySelectorAll('#admin-shell i[class*="fa-"]').forEach(el => {
    if (el.getAttribute('data-lucide')) return;
    const classes = String(el.className || '').split(/\s+/);
    const faMatch = classes.find(c => FA_TO_LUCIDE_MAP[c]);
    if (faMatch) {
      el.setAttribute('data-lucide', FA_TO_LUCIDE_MAP[faMatch]);
    }
  });
  if (typeof window !== 'undefined' && window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}
const ADMIN_ROLES = { CUSTOMER: 'customer', ADMIN: 'admin', SUPER_ADMIN: 'super_admin' };
const ADMIN_SESSION_KEY = 'nexus_admin_session';
const ADMIN_PRODUCTS_KEY = 'nexus_admin_products';
const ADMIN_COUPONS_KEY = 'nexus_coupons';
const ADMIN_PIN_STORAGE_KEY = 'nexus_admin_pin';
const ADMIN_API_BASE_KEY = 'nexus_admin_api_base';
const ADMIN_CATEGORIES_KEY = 'nexus_admin_categories';
const ADMIN_REVIEWS_KEY = 'nexus_admin_reviews';
const ADMIN_SETTINGS_KEY = 'nexus_store_settings';
const ADMIN_CUSTOMERS_KEY = 'nexus_admin_customers';
const ADMIN_CUSTOM_PWD_KEY = 'nexus_admin_custom_password';
const ADMIN_RECOVERY_PHONE = '7999510832';
const VALID_ADMIN_PINS = ['admin123', '2026', 'bhuvi2026'];

const DEFAULT_ADMIN_CATEGORIES = [
  { slug: 'phones', label: 'Smartphones', desc: 'iPhone, Galaxy, Pixel, Oppo, Vivo, OnePlus & Xiaomi', active: true },
  { slug: 'laptops', label: 'Laptops', desc: 'MacBook Pro & Creator Workstations', active: true },
  { slug: 'audio', label: 'Audio & Sound', desc: 'ANC Headphones & Spatial Audio', active: true },
  { slug: 'gaming', label: 'Gaming', desc: 'Consoles & High-Refresh Monitors', active: true },
  { slug: 'accessories', label: 'Accessories', desc: 'Keyboards, Mice & Wearables', active: true },
  { slug: 'fashion', label: 'Fashion', desc: 'Sneakers, Denim Jackets & Luxury Bags', active: true },
  { slug: 'food', label: 'Food & Grocery', desc: 'Artisanal Coffee, Almonds & Raw Honey', active: true },
  { slug: 'beauty', label: 'Beauty & Care', desc: 'Serums, Fragrances & Dermatological UV Care', active: true },
  { slug: 'home', label: 'Home & Living', desc: 'Smart Lamps, Egyptian Cotton & Cast Iron', active: true },
  { slug: 'appliances', label: 'Appliances', desc: 'Air Fryers, Air Purifiers & Espresso Makers', active: true },
  { slug: 'sports', label: 'Sports & Fitness', desc: 'Cricket Bats, GPS Watches & Dumbbells', active: true }
];

const DEFAULT_ADMIN_REVIEWS = [
  { id: 'rev_1', author: 'Aarav Sharma', city: 'Bengaluru', product: 'iPhone 17 Pro Max', rating: 5.0, quote: 'Fast delivery and genuine sealed Apple box. Variant selection made picking Titanium finishes super smooth.', visible: true },
  { id: 'rev_2', author: 'Priya Kulkarni', city: 'Pune', product: 'MacBook Pro 16" M3 Max', rating: 5.0, quote: 'Ordered my MacBook Pro M3 Max setup during Exclusive Deals and saved over ₹20,000. Super clean UPI checkout experience.', visible: true },
  { id: 'rev_3', author: 'Rohan Verma', city: 'Delhi NCR', product: 'Sony WH-1000XM5', rating: 4.9, quote: 'Sony WH-1000XM5 deal price beat every major marketplace, and order tracking showed up right away in My Orders.', visible: true },
  { id: 'rev_4', author: 'Neha Singh', city: 'Hyderabad', product: 'Keychron Q1 Pro', rating: 4.9, quote: 'Picked up both the Keychron Q1 Pro keyboard and MX Master 3S mouse here. Fast packaging, genuine warranty, and zero hassle.', visible: true }
];

const DEFAULT_WEBSITE_SETTINGS = {
  storeName: 'NexusStore',
  supportEmail: 'rathorebhuvi52@gmail.com',
  supportPhone: '+91 7999510832',
  freeShippingThreshold: 999,
  announcementText: '⚡ Flash Sale: Limited-time savings across flagship tech',
  deliveryWindow: 'Free Express Shipping Nationwide',
  merchantUpiId: '',
  merchantUpiName: 'NexusStore',
  storeStatus: 'live'
};
let adminCloudTimer = null;

function normalizeApiBase(rawUrl) {
  const clean = String(rawUrl || '').trim().replace(/\/+$/, '');
  if (!clean) return '';
  const withProto = /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
  try {
    if (typeof URL === 'function') {
      return new URL(withProto).origin;
    }
  } catch (e) { }
  return withProto.replace(/^(https?:\/\/[^\/]+).*$/i, '$1');
}

function getAdminApiBase() {
  try {
    if (typeof window !== 'undefined' && window.location && window.location.search && typeof URLSearchParams === 'function') {
      const params = new URLSearchParams(window.location.search);
      const queryApi = params.get('api') || params.get('store');
      if (queryApi) {
        const normalized = normalizeApiBase(queryApi);
        localStorage.setItem(ADMIN_API_BASE_KEY, normalized);
        return normalized;
      }
    }
    return normalizeApiBase(localStorage.getItem(ADMIN_API_BASE_KEY) || '');
  } catch (e) {
    return '';
  }
}

function setAdminApiBase(rawUrl) {
  const normalized = normalizeApiBase(rawUrl);
  try {
    if (normalized) localStorage.setItem(ADMIN_API_BASE_KEY, normalized);
    else localStorage.removeItem(ADMIN_API_BASE_KEY);
  } catch (e) { }
  syncStorefrontLinks();
  return normalized;
}

function syncStorefrontLinks() {
  const base = getAdminApiBase();
  const storeHref = base ? `${base}/ecommerce.html` : '';
  ['sidebar-store-link', 'topbar-store-link'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (storeHref) {
      el.setAttribute('href', storeHref);
      el.classList.remove('hidden');
    } else {
      el.setAttribute('href', '#');
      el.classList.add('hidden');
    }
  });
}

function getStoredAdminPin() {
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.pin) return parsed.pin;
    }
    const ssPin = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(ADMIN_PIN_STORAGE_KEY) : '';
    if (ssPin) return ssPin;
  } catch (e) { }
  return 'admin123';
}

function isCloudSyncEnvironment() {
  return (
    typeof fetch === 'function' &&
    typeof window !== 'undefined' &&
    window.location &&
    /^https?:$/i.test(window.location.protocol)
  );
}

function setAdminCloudBadge(connected, labelText, detail = '') {
  const badge = document.getElementById('admin-cloud-badge');
  if (!badge) return;
  badge.classList.toggle('local-mode', !connected);
  badge.title = detail || labelText;
  badge.innerHTML = `<span class="sync-dot"></span> ${labelText}`;
}

async function adminCloudFetch(path, options = {}) {
  if (!isCloudSyncEnvironment()) return null;
  const apiBase = getAdminApiBase();
  const url = apiBase && path.startsWith('/') ? `${apiBase}${path}` : path;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Email': ADMIN_EMAIL,
        'X-Admin-Pin': getStoredAdminPin(),
        ...(options.headers || {})
      }
    });
    const data = await res.json().catch(() => null);
    return { status: res.status, ok: res.ok, data };
  } catch (err) {
    return null;
  }
}

async function syncAdminFromCloud(showNotice = false) {
  if (!isCloudSyncEnvironment() || !isAdminAuthenticated()) {
    setAdminCloudBadge(false, 'Local Mode');
    return false;
  }

  const health = await adminCloudFetch('/api/health', { method: 'GET' });
  if (!health || !health.data) {
    setAdminCloudBadge(false, getAdminApiBase() ? 'Store API Unreachable' : 'Connect Store API');
    return false;
  }
  if (!health.data.configured) {
    setAdminCloudBadge(false, 'Local Mode (Set MONGODB_URI)');
    return false;
  }
  if (!health.data.connected) {
    const rawErr = String(health.data.error || '').trim();
    const shortErr = /auth|password/i.test(rawErr)
      ? 'MongoDB Auth Failed'
      : (/timed?\s*out|ETIMEDOUT|ENOTFOUND|selection/i.test(rawErr) ? 'MongoDB Network Blocked' : 'MongoDB Disconnected');
    setAdminCloudBadge(false, shortErr, rawErr);
    if (showNotice && rawErr) showAdminToast(`MongoDB Error: ${rawErr}`, false);
    return false;
  }

  setAdminCloudBadge(true, 'MongoDB Live Sync');
  const shared = getShared();
  const [ordersRes, configRes, accountsRes] = await Promise.all([
    adminCloudFetch('/api/orders?admin=true', { method: 'GET' }),
    adminCloudFetch('/api/store-config', { method: 'GET' }),
    adminCloudFetch('/api/accounts?admin=true', { method: 'GET' })
  ]);

  if (ordersRes && ordersRes.ok && ordersRes.data && ordersRes.data.ok && Array.isArray(ordersRes.data.orders)) {
    shared.saveOrders(ordersRes.data.orders);
  }
  if (accountsRes && accountsRes.ok && accountsRes.data && accountsRes.data.ok && Array.isArray(accountsRes.data.accounts)) {
    try { localStorage.setItem(ADMIN_CUSTOMERS_KEY, JSON.stringify(accountsRes.data.accounts)); } catch (e) { }
  }
  if (configRes && configRes.ok && configRes.data && configRes.data.ok) {
    if (configRes.data.catalog) {
      localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(configRes.data.catalog));
      shared.reloadAdminProducts();
    }
    if (Array.isArray(configRes.data.coupons)) {
      localStorage.setItem(ADMIN_COUPONS_KEY, JSON.stringify(configRes.data.coupons));
    }
    if (Array.isArray(configRes.data.categories)) {
      localStorage.setItem(ADMIN_CATEGORIES_KEY, JSON.stringify(configRes.data.categories));
    }
    if (Array.isArray(configRes.data.reviews)) {
      localStorage.setItem(ADMIN_REVIEWS_KEY, JSON.stringify(configRes.data.reviews));
    }
    if (configRes.data.settings && typeof configRes.data.settings === 'object') {
      localStorage.setItem(ADMIN_SETTINGS_KEY, JSON.stringify(configRes.data.settings));
    }
  }
  renderAllAdminTabs();
  if (showNotice) showAdminToast('Synced latest orders, customers, catalog & settings from MongoDB.');
  return true;
}

function pushAdminStoreConfig(patch) {
  return adminCloudFetch('/api/store-config', {
    method: 'PUT',
    body: JSON.stringify(patch)
  });
}

function isAuthorizedAdminEmail(email) {
  return String(email || '').trim().toLowerCase() === ADMIN_EMAIL;
}

function resolveUserRole(email) {
  return isAuthorizedAdminEmail(email) ? ADMIN_ROLES.SUPER_ADMIN : ADMIN_ROLES.CUSTOMER;
}

let activeAdminTab = 'analytics';
let toastTimer = null;

function showAdminToast(message, ok = true) {
  const toast = document.getElementById('admin-toast');
  const msg = document.getElementById('admin-toast-msg');
  const icon = document.getElementById('admin-toast-icon');
  if (!toast || !msg) return;

  msg.textContent = message;
  if (icon) {
    icon.className = ok ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation';
    icon.style.color = ok ? '#34d399' : '#fbbf24';
  }
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

function getShared() {
  return window.NexusShared;
}

function readAdminProductState() {
  try {
    const raw = localStorage.getItem(ADMIN_PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        overrides: parsed.overrides || {},
        custom: Array.isArray(parsed.custom) ? parsed.custom : [],
        deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []
      };
    }
  } catch (e) { }
  return { overrides: {}, custom: [], deletedIds: [] };
}

function writeAdminProductState(state, skipCloud = false) {
  localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(state));
  getShared().reloadAdminProducts();
  if (!skipCloud) pushAdminStoreConfig({ catalog: state });
}

function readCoupons() {
  return getShared().getManagedCoupons();
}

function writeCoupons(list, skipCloud = false) {
  localStorage.setItem(ADMIN_COUPONS_KEY, JSON.stringify(list));
  if (!skipCloud) pushAdminStoreConfig({ coupons: list });
}

function readCategories() {
  try {
    const raw = localStorage.getItem(ADMIN_CATEGORIES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { }
  return DEFAULT_ADMIN_CATEGORIES.map(c => ({ ...c }));
}

function writeCategories(list, skipCloud = false) {
  localStorage.setItem(ADMIN_CATEGORIES_KEY, JSON.stringify(list));
  if (!skipCloud) pushAdminStoreConfig({ categories: list });
}

function readReviews() {
  try {
    const raw = localStorage.getItem(ADMIN_REVIEWS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) { }
  return DEFAULT_ADMIN_REVIEWS.map(r => ({ ...r }));
}

function writeReviews(list, skipCloud = false) {
  localStorage.setItem(ADMIN_REVIEWS_KEY, JSON.stringify(list));
  if (!skipCloud) pushAdminStoreConfig({ reviews: list });
}

function readWebsiteSettings() {
  try {
    const raw = localStorage.getItem(ADMIN_SETTINGS_KEY);
    if (raw) return { ...DEFAULT_WEBSITE_SETTINGS, ...JSON.parse(raw) };
  } catch (e) { }
  return { ...DEFAULT_WEBSITE_SETTINGS };
}

function writeWebsiteSettings(settings, skipCloud = false) {
  const merged = { ...DEFAULT_WEBSITE_SETTINGS, ...settings };
  localStorage.setItem(ADMIN_SETTINGS_KEY, JSON.stringify(merged));
  if (!skipCloud) pushAdminStoreConfig({ settings: merged });
}

function readCustomersMerged() {
  const shared = getShared();
  const orders = shared.getOrders();
  let accounts = [];
  try {
    const rawCloud = localStorage.getItem(ADMIN_CUSTOMERS_KEY);
    if (rawCloud) accounts = JSON.parse(rawCloud);
  } catch (e) { }
  if (!Array.isArray(accounts) || accounts.length === 0) {
    try {
      const rawLocal = localStorage.getItem('nexus_accounts');
      if (rawLocal) accounts = JSON.parse(rawLocal);
    } catch (e) { }
  }
  const byEmail = new Map();
  (Array.isArray(accounts) ? accounts : []).forEach(a => {
    const em = String(a.email || '').trim().toLowerCase();
    if (!em) return;
    byEmail.set(em, {
      name: a.name || 'Customer',
      email: em,
      phone: a.phone || '-',
      city: a.city || '-',
      state: a.state || '',
      role: a.role || (isAuthorizedAdminEmail(em) ? 'super_admin' : 'customer'),
      blocked: Boolean(a.blocked),
      createdAt: a.createdAt || '',
      ordersCount: 0,
      totalSpent: 0
    });
  });
  orders.forEach(o => {
    const em = String(o.customerEmail || '').trim().toLowerCase();
    if (!em) return;
    if (!byEmail.has(em)) {
      byEmail.set(em, {
        name: o.name || 'Guest Customer',
        email: em,
        phone: o.phone || '-',
        city: o.city || '-',
        state: o.state || '',
        role: isAuthorizedAdminEmail(em) ? 'super_admin' : 'customer',
        blocked: false,
        createdAt: o.createdAt || o.date || '',
        ordersCount: 0,
        totalSpent: 0
      });
    }
    const rec = byEmail.get(em);
    rec.ordersCount += 1;
    rec.totalSpent += Number(o.total) || 0;
  });
  return Array.from(byEmail.values());
}

function isAdminAuthenticated() {
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || !data.authenticated || !isAuthorizedAdminEmail(data.email)) {
      localStorage.removeItem(ADMIN_SESSION_KEY);
      return false;
    }
    return true;
  } catch (e) {
    return false;
  }
}

function setAdminAuthenticated(email, pin = 'admin123') {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!isAuthorizedAdminEmail(cleanEmail)) {
    clearAdminSession();
    return false;
  }
  const cleanPin = String(pin || 'admin123').trim();
  try {
    if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(ADMIN_PIN_STORAGE_KEY, cleanPin);
  } catch (e) { }
  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({
    authenticated: true,
    email: ADMIN_EMAIL,
    pin: cleanPin,
    loginAt: new Date().toISOString()
  }));
  try {
    const rawUser = localStorage.getItem('nexus_user');
    const prev = rawUser ? JSON.parse(rawUser) : {};
    localStorage.setItem('nexus_user', JSON.stringify({
      ...prev,
      loggedIn: true,
      name: prev.name && isAuthorizedAdminEmail(prev.email) ? prev.name : 'Bhuvi Rathore',
      email: ADMIN_EMAIL
    }));
  } catch (e) { }
  return true;
}

function clearAdminSession() {
  localStorage.removeItem(ADMIN_SESSION_KEY);
}

function parseOrderDateMs(ord) {
  if (ord && ord.orderTimestamp) {
    const ms = new Date(ord.orderTimestamp).getTime();
    if (!Number.isNaN(ms)) return ms;
  }
  if (ord && ord.date) {
    const ms = new Date(ord.date).getTime();
    if (!Number.isNaN(ms)) return ms;
  }
  return Date.now();
}

function filterOrdersByDateRange(orders, range = 'all') {
  if (!range || range === 'all') return orders;
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return orders.filter(o => {
    const ms = parseOrderDateMs(o);
    if (range === 'today') return ms >= startOfToday;
    if (range === '7d') return ms >= Date.now() - 7 * 86400000;
    if (range === '30d') return ms >= Date.now() - 30 * 86400000;
    if (range === 'year') return new Date(ms).getFullYear() === now.getFullYear();
    return true;
  });
}

function syncSidebarBadges() {
  const shared = getShared();
  const orders = shared.getOrders();
  const products = shared.getProducts();
  const categories = readCategories();
  const customers = readCustomersMerged();
  const reviews = readReviews();
  const inventoryAlerts = products.filter(p => {
    if (shared.getProductMeta(p).stockType !== 'in-stock') return true;
    return p.storageStock && Object.values(p.storageStock).some(v => v !== 'in-stock');
  }).length;
  const isReturnedOrd = (o) => /return/i.test(String(o.status || ''));
  const isCancelledOnlyOrd = (o) => !isReturnedOrd(o) && (o.trackingStep === -1 || /cancel/i.test(String(o.status || '')));
  const isInactiveOrd = (o) => isReturnedOrd(o) || isCancelledOnlyOrd(o);
  const pendingOrders = orders.filter(o => !isInactiveOrd(o) && (o.trackingStep === 0 || o.trackingStep === 1)).length;
  const processingOrders = orders.filter(o => !isInactiveOrd(o) && o.trackingStep === 2).length;
  const shippedOrders = orders.filter(o => !isInactiveOrd(o) && (o.trackingStep === 3 || o.trackingStep === 4)).length;
  const deliveredOrders = orders.filter(o => !isInactiveOrd(o) && o.trackingStep === 5).length;
  const cancelledOrders = orders.filter(isCancelledOnlyOrd).length;
  const returnedOrders = orders.filter(isReturnedOrd).length;
  const refundedOrders = orders.filter(o => o.paymentStatus === 'Refunded').length;
  const alertFeedCount = inventoryAlerts + pendingOrders + refundedOrders;

  const setCount = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setCount('nav-orders-count', orders.length);
  setCount('nav-orders-pending-count', pendingOrders);
  setCount('nav-orders-processing-count', processingOrders);
  setCount('nav-orders-shipped-count', shippedOrders);
  setCount('nav-orders-delivered-count', deliveredOrders);
  setCount('nav-orders-cancelled-count', cancelledOrders);
  setCount('nav-orders-returned-count', returnedOrders);
  setCount('nav-payments-count', orders.length);
  setCount('nav-refunds-count', refundedOrders);
  setCount('nav-products-count', products.length);
  setCount('nav-categories-count', categories.filter(c => c.active !== false).length);
  setCount('nav-customers-count', customers.length);
  setCount('nav-coupons-count', readCoupons().filter(c => c.active !== false).length);
  setCount('nav-inventory-count', inventoryAlerts);
  setCount('nav-reviews-count', reviews.filter(r => r.visible !== false).length);
  setCount('nav-notifications-count', alertFeedCount);
}

let activeDashboardDateRange = 'all';
let activeSalesPeriod = 'daily';

function renderSalesOverviewChart(orders) {
  const wrap = document.getElementById('analytics-sales-overview');
  const subEl = document.getElementById('sales-overview-subtitle');
  if (!wrap) return;
  const shared = getShared();
  const period = activeSalesPeriod || 'daily';
  const now = new Date();
  const buckets = [];

  if (period === 'daily') {
    if (subEl) subEl.textContent = 'Daily sales revenue over the last 7 days';
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      buckets.push({
        key,
        label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        revenue: 0,
        count: 0
      });
    }
    orders.forEach(o => {
      const d = new Date(parseOrderDateMs(o));
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const b = buckets.find(x => x.key === key);
      if (b) {
        b.revenue += Number(o.total) || 0;
        b.count += 1;
      }
    });
  } else if (period === 'weekly') {
    if (subEl) subEl.textContent = 'Weekly sales revenue across the last 4 weeks';
    const dayMs = 86400000;
    const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
    for (let w = 3; w >= 0; w--) {
      const end = todayEnd - w * 7 * dayMs;
      const start = end - 7 * dayMs + 1;
      buckets.push({
        start,
        end,
        label: w === 0 ? 'This Week' : `${w}w Ago`,
        revenue: 0,
        count: 0
      });
    }
    orders.forEach(o => {
      const ms = parseOrderDateMs(o);
      const b = buckets.find(x => ms >= x.start && ms <= x.end);
      if (b) {
        b.revenue += Number(o.total) || 0;
        b.count += 1;
      }
    });
  } else if (period === 'monthly') {
    if (subEl) subEl.textContent = 'Monthly sales revenue over the last 6 months';
    for (let m = 5; m >= 0; m--) {
      const d = new Date(now.getFullYear(), now.getMonth() - m, 1);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      buckets.push({
        key,
        label: d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
        revenue: 0,
        count: 0
      });
    }
    orders.forEach(o => {
      const d = new Date(parseOrderDateMs(o));
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const b = buckets.find(x => x.key === key);
      if (b) {
        b.revenue += Number(o.total) || 0;
        b.count += 1;
      }
    });
  } else {
    if (subEl) subEl.textContent = 'Yearly sales performance summary';
    const curYear = now.getFullYear();
    for (let y = curYear - 3; y <= curYear; y++) {
      buckets.push({ key: y, label: String(y), revenue: 0, count: 0 });
    }
    orders.forEach(o => {
      const y = new Date(parseOrderDateMs(o)).getFullYear();
      const b = buckets.find(x => x.key === y);
      if (b) {
        b.revenue += Number(o.total) || 0;
        b.count += 1;
      }
    });
  }

  const maxRev = Math.max(1, ...buckets.map(b => b.revenue));
  const periodRev = buckets.reduce((a, b) => a + b.revenue, 0);
  const periodOrders = buckets.reduce((a, b) => a + b.count, 0);

  const svgW = 640;
  const svgH = 220;
  const padL = 62;
  const padR = 18;
  const padT = 24;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const colStep = plotW / Math.max(1, buckets.length);
  const barW = Math.min(44, Math.max(18, colStep * 0.48));

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => {
    const val = Math.round(maxRev * t);
    const y = Math.round(padT + plotH - plotH * t);
    return { val, y };
  });

  wrap.innerHTML = `
    <div class="sales-summary-strip">
      <div><span>Period Revenue:</span> <strong>${shared.formatINR(periodRev)}</strong></div>
      <div><span>Orders in View:</span> <strong>${periodOrders}</strong></div>
      <div><span>Peak Interval:</span> <strong>${shared.formatINR(Math.max(0, ...buckets.map(b => b.revenue)))}</strong></div>
    </div>
    <div class="recharts-style-wrap">
      <svg class="rc-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Sales Overview Bar Chart">
        <defs>
          <linearGradient id="nexusPurpleBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8b5cf6" />
            <stop offset="100%" stop-color="#7c3aed" />
          </linearGradient>
        </defs>
        ${yTicks.map(tk => `
          <line class="rc-grid-line" x1="${padL}" y1="${tk.y}" x2="${svgW - padR}" y2="${tk.y}" />
          <text class="rc-axis-text" x="${padL - 8}" y="${tk.y + 4}" text-anchor="end">${tk.val >= 1000 ? '₹' + Math.round(tk.val / 1000) + 'k' : '₹' + tk.val}</text>
        `).join('')}
        ${buckets.map((b, idx) => {
          const cx = padL + colStep * idx + colStep / 2;
          const x = Math.round(cx - barW / 2);
          const barH = b.revenue > 0 ? Math.max(10, Math.round((b.revenue / maxRev) * plotH)) : 4;
          const y = padT + plotH - barH;
          const fill = b.revenue > 0 ? 'url(#nexusPurpleBar)' : '#cbd5e1';
          const shortVal = b.revenue > 0 ? (b.revenue >= 100000 ? '₹' + (b.revenue / 100000).toFixed(1) + 'L' : (b.revenue >= 1000 ? '₹' + Math.round(b.revenue / 1000) + 'k' : '₹' + b.revenue)) : '₹0';
          return `
            <g class="rc-bar">
              <title>${b.label}: ${shared.formatINR(b.revenue)} (${b.count} order${b.count === 1 ? '' : 's'})</title>
              <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="6" ry="6" fill="${fill}" />
              <text class="rc-bar-val" x="${Math.round(cx)}" y="${Math.max(13, y - 6)}" text-anchor="middle">${shortVal}</text>
              <text class="rc-axis-text" x="${Math.round(cx)}" y="${svgH - 12}" text-anchor="middle">${b.label}</text>
            </g>
          `;
        }).join('')}
      </svg>
    </div>
  `;
}

function renderAnalyticsTab() {
  const shared = getShared();
  const allOrders = shared.getOrders();
  const orders = filterOrdersByDateRange(allOrders, activeDashboardDateRange);
  const products = shared.getProducts();
  const customers = readCustomersMerged();

  const totalRevenue = orders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
  const totalGst = orders.reduce((acc, o) => acc + (Number(o.gst) || 0), 0);
  const deliveredCount = orders.filter(o => o.trackingStep === 5 || String(o.status).toLowerCase().includes('delivered')).length;
  const pendingCount = orders.filter(o => o.trackingStep !== -1 && !/cancel|return/i.test(String(o.status || '')) && (o.trackingStep === 0 || o.trackingStep === 1)).length;
  const lowOrOutCount = products.filter(p => shared.getProductMeta(p).stockType !== 'in-stock').length;
  const suspendedCustCount = customers.filter(c => c.blocked).length;

  const kpiGrid = document.getElementById('analytics-kpi-grid');
  if (kpiGrid) {
    kpiGrid.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-icon green"><i class="fa-solid fa-indian-rupee-sign"></i></div>
        <div>
          <div class="kpi-label">Total Store Revenue</div>
          <div class="kpi-value">${shared.formatINR(totalRevenue)}</div>
          <div class="kpi-sub">Avg Order: ${shared.formatINR(orders.length ? Math.round(totalRevenue / orders.length) : 0)}</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon"><i class="fa-solid fa-bag-shopping"></i></div>
        <div>
          <div class="kpi-label">Total Orders</div>
          <div class="kpi-value">${orders.length}</div>
          <div class="kpi-sub">${deliveredCount} Delivered • ${Math.max(0, orders.length - deliveredCount)} Active</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon blue"><i class="fa-solid fa-receipt"></i></div>
        <div>
          <div class="kpi-label">GST Tax Collected</div>
          <div class="kpi-value">${shared.formatINR(totalGst)}</div>
          <div class="kpi-sub">18% / 28% Indian HSN Slabs</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon amber"><i class="fa-solid fa-boxes-stacked"></i></div>
        <div>
          <div class="kpi-label">Catalog Products</div>
          <div class="kpi-value">${products.length}</div>
          <div class="kpi-sub">${lowOrOutCount} Low/Out of Stock alerts</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon purple"><i class="fa-solid fa-users"></i></div>
        <div>
          <div class="kpi-label">Total Customers</div>
          <div class="kpi-value">${customers.length}</div>
          <div class="kpi-sub">${customers.length - suspendedCustCount} Active • ${suspendedCustCount} Suspended</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon rose"><i class="fa-solid fa-hourglass-half"></i></div>
        <div>
          <div class="kpi-label">Pending Orders</div>
          <div class="kpi-value">${pendingCount}</div>
          <div class="kpi-sub">Placed / Confirmed awaiting dispatch</div>
        </div>
      </div>
    `;
  }

  renderSalesOverviewChart(orders);

  // Category Breakdown Bars
  const catBars = document.getElementById('analytics-category-bars');
  if (catBars) {
    const catTotals = {};
    const catLabels = {
      phones: 'Smartphones',
      laptops: 'Laptops',
      audio: 'Audio & Sound',
      gaming: 'Gaming',
      accessories: 'Accessories',
      fashion: 'Fashion',
      food: 'Food & Grocery',
      beauty: 'Beauty & Care',
      home: 'Home & Living',
      appliances: 'Appliances',
      sports: 'Sports & Fitness'
    };
    products.forEach(p => {
      catTotals[p.category] = (catTotals[p.category] || 0) + (Number(p.price) || 0);
    });
    const maxVal = Math.max(1, ...Object.values(catTotals));
    catBars.innerHTML = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).map(([cat, val]) => {
      const pct = Math.max(6, Math.round((val / maxVal) * 100));
      const count = products.filter(p => p.category === cat).length;
      return `
        <div>
          <div class="bar-row-top">
            <span>${catLabels[cat] || cat} (${count} items)</span>
            <span>${shared.formatINR(val)}</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
  }

  // Order Lifecycle Breakdown
  const statusBars = document.getElementById('analytics-status-bars');
  if (statusBars) {
    const steps = shared.ORDER_TIMELINE_STEPS;
    const totalOrds = Math.max(1, orders.length);
    statusBars.innerHTML = steps.map((step, idx) => {
      const count = orders.filter(o => o.trackingStep === idx).length;
      const pct = Math.round((count / totalOrds) * 100);
      return `
        <div>
          <div class="bar-row-top">
            <span><i class="fa-solid ${step.icon}"></i> ${step.label}</span>
            <span>${count} order${count === 1 ? '' : 's'} (${pct}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.max(4, pct)}%"></div></div>
        </div>
      `;
    }).join('');
  }

  // Top Selling Products (with Product image, Product name, Units sold, Revenue)
  const topProdWrap = document.getElementById('analytics-top-products');
  if (topProdWrap) {
    const salesMap = new Map();
    orders.forEach(o => {
      (o.items || []).forEach(it => {
        const key = String(it.name || it.id || 'Product');
        const matchedProd = products.find(p => p.id === it.id || p.name === it.name);
        const cur = salesMap.get(key) || {
          name: key,
          category: matchedProd ? (matchedProd.categoryLabel || matchedProd.category) : 'Storefront Item',
          image: it.image || (matchedProd ? matchedProd.image : 'assets/products/iphone-18-pro-max.jpg'),
          units: 0,
          revenue: 0
        };
        const qty = Number(it.qty) || 1;
        cur.units += qty;
        cur.revenue += (Number(it.price) || 0) * qty;
        salesMap.set(key, cur);
      });
    });
    const topRows = Array.from(salesMap.values()).sort((a, b) => b.revenue - a.revenue).slice(0, 6);
    topProdWrap.innerHTML = topRows.length === 0
      ? '<p style="color:#64748b;font-size:0.88rem;">No product sales recorded in this date range yet.</p>'
      : `
        <table class="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Units Sold</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            ${topRows.map(row => `
              <tr>
                <td>
                  <div class="prod-cell">
                    <img src="${row.image}" alt="${row.name}">
                    <div>
                      <strong>${row.name}</strong>
                      <div class="prod-cell-sub">${row.category}</div>
                    </div>
                  </div>
                </td>
                <td><strong>${row.units}</strong> units</td>
                <td><strong>${shared.formatINR(row.revenue)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
  }

  // Recent Orders Table (Order ID, Customer Name, Order Date, Amount, Payment Status, Order Status, Action button)
  const recentWrap = document.getElementById('analytics-recent-orders');
  if (recentWrap) {
    if (orders.length === 0) {
      recentWrap.innerHTML = '<p style="color:#64748b;font-size:0.88rem;">No orders found in this date range.</p>';
    } else {
      recentWrap.innerHTML = `
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer Name</th>
              <th>Order Date</th>
              <th>Amount</th>
              <th>Payment Status</th>
              <th>Order Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${orders.slice(0, 8).map(ord => {
              const paySt = ord.paymentStatus || (/razorpay|upi|card/i.test(String(ord.payMethod || '')) ? (ord.paymentVerified ? 'Verified' : 'Paid') : 'Pending COD');
              const payTone = paySt === 'Refunded' ? 'paused' : ((paySt === 'Paid' || paySt === 'Verified') ? 'delivered' : 'active');
              const isReturned = /return/i.test(String(ord.status || ''));
              const isCancelled = !isReturned && (ord.trackingStep === -1 || /cancel/i.test(String(ord.status || '')));
              const statusTone = ord.trackingStep === 5 ? 'delivered' : ((isCancelled || isReturned) ? 'paused' : 'active');
              return `
                <tr>
                  <td>
                    <strong>#${ord.orderId}</strong>
                    <div><span class="order-source-pill ${ord.placedBy === 'admin' ? 'admin' : 'user'}" style="margin-left:0;margin-top:0.22rem;">${ord.placedBy === 'admin' ? 'Order by Admin' : 'Order by User'}</span></div>
                  </td>
                  <td>
                    <div><strong>${ord.name}</strong></div>
                    ${ord.customerEmail ? `<div class="prod-cell-sub">${ord.customerEmail}</div>` : ''}
                  </td>
                  <td>${shared.formatOrderTimestamp ? shared.formatOrderTimestamp(ord) : ord.date}</td>
                  <td><strong>${shared.formatINR(ord.total)}</strong></td>
                  <td><span class="status-badge ${payTone}">${paySt} (${ord.payMethod || 'Online'})</span></td>
                  <td><span class="status-badge ${statusTone}">${ord.status}</span></td>
                  <td>
                    <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
                      <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-recent-order-id="${ord.orderId}">Manage</button>
                      <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-recent-invoice-id="${ord.orderId}" title="Download Invoice"><i class="fa-solid fa-file-arrow-down"></i></button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
    }
  }
}

function renderOrdersTab() {
  const shared = getShared();
  const container = document.getElementById('admin-orders-list');
  const query = (document.getElementById('orders-search-input')?.value || '').toLowerCase().trim();
  const stepFilter = document.getElementById('orders-status-filter')?.value || 'all';
  if (!container) return;

  const orders = shared.getOrders().filter(ord => {
    const isReturned = /return/i.test(String(ord.status || ''));
    const isCancelledOnly = !isReturned && (ord.trackingStep === -1 || /cancel/i.test(String(ord.status || '')));
    if (stepFilter === 'pending') {
      if (isReturned || isCancelledOnly || (ord.trackingStep !== 0 && ord.trackingStep !== 1)) return false;
    } else if (stepFilter === 'shipped') {
      if (isReturned || isCancelledOnly || (ord.trackingStep !== 3 && ord.trackingStep !== 4)) return false;
    } else if (stepFilter === 'cancelled') {
      if (!isCancelledOnly) return false;
    } else if (stepFilter === 'returned') {
      if (!isReturned) return false;
    } else if (stepFilter !== 'all') {
      if (isReturned || isCancelledOnly || String(ord.trackingStep) !== stepFilter) return false;
    }
    if (!query) return true;
    const itemText = ord.items.map(i => i.name).join(' ').toLowerCase();
    return String(ord.orderId).toLowerCase().includes(query) ||
      String(ord.name).toLowerCase().includes(query) ||
      String(ord.customerEmail || '').toLowerCase().includes(query) ||
      itemText.includes(query);
  });

  if (orders.length === 0) {
    container.innerHTML = '<div class="admin-card"><p style="color:#64748b;">No orders match your filter.</p></div>';
    return;
  }

  const steps = shared.ORDER_TIMELINE_STEPS;
  container.innerHTML = orders.map(ord => {
    const isReturned = /return/i.test(String(ord.status || ''));
    const isCancelledOnly = !isReturned && (ord.trackingStep === -1 || /cancel/i.test(String(ord.status || '')));
    const isCancelledByAdmin = isCancelledOnly && (ord.cancelledBy === 'admin' || /cancelled\s*by\s*admin/i.test(String(ord.status || '')));
    const isCancelledByUser = isCancelledOnly && !isCancelledByAdmin;
    const isDelivered = !isCancelledOnly && !isReturned && ord.trackingStep === 5;
    const badgeClass = isDelivered ? 'delivered' : ((isCancelledOnly || isReturned) ? 'paused' : 'active');
    const payState = ord.paymentStatus || (String(ord.payMethod).toUpperCase().includes('COD') ? 'Pending COD' : (ord.paymentVerified ? 'Verified' : 'Paid'));
    const canVerifyUtr = !ord.paymentVerified && payState !== 'Verified' && payState !== 'Refunded' && !String(ord.payMethod).toUpperCase().includes('COD') && (payState.includes('Awaiting') || Boolean(ord.utrNumber));
    const sourceBadge = ord.placedBy === 'admin'
      ? '<span class="order-source-pill admin"><i class="fa-solid fa-user-shield"></i> Order by Admin</span>'
      : '<span class="order-source-pill user"><i class="fa-regular fa-user"></i> Order by User</span>';

    return `
    <article class="order-admin-card" data-order-id="${ord.orderId}">
      <div class="order-admin-head">
        <div>
          <strong style="font-size:1.05rem;">#${ord.orderId}</strong>
          <span class="status-badge ${badgeClass}" style="margin-left:0.5rem;">${ord.status}</span>
          ${sourceBadge}
          <div class="order-admin-meta">
            <span><i class="fa-regular fa-user"></i> ${ord.name}${ord.customerEmail ? ` (${ord.customerEmail})` : ''}</span>
            <span><i class="fa-regular fa-clock"></i> Ordered: <strong>${shared.formatOrderTimestamp ? shared.formatOrderTimestamp(ord) : ord.date}</strong></span>
            <span><i class="fa-solid fa-credit-card"></i> ${ord.payMethod} (${payState}${ord.utrNumber ? ` • UTR: ${ord.utrNumber}` : ''})</span>
            <span><strong>Total: ${shared.formatINR(ord.total)}</strong></span>
          </div>
          ${isCancelledOnly ? `<div class="order-cancel-note"><i class="fa-solid fa-ban"></i> ${isCancelledByAdmin ? 'Cancelled by Admin' : 'Cancelled by User'}${ord.cancelReason ? ` • ${ord.cancelReason}` : ''}</div>` : ''}
        </div>

        <div class="order-admin-controls">
          ${canVerifyUtr ? `
            <button type="button" class="btn-admin btn-admin-primary btn-admin-sm" data-action="verify-payment" data-order-id="${ord.orderId}">
              <i class="fa-solid fa-circle-check"></i> Verify UTR Payment
            </button>
          ` : ''}
          <select class="admin-select" data-action="order-status" data-order-id="${ord.orderId}" aria-label="Tracking status for ${ord.orderId}">
            ${steps.map((st, idx) => `<option value="${idx}" ${!isCancelledOnly && !isReturned && ord.trackingStep === idx ? 'selected' : ''}>Step ${idx + 1}: ${st.label}</option>`).join('')}
            ${isCancelledByUser ? '<option value="user-cancelled" selected disabled>Cancelled by User</option>' : ''}
            <option value="-1" ${isCancelledByAdmin ? 'selected' : ''}>Cancelled by Admin</option>
            <option value="-2" ${isReturned ? 'selected' : ''}>Returned &amp; Refunded</option>
          </select>
          <button type="button" class="btn-admin btn-admin-outline btn-admin-sm" data-action="order-invoice" data-order-id="${ord.orderId}">
            <i class="fa-solid fa-file-arrow-down"></i> Invoice
          </button>
          <button type="button" class="btn-admin btn-admin-danger btn-admin-sm" data-action="order-delete" data-order-id="${ord.orderId}">
            <i class="fa-regular fa-trash-can"></i> Delete
          </button>
        </div>
      </div>

      <div class="order-admin-items">
        <ul class="order-items-ul">
          ${ord.items.map(it => `
            <li>
              <span>${it.name} &times; ${it.qty}</span>
              <strong>${shared.formatINR((Number(it.price) || 0) * (Number(it.qty) || 1))}</strong>
            </li>
          `).join('')}
        </ul>
        <div class="order-ship-summary">
          <div><strong>Delivery Address:</strong> ${ord.address}</div>
          <div><strong>Phone:</strong> ${ord.phone} • <strong>GST:</strong> ${shared.formatINR(ord.gst)}</div>
        </div>
      </div>
    </article>
  `;
  }).join('');
}

function renderProductsTab() {
  const shared = getShared();
  const tableWrap = document.getElementById('admin-products-table');
  const query = (document.getElementById('products-search-input')?.value || '').toLowerCase().trim();
  const catFilter = document.getElementById('products-cat-filter')?.value || 'all';
  if (!tableWrap) return;

  const products = shared.getProducts().filter(p => {
    if (catFilter !== 'all' && p.category !== catFilter) return false;
    if (!query) return true;
    return p.name.toLowerCase().includes(query) ||
      p.id.toLowerCase().includes(query) ||
      p.categoryLabel.toLowerCase().includes(query);
  });

  if (products.length === 0) {
    tableWrap.innerHTML = '<p style="color:#64748b;">No products match your search.</p>';
    return;
  }

  tableWrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Category</th>
          <th>Selling Price</th>
          <th>Original MRP</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${products.map(p => {
          const meta = shared.getProductMeta(p);
          return `
            <tr>
              <td>
                <div class="prod-cell">
                  <img src="${p.image}" alt="${p.name}" class="prod-thumb" onerror="this.style.visibility='hidden'">
                  <div>
                    <strong>${p.name}</strong>
                    <div style="font-size:0.74rem;color:#64748b;">ID: ${p.id} • ${meta.brand}</div>
                  </div>
                </div>
              </td>
              <td>${p.categoryLabel}</td>
              <td><strong>${shared.formatINR(p.price)}</strong></td>
              <td>${p.oldPrice ? shared.formatINR(p.oldPrice) : '—'}</td>
              <td>
                <span class="status-badge ${meta.stockType}">${meta.stockLabel}</span>
                ${Array.isArray(p.storages) && p.storages.length > 0 && p.storageStock ? `
                  <div class="storage-stock-summary">
                    ${p.storages.map(s => {
                      const st = p.storageStock[s] || meta.stockType;
                      const lbl = st === 'out-of-stock' ? 'Out' : (st === 'low-stock' ? 'Low' : 'In');
                      return `<span class="storage-stock-tag ${st}">${s}: ${lbl}</span>`;
                    }).join('')}
                  </div>
                ` : ''}
              </td>
              <td>
                <div style="display:flex;gap:0.4rem;">
                  <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-action="edit-product" data-id="${p.id}">
                    <i class="fa-regular fa-pen-to-square"></i> Edit
                  </button>
                  <button type="button" class="btn-admin btn-admin-danger btn-admin-xs" data-action="delete-product" data-id="${p.id}">
                    <i class="fa-regular fa-trash-can"></i> Delete
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function renderCouponsTab() {
  const shared = getShared();
  const wrap = document.getElementById('admin-coupons-list');
  if (!wrap) return;

  const coupons = readCoupons();
  if (coupons.length === 0) {
    wrap.innerHTML = '<p style="color:#64748b;">No promo coupons created yet.</p>';
    return;
  }

  wrap.innerHTML = coupons.map(c => `
    <div class="coupon-row-card">
      <div>
        <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
          <span class="coupon-code-pill">${c.code}</span>
          <span class="status-badge ${c.active !== false ? 'delivered' : 'paused'}">${c.active !== false ? 'Active' : 'Paused'}</span>
          <strong>${c.discountPct}% OFF</strong>
        </div>
        <div style="font-size:0.78rem;color:#64748b;margin-top:0.2rem;">
          ${c.label || 'Storewide discount'} • Min Order: ${c.minOrder > 0 ? shared.formatINR(c.minOrder) : 'No Minimum'}
        </div>
      </div>
      <div class="coupon-row-actions">
        <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-action="toggle-coupon" data-code="${c.code}">
          ${c.active !== false ? 'Pause' : 'Activate'}
        </button>
        <button type="button" class="btn-admin btn-admin-danger btn-admin-xs" data-action="delete-coupon" data-code="${c.code}">
          Delete
        </button>
      </div>
    </div>
  `).join('');
}

function renderCategoriesTab() {
  const wrap = document.getElementById('admin-categories-list');
  if (!wrap) return;
  const shared = getShared();
  const products = shared.getProducts();
  const categories = readCategories();

  wrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Category</th>
          <th>Key</th>
          <th>Products</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${categories.map(c => {
          const cnt = products.filter(p => p.category === c.slug).length;
          return `
            <tr>
              <td>
                <strong>${c.label}</strong>
                <div style="font-size:0.75rem;color:#64748b;">${c.desc || ''}</div>
              </td>
              <td><code>${c.slug}</code></td>
              <td><strong>${cnt}</strong></td>
              <td><span class="status-badge ${c.active !== false ? 'delivered' : 'paused'}">${c.active !== false ? 'Active' : 'Hidden'}</span></td>
              <td>
                <div class="table-actions">
                  <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-action="toggle-category" data-slug="${c.slug}">
                    ${c.active !== false ? 'Hide' : 'Enable'}
                  </button>
                  <button type="button" class="btn-admin btn-admin-danger btn-admin-xs" data-action="delete-category" data-slug="${c.slug}">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function renderCustomersTab() {
  const wrap = document.getElementById('admin-customers-table');
  if (!wrap) return;
  const shared = getShared();
  const q = (document.getElementById('customers-search-input')?.value || '').trim().toLowerCase();
  const statusFilter = document.getElementById('customers-status-filter')?.value || 'all';

  let list = readCustomersMerged();
  if (statusFilter === 'active') list = list.filter(c => !c.blocked);
  else if (statusFilter === 'blocked') list = list.filter(c => c.blocked);
  if (q) {
    list = list.filter(c => `${c.name} ${c.email} ${c.phone} ${c.city}`.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    wrap.innerHTML = '<p style="color:#64748b;">No customer accounts found matching your search.</p>';
    return;
  }

  wrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Phone &amp; Location</th>
          <th>Orders</th>
          <th>Total Spent</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${list.map(c => `
          <tr>
            <td>
              <strong>${c.name}</strong>
              <div style="font-size:0.76rem;color:#64748b;">${c.email}</div>
            </td>
            <td>
              <div>${c.phone}</div>
              <div style="font-size:0.75rem;color:#64748b;">${c.city}${c.state ? `, ${c.state}` : ''}</div>
            </td>
            <td><strong>${c.ordersCount}</strong></td>
            <td><strong>${shared.formatINR(c.totalSpent)}</strong></td>
            <td>
              <span class="status-badge ${c.blocked ? 'paused' : (c.role === 'super_admin' ? 'shipped' : 'delivered')}">
                ${c.blocked ? 'Suspended' : (c.role === 'super_admin' ? 'Super Admin' : 'Active')}
              </span>
            </td>
            <td>
              ${c.role === 'super_admin' ? '<span style="font-size:0.76rem;color:#64748b;">Protected</span>' : `
                <button type="button" class="btn-admin ${c.blocked ? 'btn-admin-outline' : 'btn-admin-danger'} btn-admin-xs"
                        data-action="toggle-customer-block" data-email="${c.email}" data-blocked="${c.blocked ? '1' : '0'}">
                  ${c.blocked ? 'Unblock' : 'Suspend'}
                </button>
              `}
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function renderPaymentsTab() {
  const shared = getShared();
  const orders = shared.getOrders();
  const kpiWrap = document.getElementById('payments-kpi-grid');
  const tableWrap = document.getElementById('admin-payments-table');

  const paidOrders = orders.filter(o => {
    const st = o.paymentStatus || (String(o.payMethod).toUpperCase().includes('COD') ? 'Pending COD' : (o.paymentVerified ? 'Verified' : 'Paid'));
    return st === 'Paid' || st === 'Verified';
  });
  const paidTotal = paidOrders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
  const pendingCod = orders.filter(o => {
    const st = o.paymentStatus || (String(o.payMethod).toUpperCase().includes('COD') ? 'Pending COD' : (o.paymentVerified ? 'Verified' : 'Paid'));
    return st === 'Pending' || st === 'Pending COD' || st.includes('Awaiting') || st === 'Pending Verification';
  });
  const pendingTotal = pendingCod.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
  const refundedCount = orders.filter(o => o.paymentStatus === 'Refunded').length;

  if (kpiWrap) {
    kpiWrap.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-icon green"><i class="fa-solid fa-circle-check"></i></div>
        <div>
          <div class="kpi-label">Collected Payments</div>
          <div class="kpi-value">${shared.formatINR(paidTotal)}</div>
          <div class="kpi-sub">${paidOrders.length} settled transactions</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon amber"><i class="fa-solid fa-hourglass-half"></i></div>
        <div>
          <div class="kpi-label">Pending COD Collection</div>
          <div class="kpi-value">${shared.formatINR(pendingTotal)}</div>
          <div class="kpi-sub">${pendingCod.length} COD orders</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon blue"><i class="fa-solid fa-shield-halved"></i></div>
        <div>
          <div class="kpi-label">Refunded / Adjusted</div>
          <div class="kpi-value">${refundedCount}</div>
          <div class="kpi-sub">Total gateway logs: ${orders.length}</div>
        </div>
      </div>
    `;
  }

  if (!tableWrap) return;
  const q = (document.getElementById('payments-search-input')?.value || '').trim().toLowerCase();
  const methodFilter = document.getElementById('payments-method-filter')?.value || 'all';

  let list = orders;
  if (methodFilter === 'razorpay') list = list.filter(o => !String(o.payMethod).toUpperCase().includes('COD'));
  else if (methodFilter === 'cod') list = list.filter(o => String(o.payMethod).toUpperCase().includes('COD'));
  else if (methodFilter === 'refunded') list = list.filter(o => o.paymentStatus === 'Refunded');
  if (q) {
    list = list.filter(o => `${o.orderId} ${o.transactionId || ''} ${o.name} ${o.customerEmail || ''}`.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    tableWrap.innerHTML = '<p style="color:#64748b;">No payment records match your filter.</p>';
    return;
  }

  tableWrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Order &amp; Txn ID</th>
          <th>Customer</th>
          <th>Method</th>
          <th>Amount (incl. GST)</th>
          <th>Date &amp; Time</th>
          <th>Payment Status</th>
        </tr>
      </thead>
      <tbody>
        ${list.map(o => {
          const payState = o.paymentStatus || (String(o.payMethod).toUpperCase().includes('COD') ? 'Pending COD' : (o.paymentVerified ? 'Verified' : 'Paid'));
          const txnId = o.utrNumber || o.transactionId || `TXN-${String(o.orderId || '').replace(/\D/g, '') || '001'}`;
          const canVerify = !o.paymentVerified && payState !== 'Verified' && payState !== 'Refunded' && !String(o.payMethod).toUpperCase().includes('COD');
          return `
            <tr>
              <td>
                <strong>#${o.orderId}</strong>
                <div style="font-size:0.74rem;color:#64748b;">${o.utrNumber ? `UTR: ${o.utrNumber}` : txnId}</div>
              </td>
              <td>
                <div>${o.name}</div>
                <div style="font-size:0.74rem;color:#64748b;">${o.customerEmail || ''}</div>
              </td>
              <td>${o.payMethod}</td>
              <td><strong>${shared.formatINR(o.total)}</strong></td>
              <td style="font-size:0.78rem;color:#475569;">${shared.formatOrderTimestamp(o)}</td>
              <td>
                <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                  <select class="admin-select" data-action="payment-status" data-order-id="${o.orderId}">
                    <option value="Verified" ${payState === 'Verified' ? 'selected' : ''}>Verified</option>
                    <option value="Paid" ${payState === 'Paid' ? 'selected' : ''}>Paid</option>
                    <option value="Awaiting Merchant UTR Verification" ${payState === 'Awaiting Merchant UTR Verification' ? 'selected' : ''}>Awaiting UTR Verify</option>
                    <option value="Pending COD" ${payState === 'Pending COD' ? 'selected' : ''}>Pending COD</option>
                    <option value="Pending" ${payState === 'Pending' || payState === 'Pending Verification' ? 'selected' : ''}>Pending</option>
                    <option value="Refunded" ${payState === 'Refunded' ? 'selected' : ''}>Refunded</option>
                  </select>
                  ${canVerify ? `
                    <button type="button" class="btn-admin btn-admin-primary btn-admin-xs" data-action="verify-payment" data-order-id="${o.orderId}">
                      <i class="fa-solid fa-check"></i> Verify UTR
                    </button>
                  ` : ''}
                </div>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function renderInventoryTab() {
  const wrap = document.getElementById('admin-inventory-table');
  if (!wrap) return;
  const shared = getShared();
  const q = (document.getElementById('inventory-search-input')?.value || '').trim().toLowerCase();
  const filter = document.getElementById('inventory-stock-filter')?.value || 'all';

  let list = shared.getProducts().filter(p => {
    const meta = shared.getProductMeta(p);
    const hasOosStorage = p.storageStock && Object.values(p.storageStock).some(v => v === 'out-of-stock');
    if (filter === 'in-stock' && meta.stockType !== 'in-stock') return false;
    if (filter === 'low-stock' && meta.stockType !== 'low-stock') return false;
    if (filter === 'out-of-stock' && meta.stockType !== 'out-of-stock' && !hasOosStorage) return false;
    if (!q) return true;
    return `${p.name} ${p.id} ${(p.storages || []).join(' ')}`.toLowerCase().includes(q);
  });

  if (list.length === 0) {
    wrap.innerHTML = '<p style="color:#64748b;">No inventory items match your filter.</p>';
    return;
  }

  wrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Global Stock</th>
          <th>Click Storage Pill to Toggle Stock</th>
          <th>Quick Edit</th>
        </tr>
      </thead>
      <tbody>
        ${list.map(p => {
          const meta = shared.getProductMeta(p);
          const storages = Array.isArray(p.storages) ? p.storages : [];
          return `
            <tr>
              <td>
                <strong>${p.name}</strong>
                <div style="font-size:0.74rem;color:#64748b;">${p.categoryLabel} • ${shared.formatINR(p.price)}</div>
              </td>
              <td>
                <select class="admin-select" data-action="inv-global-stock" data-id="${p.id}">
                  <option value="in-stock" ${meta.stockType === 'in-stock' ? 'selected' : ''}>In Stock</option>
                  <option value="low-stock" ${meta.stockType === 'low-stock' ? 'selected' : ''}>Limited Stock</option>
                  <option value="out-of-stock" ${meta.stockType === 'out-of-stock' ? 'selected' : ''}>Out of Stock</option>
                </select>
              </td>
              <td>
                <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                  ${storages.length > 0 ? storages.map(s => {
                    const st = (meta.stockType === 'out-of-stock') ? 'out-of-stock' : ((p.storageStock && p.storageStock[s]) || meta.stockType);
                    const lbl = st === 'out-of-stock' ? 'Out' : (st === 'low-stock' ? 'Low' : 'In');
                    return `<button type="button" class="inv-storage-btn ${st}" data-action="inv-cycle-storage" data-id="${p.id}" data-storage="${s}" title="Click to cycle ${s} stock status">${s} (${lbl})</button>`;
                  }).join('') : '<span style="font-size:0.76rem;color:#64748b;">Single edition</span>'}
                </div>
              </td>
              <td>
                <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-action="edit-product" data-id="${p.id}">Edit</button>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function renderReviewsTab() {
  const wrap = document.getElementById('admin-reviews-list');
  if (!wrap) return;
  const reviews = readReviews();
  if (reviews.length === 0) {
    wrap.innerHTML = '<p style="color:#64748b;">No reviews available yet.</p>';
    return;
  }
  wrap.innerHTML = reviews.map(r => `
    <div class="coupon-row-card">
      <div>
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <strong>${r.author}</strong>
          <span style="font-size:0.76rem;color:#64748b;">(${r.city})</span>
          <span class="status-badge ${r.visible !== false ? 'delivered' : 'paused'}">${r.visible !== false ? 'Published' : 'Hidden'}</span>
          <span style="color:#f59e0b;font-weight:700;font-size:0.82rem;">★ ${Number(r.rating || 5).toFixed(1)}</span>
        </div>
        ${r.product ? `<div style="font-size:0.75rem;color:#4f46e5;font-weight:600;margin-top:0.15rem;">${r.product}</div>` : ''}
        <div style="font-size:0.8rem;color:#334155;margin-top:0.25rem;">"${r.quote}"</div>
      </div>
      <div class="coupon-row-actions">
        <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-action="toggle-review" data-id="${r.id}">
          ${r.visible !== false ? 'Hide' : 'Publish'}
        </button>
        <button type="button" class="btn-admin btn-admin-danger btn-admin-xs" data-action="delete-review" data-id="${r.id}">
          Delete
        </button>
      </div>
    </div>
  `).join('');
}

function renderReportsTab() {
  const shared = getShared();
  const orders = shared.getOrders();
  const kpiWrap = document.getElementById('reports-kpi-grid');
  const topWrap = document.getElementById('reports-top-products');
  const payBarsWrap = document.getElementById('reports-payment-bars');

  const grossRevenue = orders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
  const totalDiscount = orders.reduce((acc, o) => acc + (Number(o.discount) || 0), 0);
  const totalGst = orders.reduce((acc, o) => acc + (Number(o.gst) || 0), 0);
  const netMerchandise = orders.reduce((acc, o) => acc + (Number(o.subtotal) || 0), 0);

  if (kpiWrap) {
    kpiWrap.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-icon green"><i class="fa-solid fa-sack-dollar"></i></div>
        <div>
          <div class="kpi-label">Gross Sales (Incl. GST)</div>
          <div class="kpi-value">${shared.formatINR(grossRevenue)}</div>
          <div class="kpi-sub">Across ${orders.length} total orders</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon"><i class="fa-solid fa-cart-shopping"></i></div>
        <div>
          <div class="kpi-label">Net Merchandise Value</div>
          <div class="kpi-value">${shared.formatINR(netMerchandise)}</div>
          <div class="kpi-sub">Discounts Applied: -${shared.formatINR(totalDiscount)}</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon blue"><i class="fa-solid fa-landmark"></i></div>
        <div>
          <div class="kpi-label">GST Liability Collected</div>
          <div class="kpi-value">${shared.formatINR(totalGst)}</div>
          <div class="kpi-sub">CGST + SGST Summary</div>
        </div>
      </div>
    `;
  }

  const productTotals = new Map();
  const payChannelTotals = new Map();
  orders.forEach(o => {
    const pm = o.payMethod || 'Other';
    payChannelTotals.set(pm, (payChannelTotals.get(pm) || 0) + (Number(o.total) || 0));
    (o.items || []).forEach(it => {
      const key = it.name || it.id;
      const cur = productTotals.get(key) || { name: key, qty: 0, revenue: 0 };
      cur.qty += Number(it.qty) || 1;
      cur.revenue += (Number(it.price) || 0) * (Number(it.qty) || 1);
      productTotals.set(key, cur);
    });
  });

  if (topWrap) {
    const sorted = Array.from(productTotals.values()).sort((a, b) => b.revenue - a.revenue).slice(0, 8);
    topWrap.innerHTML = sorted.length === 0
      ? '<p style="color:#64748b;">No product sales data yet.</p>'
      : `
        <table class="admin-table">
          <thead><tr><th>Product Ordered</th><th>Units</th><th>Revenue</th></tr></thead>
          <tbody>
            ${sorted.map(row => `
              <tr>
                <td><strong>${row.name}</strong></td>
                <td>${row.qty}</td>
                <td><strong>${shared.formatINR(row.revenue)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
  }

  if (payBarsWrap) {
    const entries = Array.from(payChannelTotals.entries());
    const maxPay = Math.max(1, ...entries.map(([, val]) => val));
    payBarsWrap.innerHTML = entries.length === 0
      ? '<p style="color:#64748b;">No payment method data yet.</p>'
      : entries.map(([method, val]) => {
        const pct = Math.round((val / maxPay) * 100);
        return `
          <div class="bar-row">
            <div class="bar-meta"><span>${method}</span><span>${shared.formatINR(val)}</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
          </div>
        `;
      }).join('');
  }

  const custSummaryWrap = document.getElementById('reports-customer-summary');
  if (custSummaryWrap) {
    const customers = readCustomersMerged();
    custSummaryWrap.innerHTML = customers.length === 0
      ? '<p style="color:#64748b;">No customer accounts yet.</p>'
      : `
        <table class="admin-table">
          <thead><tr><th>Customer</th><th>Email</th><th>Orders</th><th>Total Spend</th><th>Account Status</th></tr></thead>
          <tbody>
            ${customers.sort((a, b) => (b.totalSpend || 0) - (a.totalSpend || 0)).slice(0, 8).map(c => `
              <tr>
                <td><strong>${c.name || 'Customer'}</strong></td>
                <td>${c.email || '—'}</td>
                <td>${c.orderCount || 0}</td>
                <td><strong>${shared.formatINR(c.totalSpend || 0)}</strong></td>
                <td><span class="status-badge ${c.blocked ? 'paused' : 'delivered'}">${c.blocked ? 'Suspended' : 'Active'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
  }
}

function renderSettingsTab() {
  const s = readWebsiteSettings();
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  };
  setVal('set-store-name', s.storeName || 'NexusStore');
  setVal('set-support-email', s.supportEmail || 'rathorebhuvi52@gmail.com');
  setVal('set-support-phone', s.supportPhone || '+91 7999510832');
  setVal('set-free-shipping', s.freeShippingThreshold ?? 999);
  setVal('set-announcement', s.announcementText || '');
  setVal('set-upi-id', s.merchantUpiId || '');
  setVal('set-upi-name', s.merchantUpiName || 'NexusStore');
  setVal('set-delivery-window', s.deliveryWindow || 'Free Express Shipping Nationwide');
  setVal('set-store-status', s.storeStatus || 'live');
}

function renderNotificationsTab() {
  const wrap = document.getElementById('admin-notifications-list');
  if (!wrap) return;
  const shared = getShared();
  const products = shared.getProducts();
  const orders = shared.getOrders();
  const alerts = [];

  products.forEach(p => {
    const meta = shared.getProductMeta(p);
    if (meta.stockType === 'out-of-stock') {
      alerts.push({ tone: 'paused', icon: 'fa-ban', title: `${p.name} is Out of Stock`, detail: 'All variants unavailable in storefront', actionTab: 'inventory', subFilter: 'out-of-stock', navKey: 'stock-alerts' });
    } else if (p.storageStock) {
      const oosKeys = Object.entries(p.storageStock).filter(([, st]) => st === 'out-of-stock').map(([k]) => k);
      if (oosKeys.length > 0) {
        alerts.push({ tone: 'paused', icon: 'fa-triangle-exclamation', title: `${p.name} (${oosKeys.join(', ')}) Out of Stock`, detail: 'Storage-specific variant marked out of stock', actionTab: 'inventory', subFilter: 'out-of-stock', navKey: 'stock-alerts' });
      }
    }
  });

  orders.slice(0, 5).forEach(o => {
    alerts.push({
      tone: o.trackingStep === 5 ? 'delivered' : 'shipped',
      icon: 'fa-bag-shopping',
      title: `Order #${o.orderId} • ${shared.formatINR(o.total)}`,
      detail: `${o.name} (${o.customerEmail || 'Customer'}) — ${o.status} • ${shared.formatOrderTimestamp ? shared.formatOrderTimestamp(o) : o.date}`,
      actionTab: 'orders',
      subFilter: 'all',
      navKey: 'orders-all'
    });
  });

  if (alerts.length === 0) {
    wrap.innerHTML = '<p style="color:#64748b;">All clear! No pending system notifications.</p>';
    return;
  }
  wrap.innerHTML = alerts.map(a => `
    <div class="coupon-row-card">
      <div>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span class="status-badge ${a.tone}"><i class="fa-solid ${a.icon}"></i> Alert</span>
          <strong>${a.title}</strong>
        </div>
        <div style="font-size:0.78rem;color:#64748b;margin-top:0.2rem;">${a.detail}</div>
      </div>
      <button type="button" class="btn-admin btn-admin-outline btn-admin-xs" data-notify-tab="${a.actionTab}" data-notify-filter="${a.subFilter}" data-notify-key="${a.navKey}">
        Open
      </button>
    </div>
  `).join('');
}

function renderAdminProfileTab() {
  const wrap = document.getElementById('admin-profile-card-body');
  if (!wrap) return;
  let loginAt = 'Active Session';
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.loginAt) loginAt = new Date(s.loginAt).toLocaleString('en-IN');
    }
  } catch (e) { }
  const apiEndpoint = getAdminApiBase() || 'Same-Origin /api (Vercel MongoDB)';
  wrap.innerHTML = `
    <div class="kpi-grid kpi-grid-2" style="margin-bottom:1.15rem;">
      <div class="kpi-card">
        <div class="kpi-icon"><i class="fa-solid fa-user-shield"></i></div>
        <div>
          <div class="kpi-label">Authorized Super Admin</div>
          <div class="kpi-value" style="font-size:1.15rem;">Bhuvi Rathore</div>
          <div class="kpi-sub">${ADMIN_EMAIL}</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon green"><i class="fa-solid fa-database"></i></div>
        <div>
          <div class="kpi-label">API Connection</div>
          <div class="kpi-value" style="font-size:1.05rem;">${apiEndpoint}</div>
          <div class="kpi-sub">Session started: ${loginAt}</div>
        </div>
      </div>
    </div>
    <div class="table-wrap">
      <table class="admin-table">
        <thead><tr><th>Role Level</th><th>Account Identity</th><th>Permissions &amp; Access</th><th>Status</th></tr></thead>
        <tbody>
          <tr>
            <td><span class="role-badge"><i class="fa-solid fa-crown"></i> Super Admin</span></td>
            <td><strong>${ADMIN_EMAIL}</strong></td>
            <td>Full Portal Access (Catalog, Orders, Customers, Finance, Coupons, Settings) + Backend API Secret Verification</td>
            <td><span class="status-badge delivered">Active</span></td>
          </tr>
          <tr>
            <td><span class="status-badge active">Customer</span></td>
            <td>Registered Storefront Accounts</td>
            <td>Shopping, Orders, Wishlist, Saved Addresses (No Admin Portal access)</td>
            <td><span class="status-badge delivered">Restricted</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderAllAdminTabs() {
  syncSidebarBadges();
  renderAnalyticsTab();
  renderProductsTab();
  renderCategoriesTab();
  renderOrdersTab();
  renderCustomersTab();
  renderPaymentsTab();
  renderCouponsTab();
  renderInventoryTab();
  renderReviewsTab();
  renderReportsTab();
  renderSettingsTab();
  renderNotificationsTab();
  renderAdminProfileTab();
  refreshLucideIcons();
}

function switchAdminTab(tabName, opts = {}) {
  activeAdminTab = tabName;
  const subFilter = opts.subFilter;
  const reportFocus = opts.reportFocus;
  const explicitKey = opts.navKey;

  if (tabName === 'orders' && subFilter !== undefined) {
    const ordSel = document.getElementById('orders-status-filter');
    if (ordSel) ordSel.value = subFilter;
    renderOrdersTab();
  } else if (tabName === 'inventory' && subFilter !== undefined) {
    const invSel = document.getElementById('inventory-stock-filter');
    if (invSel) invSel.value = subFilter;
    renderInventoryTab();
  } else if (tabName === 'payments' && subFilter !== undefined) {
    const paySel = document.getElementById('payments-method-filter');
    if (paySel) paySel.value = subFilter;
    renderPaymentsTab();
  }

  const customTitles = {
    'add-product': 'Add Product',
    'stock-alerts': 'Stock Alerts',
    'orders-pending': 'Pending Orders',
    'orders-processing': 'Processing Orders',
    'orders-shipped': 'Shipped Orders',
    'orders-delivered': 'Delivered Orders',
    'orders-cancelled': 'Cancelled Orders',
    'orders-returned': 'Returned Orders',
    'finance-revenue': 'Finance • Revenue',
    'gst-reports': 'GST & Tax Reports',
    refunds: 'Refunds & Adjustments',
    'sales-analytics': 'Sales Reports',
    'product-performance': 'Product Reports',
    'customer-reports': 'Customer Reports',
    discounts: 'Marketing • Discounts',
    promotions: 'Marketing • Promotions',
    'admin-users': 'System • Admin Users',
    'roles-permissions': 'System • Roles & Permissions'
  };
  const titles = {
    analytics: 'Dashboard Overview',
    products: 'All Products',
    categories: 'Categories',
    orders: 'All Orders',
    customers: 'All Customers',
    payments: 'Payments & Transactions',
    coupons: 'Marketing • Coupons & Discounts',
    inventory: 'Inventory Management',
    reviews: 'Customer Reviews',
    reports: 'Analytics & Reports',
    notifications: 'System Notifications',
    'admin-profile': 'Admin Users & Profile',
    settings: 'General & Store Settings'
  };
  const titleEl = document.getElementById('admin-page-title');
  if (titleEl) titleEl.textContent = (explicitKey && customTitles[explicitKey]) || titles[tabName] || 'Admin Dashboard';

  document.querySelectorAll('.sidebar-nav-btn').forEach(btn => {
    const btnKey = btn.getAttribute('data-nav-key');
    const isMatch = explicitKey ? (btnKey === explicitKey) : (btn.getAttribute('data-admin-tab') === tabName);
    btn.classList.toggle('active', isMatch);
    if (isMatch) {
      const grp = btn.closest('.sidebar-group');
      if (grp) {
        grp.classList.add('open');
        grp.querySelector('.sidebar-group-toggle')?.setAttribute('aria-expanded', 'true');
      }
    }
  });
  document.querySelectorAll('.admin-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `panel-${tabName}`);
  });

  if (tabName === 'reports' && reportFocus) {
    const focusMap = {
      gst: 'reports-kpi-grid',
      sales: 'reports-kpi-grid',
      products: 'reports-top-products',
      revenue: 'reports-payment-bars',
      customers: 'reports-customer-summary'
    };
    document.getElementById(focusMap[reportFocus])?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  }

  closeAdminMobileSidebar();
  refreshLucideIcons();
}

function closeAdminMobileSidebar() {
  document.getElementById('admin-sidebar')?.classList.remove('open');
  document.getElementById('admin-sidebar-overlay')?.classList.add('hidden');
}

function openProductModal(productId = null) {
  const modal = document.getElementById('product-editor-modal');
  const titleEl = document.getElementById('prod-modal-title');
  const shared = getShared();
  const existing = productId ? shared.getProducts().find(p => p.id === productId) : null;

  document.getElementById('edit-prod-id').value = existing ? existing.id : '';
  document.getElementById('edit-prod-name').value = existing ? existing.name : '';
  document.getElementById('edit-prod-category').value = existing ? existing.category : 'phones';
  document.getElementById('edit-prod-stock').value = existing ? shared.getProductMeta(existing).stockType : 'in-stock';
  document.getElementById('edit-prod-price').value = existing ? existing.price : 49999;
  document.getElementById('edit-prod-old-price').value = existing && existing.oldPrice ? existing.oldPrice : '';
  document.getElementById('edit-prod-tag').value = existing ? existing.tagText : 'New Arrival';
  document.getElementById('edit-prod-image').value = existing ? existing.image : 'assets/products/galaxy-s26-ultra.jpg';
  document.getElementById('edit-prod-desc').value = existing ? existing.description : '';

  const storageWrap = document.getElementById('edit-storage-stock-wrap');
  const storageListEl = document.getElementById('edit-storage-stock-list');
  if (storageWrap && storageListEl) {
    const storages = existing && Array.isArray(existing.storages) ? existing.storages : [];
    if (storages.length > 0) {
      const fallbackStock = existing ? shared.getProductMeta(existing).stockType : 'in-stock';
      storageListEl.innerHTML = storages.map(s => {
        const curVal = (existing.storageStock && existing.storageStock[s]) || fallbackStock;
        return `
          <div class="storage-stock-row">
            <span class="storage-stock-label">${s}</span>
            <select class="admin-select" data-storage-key="${s}">
              <option value="in-stock" ${curVal === 'in-stock' ? 'selected' : ''}>In Stock</option>
              <option value="low-stock" ${curVal === 'low-stock' ? 'selected' : ''}>Limited Stock</option>
              <option value="out-of-stock" ${curVal === 'out-of-stock' ? 'selected' : ''}>Out of Stock</option>
            </select>
          </div>
        `;
      }).join('');
      storageWrap.classList.remove('hidden');
    } else {
      storageListEl.innerHTML = '';
      storageWrap.classList.add('hidden');
    }
  }

  if (titleEl) titleEl.textContent = existing ? `Edit: ${existing.name}` : 'Add New Product';
  modal?.classList.remove('hidden');
}

function closeProductModal() {
  document.getElementById('product-editor-modal')?.classList.add('hidden');
}

function bootAdminWorkspace() {
  const loginScreen = document.getElementById('admin-login-screen');
  const shell = document.getElementById('admin-shell');
  const errEl = document.getElementById('admin-login-error');
  const roleBadge = document.getElementById('admin-role-badge');
  const authed = isAdminAuthenticated();

  if (loginScreen) loginScreen.classList.toggle('hidden', authed);
  if (shell) shell.classList.toggle('hidden', !authed);

  if (authed) {
    if (roleBadge) {
      roleBadge.innerHTML = '<i class="fa-solid fa-crown"></i> Super Admin Profile';
    }
    getShared().reloadAdminProducts();
    renderAllAdminTabs();
    syncAdminFromCloud(false);
    if (!adminCloudTimer && typeof setInterval === 'function' && isCloudSyncEnvironment()) {
      adminCloudTimer = setInterval(() => {
        if (isAdminAuthenticated()) syncAdminFromCloud(false);
      }, 15000);
    }
  } else {
    closeAdminMobileSidebar();
    setAdminCloudBadge(false, 'Local Mode');
    const emailInput = document.getElementById('admin-login-email');
    const pinInput = document.getElementById('admin-login-pin');
    if (emailInput) emailInput.value = '';
    if (pinInput) pinInput.value = '';
    if (adminCloudTimer && typeof clearInterval === 'function') {
      clearInterval(adminCloudTimer);
      adminCloudTimer = null;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Login Handlers
  let activeAdminRecoveryCode = '';

  function getSavedCustomAdminPassword() {
    try {
      return String(localStorage.getItem(ADMIN_CUSTOM_PWD_KEY) || '').trim();
    } catch (e) {
      return '';
    }
  }

  function getRegisteredAdminRecoveryDigits() {
    try {
      const settings = readWebsiteSettings();
      const sDigits = String(settings?.supportPhone || '').replace(/\D/g, '').slice(-10);
      if (sDigits.length === 10) return sDigits;
    } catch (e) { }
    return ADMIN_RECOVERY_PHONE;
  }

  function verifyAdminForgotIdentity({ email, phone }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    if (!isAuthorizedAdminEmail(cleanEmail)) {
      return { ok: false, message: 'Only the authorized Super Admin email is eligible for password reset.' };
    }
    const expectedDigits = getRegisteredAdminRecoveryDigits();
    if (!cleanDigits || (cleanDigits !== expectedDigits && cleanDigits !== ADMIN_RECOVERY_PHONE)) {
      return { ok: false, message: 'Registered recovery mobile number does not match our Super Admin records.' };
    }
    activeAdminRecoveryCode = String(Math.floor(100000 + Math.random() * 900000));
    return { ok: true, code: activeAdminRecoveryCode };
  }

  async function resetAdminPasswordWithCode({ email, phone, code, newPassword, confirmPassword }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    const cleanCode = String(code || '').trim();
    const nextPwd = String(newPassword || '').trim();
    const confirmPwd = String(confirmPassword || '').trim();

    if (!isAuthorizedAdminEmail(cleanEmail)) {
      return { ok: false, message: 'Invalid Super Admin email.' };
    }
    const expectedDigits = getRegisteredAdminRecoveryDigits();
    if (!cleanDigits || (cleanDigits !== expectedDigits && cleanDigits !== ADMIN_RECOVERY_PHONE)) {
      return { ok: false, message: 'Registered recovery mobile number does not match.' };
    }
    if (!activeAdminRecoveryCode || cleanCode !== activeAdminRecoveryCode) {
      return { ok: false, message: 'Invalid or expired 6-digit recovery code.' };
    }
    if (nextPwd.length < 6) {
      return { ok: false, message: 'New password must be at least 6 characters long.' };
    }
    if (nextPwd !== confirmPwd) {
      return { ok: false, message: 'New password and confirm password do not match.' };
    }

    const cloudRes = await adminCloudFetch('/api/accounts', {
      method: 'POST',
      body: JSON.stringify({
        action: 'adminResetPassword',
        email: cleanEmail,
        phone: cleanDigits,
        recoveryCode: cleanCode,
        expectedCode: activeAdminRecoveryCode,
        newPassword: nextPwd
      })
    });
    if (cloudRes && cloudRes.configured && !cloudRes.ok) {
      return { ok: false, message: cloudRes.message || 'Cloud password reset failed.' };
    }

    try {
      localStorage.setItem(ADMIN_CUSTOM_PWD_KEY, nextPwd);
    } catch (e) { }
    activeAdminRecoveryCode = '';
    return { ok: true, message: 'Super Admin password updated. Please log in with your new password.' };
  }

  async function authenticateAdminLoginCredential(email, pin) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPin = String(pin || '').trim();
    if (!isAuthorizedAdminEmail(cleanEmail)) {
      return { ok: false, message: 'Access Denied: Only authorized Super Admin credentials are allowed.' };
    }
    if (isCloudSyncEnvironment()) {
      const cloudLogin = await adminCloudFetch('/api/accounts', {
        method: 'POST',
        body: JSON.stringify({ action: 'login', email: cleanEmail, password: cleanPin })
      });
      if (cloudLogin && cloudLogin.configured) {
        if (cloudLogin.ok) return { ok: true };
        return { ok: false, message: cloudLogin.message || 'Incorrect Admin password.' };
      }
    }
    const customPwd = getSavedCustomAdminPassword();
    if (customPwd) {
      if (cleanPin === customPwd) return { ok: true };
      return { ok: false, message: 'Incorrect password. Use your new password (old default PINs are disabled).' };
    }
    if (VALID_ADMIN_PINS.includes(cleanPin)) return { ok: true };
    return { ok: false, message: 'Incorrect Admin PIN or password.' };
  }

  if (typeof window !== 'undefined') {
    window.verifyAdminForgotIdentity = verifyAdminForgotIdentity;
    window.resetAdminPasswordWithCode = resetAdminPasswordWithCode;
    window.authenticateAdminLoginCredential = authenticateAdminLoginCredential;
  }

  document.getElementById('admin-login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-login-email').value.trim().toLowerCase();
    const pin = document.getElementById('admin-login-pin').value.trim();
    const errEl = document.getElementById('admin-login-error');

    const authCheck = await authenticateAdminLoginCredential(email, pin);
    if (!authCheck.ok) {
      if (!isAuthorizedAdminEmail(email)) clearAdminSession();
      if (errEl) {
        errEl.textContent = authCheck.message || 'Incorrect Admin PIN or password.';
        errEl.classList.remove('hidden');
      }
      return;
    }

    errEl?.classList.add('hidden');
    setAdminAuthenticated(email, VALID_ADMIN_PINS.includes(pin) ? pin : 'admin123');
    bootAdminWorkspace();
    if (typeof window !== 'undefined' && window.Swal && typeof window.Swal.fire === 'function') {
      window.Swal.fire({
        icon: 'success',
        title: 'Welcome to Bhupendr Rathore',
        text: 'Signed in to NexusOps Super Admin Dashboard.',
        confirmButtonText: 'Continue',
        confirmButtonColor: '#7c3aed',
        timer: 2600
      });
    }
    showAdminToast('Welcome to Bhupendr Rathore');
  });

  document.getElementById('btn-toggle-login-pin')?.addEventListener('click', (e) => {
    const pinInput = document.getElementById('admin-login-pin');
    if (!pinInput) return;
    const show = pinInput.type === 'password';
    pinInput.type = show ? 'text' : 'password';
    const icon = e.currentTarget.querySelector('i');
    if (icon) icon.className = show ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash';
  });

  function openAdminForgotModal() {
    activeAdminRecoveryCode = '';
    const errEl = document.getElementById('forgot-adm-error');
    const stepEl = document.getElementById('forgot-step-reset');
    const submitBtn = document.getElementById('btn-forgot-submit-reset');
    const codeBanner = document.getElementById('forgot-code-display');
    const emailInput = document.getElementById('forgot-adm-email');
    const loginEmailVal = document.getElementById('admin-login-email')?.value?.trim() || '';
    if (emailInput) emailInput.value = loginEmailVal;
    document.getElementById('admin-forgot-form')?.reset();
    if (emailInput && loginEmailVal) emailInput.value = loginEmailVal;
    if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
    if (stepEl) stepEl.classList.add('hidden');
    if (submitBtn) submitBtn.classList.add('hidden');
    if (codeBanner) codeBanner.textContent = '';
    document.getElementById('admin-forgot-modal')?.classList.remove('hidden');
  }
  function closeAdminForgotModal() {
    document.getElementById('admin-forgot-modal')?.classList.add('hidden');
  }

  document.getElementById('btn-admin-forgot-pin')?.addEventListener('click', openAdminForgotModal);
  document.getElementById('btn-close-forgot-modal')?.addEventListener('click', closeAdminForgotModal);
  document.getElementById('btn-cancel-forgot-modal')?.addEventListener('click', closeAdminForgotModal);

  document.getElementById('btn-forgot-send-code')?.addEventListener('click', () => {
    const email = document.getElementById('forgot-adm-email')?.value || '';
    const phone = document.getElementById('forgot-adm-phone')?.value || '';
    const errEl = document.getElementById('forgot-adm-error');
    const stepEl = document.getElementById('forgot-step-reset');
    const submitBtn = document.getElementById('btn-forgot-submit-reset');
    const codeBanner = document.getElementById('forgot-code-display');
    const res = verifyAdminForgotIdentity({ email, phone });
    if (!res.ok) {
      if (errEl) { errEl.textContent = res.message; errEl.classList.remove('hidden'); }
      return;
    }
    if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
    if (codeBanner) {
      codeBanner.innerHTML = `<i class="fa-solid fa-circle-check"></i> Identity Verified • Recovery Code: <strong style="font-size:0.98rem;letter-spacing:0.1em;">${res.code}</strong>`;
    }
    if (stepEl) stepEl.classList.remove('hidden');
    if (submitBtn) submitBtn.classList.remove('hidden');
    showAdminToast('Recovery code generated. Enter it below to reset password.');
  });

  document.getElementById('admin-forgot-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('forgot-adm-email')?.value || '';
    const phone = document.getElementById('forgot-adm-phone')?.value || '';
    const code = document.getElementById('forgot-adm-code')?.value || '';
    const newPassword = document.getElementById('forgot-adm-new-pass')?.value || '';
    const confirmPassword = document.getElementById('forgot-adm-confirm-pass')?.value || '';
    const errEl = document.getElementById('forgot-adm-error');
    const res = await resetAdminPasswordWithCode({ email, phone, code, newPassword, confirmPassword });
    if (!res.ok) {
      if (errEl) { errEl.textContent = res.message; errEl.classList.remove('hidden'); }
      return;
    }
    if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
    closeAdminForgotModal();
    const loginEmailEl = document.getElementById('admin-login-email');
    const loginPinEl = document.getElementById('admin-login-pin');
    if (loginEmailEl) loginEmailEl.value = ADMIN_EMAIL;
    if (loginPinEl) loginPinEl.value = '';
    if (typeof window !== 'undefined' && window.Swal && typeof window.Swal.fire === 'function') {
      window.Swal.fire({
        icon: 'success',
        title: 'Password Reset Successful!',
        text: 'You can now log in using your new Super Admin password.',
        confirmButtonColor: '#7c3aed'
      });
    }
    showAdminToast('Password reset successful! Sign in with your new password.');
  });

  function performAdminSignOut() {
    closeAdminMobileSidebar();
    clearAdminSession();
    bootAdminWorkspace();
    showAdminToast('Logged out from Admin Dashboard.');
  }

  function confirmAdminSignOut() {
    closeAdminMobileSidebar();
    let signedEmail = ADMIN_EMAIL;
    try {
      const sess = JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || '{}');
      if (sess && sess.email) signedEmail = sess.email;
    } catch (e) { }

    if (typeof window !== 'undefined' && window.Swal && typeof window.Swal.fire === 'function') {
      window.Swal.fire({
        icon: 'warning',
        title: 'Confirm Logout?',
        text: `Are you sure you want to logout (${signedEmail}) from NexusOps Admin Portal?`,
        showCancelButton: true,
        confirmButtonColor: '#dc2626',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Yes, Logout',
        cancelButtonText: 'Stay Logged In',
        reverseButtons: true
      }).then((res) => {
        if (res && res.isConfirmed) performAdminSignOut();
      });
      return;
    }
    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      if (!window.confirm(`Are you sure you want to logout (${signedEmail}) from NexusOps Admin Portal?`)) return;
    }
    performAdminSignOut();
  }
  if (typeof window !== 'undefined') window.confirmAdminSignOut = confirmAdminSignOut;

  document.getElementById('btn-admin-logout')?.addEventListener('click', () => {
    confirmAdminSignOut();
  });

  // Collapsible Sidebar Groups
  document.querySelectorAll('.sidebar-group-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const grp = toggle.closest('.sidebar-group');
      if (!grp) return;
      const isOpen = grp.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Navigation Tabs
  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.getAttribute('data-admin-tab'), {
      subFilter: btn.getAttribute('data-sub-filter') ?? undefined,
      reportFocus: btn.getAttribute('data-report-focus') ?? undefined,
      navKey: btn.getAttribute('data-nav-key') ?? undefined
    }));
  });
  document.querySelectorAll('[data-jump-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.getAttribute('data-jump-tab')));
  });
  document.getElementById('admin-notifications-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-notify-tab]');
    if (!btn) return;
    switchAdminTab(btn.getAttribute('data-notify-tab'), {
      subFilter: btn.getAttribute('data-notify-filter') ?? undefined,
      navKey: btn.getAttribute('data-notify-key') ?? undefined
    });
  });

  // Mobile Sidebar
  document.getElementById('btn-admin-menu')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar')?.classList.add('open');
    document.getElementById('admin-sidebar-overlay')?.classList.remove('hidden');
  });
  document.getElementById('btn-admin-sidebar-close')?.addEventListener('click', closeAdminMobileSidebar);
  document.getElementById('admin-sidebar-overlay')?.addEventListener('click', closeAdminMobileSidebar);

  document.getElementById('btn-topbar-overview')?.addEventListener('click', () => switchAdminTab('analytics', { navKey: 'overview' }));
  document.getElementById('btn-topbar-notifications')?.addEventListener('click', () => switchAdminTab('notifications', { navKey: 'notifications' }));
  document.getElementById('admin-role-badge')?.addEventListener('click', () => switchAdminTab('admin-profile', { navKey: 'admin-users' }));
  document.getElementById('sidebar-add-product-btn')?.addEventListener('click', () => {
    switchAdminTab('products', { navKey: 'add-product' });
    openProductModal();
  });

  document.getElementById('dashboard-date-range')?.addEventListener('change', (e) => {
    activeDashboardDateRange = e.target.value || 'all';
    renderAnalyticsTab();
  });

  document.getElementById('sales-period-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sales-period]');
    if (!btn) return;
    activeSalesPeriod = btn.getAttribute('data-sales-period') || 'daily';
    document.querySelectorAll('#sales-period-tabs [data-sales-period]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-sales-period') === activeSalesPeriod);
    });
    renderSalesOverviewChart(filterOrdersByDateRange(getShared().getOrders(), activeDashboardDateRange));
  });

  document.getElementById('analytics-recent-orders')?.addEventListener('click', (e) => {
    const manageBtn = e.target.closest('[data-recent-order-id]');
    if (manageBtn) {
      const ordId = manageBtn.getAttribute('data-recent-order-id');
      const ordSearch = document.getElementById('orders-search-input');
      if (ordSearch) ordSearch.value = ordId;
      switchAdminTab('orders', { subFilter: 'all', navKey: 'orders-all' });
      renderOrdersTab();
      return;
    }
    const invBtn = e.target.closest('[data-recent-invoice-id]');
    if (invBtn) {
      const ordId = invBtn.getAttribute('data-recent-invoice-id');
      const ord = getShared().getOrders().find(o => o.orderId === ordId);
      if (ord) downloadAdminOrderInvoice(ord);
    }
  });

  const globalSearchInput = document.getElementById('admin-global-search');
  const globalSearchResults = document.getElementById('admin-global-search-results');
  const renderGlobalSearchResults = (rawQ) => {
    if (!globalSearchResults) return;
    const q = String(rawQ || '').trim().toLowerCase();
    if (!q) {
      globalSearchResults.classList.add('hidden');
      globalSearchResults.innerHTML = '';
      return;
    }
    const shared = getShared();
    const matchedProducts = shared.getProducts().filter(p => `${p.name} ${p.categoryLabel} ${p.id}`.toLowerCase().includes(q)).slice(0, 4);
    const matchedOrders = shared.getOrders().filter(o => `${o.orderId} ${o.name} ${o.customerEmail || ''}`.toLowerCase().includes(q)).slice(0, 4);
    const matchedCustomers = readCustomersMerged().filter(c => `${c.name} ${c.email} ${c.phone || ''}`.toLowerCase().includes(q)).slice(0, 3);
    const rows = [
      ...matchedOrders.map(o => ({ type: 'Order', title: `#${o.orderId} • ${o.name}`, sub: `${shared.formatINR(o.total)} • ${o.status}`, tab: 'orders', filterVal: o.orderId, inputId: 'orders-search-input' })),
      ...matchedProducts.map(p => ({ type: 'Product', title: p.name, sub: `${p.categoryLabel} • ${shared.formatINR(p.price)}`, tab: 'products', filterVal: p.name, inputId: 'products-search-input' })),
      ...matchedCustomers.map(c => ({ type: 'Customer', title: c.name || c.email, sub: `${c.email} • ${c.orderCount || 0} orders`, tab: 'customers', filterVal: c.email || c.name, inputId: 'customers-search-input' }))
    ];
    globalSearchResults.innerHTML = rows.length === 0
      ? '<div class="global-search-empty">No matching products, orders, or customers found.</div>'
      : rows.map(r => `
          <button type="button" class="global-search-item" data-gs-tab="${r.tab}" data-gs-input="${r.inputId}" data-gs-val="${String(r.filterVal).replace(/"/g, '&quot;')}">
            <span class="gs-tag">${r.type}</span>
            <div class="gs-meta">
              <strong>${r.title}</strong>
              <small>${r.sub}</small>
            </div>
          </button>
        `).join('');
    globalSearchResults.classList.remove('hidden');
  };
  globalSearchInput?.addEventListener('input', (e) => renderGlobalSearchResults(e.target.value));
  globalSearchInput?.addEventListener('focus', (e) => {
    if (e.target.value.trim()) renderGlobalSearchResults(e.target.value);
  });
  globalSearchResults?.addEventListener('click', (e) => {
    const item = e.target.closest('[data-gs-tab]');
    if (!item) return;
    const tab = item.getAttribute('data-gs-tab');
    const inpId = item.getAttribute('data-gs-input');
    const val = item.getAttribute('data-gs-val') || '';
    const targetInput = document.getElementById(inpId);
    if (targetInput) targetInput.value = val;
    globalSearchResults.classList.add('hidden');
    switchAdminTab(tab);
    renderAllAdminTabs();
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#topbar-search-wrap')) {
      globalSearchResults?.classList.add('hidden');
    }
  });

  document.getElementById('btn-admin-refresh')?.addEventListener('click', async () => {
    getShared().reloadAdminProducts();
    renderAllAdminTabs();
    const synced = await syncAdminFromCloud(true);
    if (!synced) showAdminToast('Synced local orders, products, and coupons.');
  });

  // Orders Search, Filter & Delegated Actions
  document.getElementById('orders-search-input')?.addEventListener('input', renderOrdersTab);
  document.getElementById('orders-status-filter')?.addEventListener('change', renderOrdersTab);

  document.getElementById('admin-orders-list')?.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-action="order-status"]');
    if (!sel || sel.value === 'user-cancelled') return;
    const orderId = sel.getAttribute('data-order-id');
    const rawVal = Number(sel.value);
    const shared = getShared();
    let stepIdx = 0;
    let stepLabel = 'Order Placed';
    let statusText = 'Order Placed';
    let cancelledBy = null;
    let cancelledAt = null;
    let cancelReason = null;
    if (rawVal === -1) {
      stepIdx = -1;
      stepLabel = 'Cancelled by Admin';
      statusText = 'Cancelled by Admin';
      cancelledBy = 'admin';
      cancelledAt = new Date().toISOString();
      cancelReason = 'Cancelled by Admin';
    } else if (rawVal === -2) {
      stepIdx = -1;
      stepLabel = 'Returned & Refunded';
      statusText = 'Returned & Refunded';
    } else {
      stepIdx = Math.min(5, Math.max(0, rawVal || 0));
      stepLabel = shared.ORDER_TIMELINE_STEPS[stepIdx].label;
      statusText = stepIdx === 5 ? 'Delivered' : `${stepLabel} (Updated by Admin)`;
    }

    const orders = shared.getOrders().map(o => o.orderId === orderId ? {
      ...o,
      trackingStep: stepIdx,
      status: statusText,
      cancelledBy,
      cancelledAt,
      cancelReason,
      updatedBy: 'admin'
    } : o);
    shared.saveOrders(orders);
    adminCloudFetch('/api/orders', {
      method: 'PATCH',
      body: JSON.stringify({
        orderId,
        trackingStep: stepIdx,
        status: statusText,
        cancelledBy,
        cancelledAt,
        cancelReason,
        updatedBy: 'admin'
      })
    });
    renderAllAdminTabs();
    showAdminToast(`Order #${orderId} updated to "${stepLabel}".`);
  });

  function bookOrderFromAdmin({ customerEmail, name, phone, address, payMethod, productId, qty = 1 }) {
    const shared = getShared();
    const product = shared.getProducts().find(p => p.id === productId);
    if (!product) {
      showAdminToast('Please select a valid catalog product.', false);
      return null;
    }
    const cleanQty = Math.max(1, Number(qty) || 1);
    const unitPrice = Number(product.price) || 0;
    const subtotal = unitPrice * cleanQty;
    const gstRate = typeof shared.getProductGstRate === 'function' ? shared.getProductGstRate(product) : 18;
    const gst = Math.round(subtotal * (gstRate / 100));
    const total = subtotal + gst;
    const now = new Date();
    const newOrder = shared.normalizeOrderRecord({
      orderId: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
      transactionId: 'ADM-' + Math.floor(100000 + Math.random() * 900000),
      date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      orderTime: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }),
      createdAt: now.toISOString(),
      estimatedDelivery: '2–3 Business Days',
      items: [{ id: product.id, name: product.name, qty: cleanQty, price: unitPrice, gstRate }],
      subtotal,
      discount: 0,
      shipping: 0,
      gst,
      total,
      status: 'Order Placed by Admin',
      trackingStep: 0,
      placedBy: 'admin',
      updatedBy: 'admin',
      cancelledBy: null,
      name: String(name || 'Customer').trim(),
      customerEmail: String(customerEmail || '').trim().toLowerCase(),
      address: String(address || 'Gwalior, MP').trim(),
      phone: String(phone || '7999510832').trim(),
      payMethod: payMethod || 'Razorpay (UPI)'
    });
    const allOrders = [newOrder, ...shared.getOrders()];
    shared.saveOrders(allOrders);
    adminCloudFetch('/api/orders', { method: 'POST', body: JSON.stringify(newOrder) });
    renderAllAdminTabs();
    showAdminToast(`Order #${newOrder.orderId} booked by Admin for ${newOrder.name}.`);
    return newOrder;
  }
  window.bookOrderFromAdmin = bookOrderFromAdmin;

  function openBookOrderModal() {
    const prodSelect = document.getElementById('book-ord-product');
    if (prodSelect) {
      const products = getShared().getProducts().filter(p => getShared().getProductMeta(p).stockType !== 'out-of-stock');
      prodSelect.innerHTML = products.map(p => `<option value="${p.id}">${p.name} — ${getShared().formatINR(p.price)}</option>`).join('');
    }
    document.getElementById('admin-book-order-modal')?.classList.remove('hidden');
  }
  function closeBookOrderModal() {
    document.getElementById('admin-book-order-modal')?.classList.add('hidden');
  }
  document.getElementById('btn-admin-book-order')?.addEventListener('click', openBookOrderModal);
  document.getElementById('btn-close-book-order-modal')?.addEventListener('click', closeBookOrderModal);
  document.getElementById('btn-cancel-book-order-modal')?.addEventListener('click', closeBookOrderModal);
  document.getElementById('admin-book-order-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const created = bookOrderFromAdmin({
      customerEmail: document.getElementById('book-ord-email')?.value || '',
      name: document.getElementById('book-ord-name')?.value || '',
      phone: document.getElementById('book-ord-phone')?.value || '',
      payMethod: document.getElementById('book-ord-pay')?.value || 'Razorpay (UPI)',
      productId: document.getElementById('book-ord-product')?.value || '',
      qty: document.getElementById('book-ord-qty')?.value || 1,
      address: document.getElementById('book-ord-address')?.value || ''
    });
    if (created) {
      e.target.reset();
      closeBookOrderModal();
    }
  });

  async function verifyOrderPaymentById(orderId) {
    if (!orderId) return;
    const shared = getShared();
    const verifiedAt = new Date().toISOString();
    const updated = shared.getOrders().map(o => o.orderId === orderId
      ? { ...o, paymentStatus: 'Verified', paymentVerified: true, paymentVerifiedAt: verifiedAt }
      : o);
    shared.saveOrders(updated);
    await adminCloudFetch('/api/orders', {
      method: 'PATCH',
      body: JSON.stringify({ orderId, paymentStatus: 'Verified', paymentVerified: true, paymentVerifiedAt: verifiedAt })
    });
    renderAllAdminTabs();
    showAdminToast(`Payment verified and confirmed for #${orderId}.`);
  }

  document.getElementById('admin-orders-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const orderId = btn.getAttribute('data-order-id');
    const shared = getShared();

    if (action === 'verify-payment') {
      verifyOrderPaymentById(orderId);
      return;
    }

    if (action === 'order-invoice') {
      const ord = shared.getOrders().find(o => o.orderId === orderId);
      if (!ord) return;
      const html = shared.buildOrderInvoiceHtml(ord);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `NexusStore_Invoice_${ord.orderId}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showAdminToast(`Downloaded invoice for #${orderId}.`);
    } else if (action === 'order-delete') {
      const next = shared.getOrders().filter(o => o.orderId !== orderId);
      shared.saveOrders(next);
      adminCloudFetch(`/api/orders?orderId=${encodeURIComponent(orderId)}`, { method: 'DELETE' });
      renderAllAdminTabs();
      showAdminToast(`Order #${orderId} deleted.`);
    }
  });

  // Products Filters, CRUD Modal & Reset
  document.getElementById('products-search-input')?.addEventListener('input', renderProductsTab);
  document.getElementById('products-cat-filter')?.addEventListener('change', renderProductsTab);
  document.getElementById('btn-open-add-product')?.addEventListener('click', () => openProductModal(null));
  document.getElementById('btn-close-prod-modal')?.addEventListener('click', closeProductModal);
  document.getElementById('btn-cancel-prod-modal')?.addEventListener('click', closeProductModal);

  document.getElementById('btn-reset-catalog')?.addEventListener('click', () => {
    localStorage.removeItem(ADMIN_PRODUCTS_KEY);
    getShared().reloadAdminProducts();
    pushAdminStoreConfig({ catalog: { overrides: {}, custom: [], deletedIds: [] } });
    renderAllAdminTabs();
    showAdminToast('Catalog restored to default products.');
  });

  document.getElementById('admin-products-table')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');

    if (action === 'edit-product') {
      openProductModal(id);
    } else if (action === 'delete-product') {
      const state = readAdminProductState();
      state.custom = state.custom.filter(cp => cp.id !== id);
      if (!state.deletedIds.includes(id)) state.deletedIds.push(id);
      delete state.overrides[id];
      writeAdminProductState(state);
      renderAllAdminTabs();
      showAdminToast('Product removed from catalog.');
    }
  });

  document.getElementById('edit-prod-stock')?.addEventListener('change', (e) => {
    const nextVal = e.target.value;
    document.querySelectorAll('#edit-storage-stock-list select[data-storage-key]').forEach(sel => {
      sel.value = nextVal;
    });
  });

  document.getElementById('product-editor-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const existingId = document.getElementById('edit-prod-id').value.trim();
    const name = document.getElementById('edit-prod-name').value.trim();
    const category = document.getElementById('edit-prod-category').value;
    let stockType = document.getElementById('edit-prod-stock').value;
    const price = Number(document.getElementById('edit-prod-price').value) || 0;
    const oldPriceVal = Number(document.getElementById('edit-prod-old-price').value) || 0;
    const oldPrice = oldPriceVal > price ? oldPriceVal : null;
    const tagText = document.getElementById('edit-prod-tag').value.trim() || 'Featured';
    const image = document.getElementById('edit-prod-image').value.trim() || 'assets/products/galaxy-s26-ultra.jpg';
    const description = document.getElementById('edit-prod-desc').value.trim();

    const storageSelects = Array.from(document.querySelectorAll('#edit-storage-stock-list select[data-storage-key]'));
    const storageStock = {};
    storageSelects.forEach(sel => {
      const k = sel.getAttribute('data-storage-key');
      if (k) storageStock[k] = sel.value || 'in-stock';
    });
    const storageVals = Object.values(storageStock);
    if (storageVals.length > 0) {
      if (storageVals.every(v => v === 'out-of-stock')) {
        stockType = 'out-of-stock';
      } else if (storageVals.some(v => v === 'in-stock')) {
        stockType = 'in-stock';
      } else {
        stockType = 'low-stock';
      }
    }

    const catLabels = {
      phones: 'Smartphones',
      laptops: 'Laptops',
      audio: 'Audio & Sound',
      gaming: 'Gaming & Monitors',
      accessories: 'Accessories',
      fashion: 'Fashion',
      food: 'Food & Grocery',
      beauty: 'Beauty & Care',
      home: 'Home & Living',
      appliances: 'Appliances',
      sports: 'Sports & Fitness'
    };
    const catIcons = {
      phones: 'fa-mobile-screen',
      laptops: 'fa-laptop',
      audio: 'fa-headphones',
      gaming: 'fa-gamepad',
      accessories: 'fa-keyboard',
      fashion: 'fa-shirt',
      food: 'fa-bowl-food',
      beauty: 'fa-sparkles',
      home: 'fa-couch',
      appliances: 'fa-blender',
      sports: 'fa-dumbbell'
    };

    const state = readAdminProductState();
    const patch = {
      name,
      category,
      categoryLabel: catLabels[category] || 'Tech Gear',
      stockType,
      price,
      oldPrice,
      tag: oldPrice ? 'tag-deal' : 'tag-new',
      tagText,
      image,
      description,
      ...(Object.keys(storageStock).length > 0 ? { storageStock } : {})
    };

    if (existingId) {
      const customIdx = state.custom.findIndex(c => c.id === existingId);
      if (customIdx >= 0) {
        state.custom[customIdx] = { ...state.custom[customIdx], ...patch };
      } else {
        state.overrides[existingId] = { ...(state.overrides[existingId] || {}), ...patch };
      }
      showAdminToast(`Updated "${name}" in storefront catalog.`);
    } else {
      const newId = 'custom_' + Date.now();
      state.custom.unshift({
        id: newId,
        icon: catIcons[category] || 'fa-microchip',
        rating: 4.8,
        reviews: 12,
        colors: ['Default Edition'],
        colorImages: { 'Default Edition': image },
        specs: ['Verified NexusStore Product', '1-Year Manufacturer Warranty', 'Fast Insured Delivery'],
        ...patch
      });
      showAdminToast(`Added "${name}" to NexusStore catalog.`);
    }

    writeAdminProductState(state);
    closeProductModal();
    renderAllAdminTabs();
  });

  // Coupons CRUD
  document.getElementById('coupon-create-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('coupon-code-input').value.trim().toUpperCase();
    const discountPct = Math.min(100, Math.max(1, Number(document.getElementById('coupon-pct-input').value) || 10));
    const minOrder = Math.max(0, Number(document.getElementById('coupon-min-input').value) || 0);
    const label = document.getElementById('coupon-label-input').value.trim() || `${discountPct}% OFF Storewide`;
    if (!code) return;

    const list = readCoupons().filter(c => String(c.code).toUpperCase() !== code);
    list.unshift({ code, discountPct, minOrder, active: true, label });
    writeCoupons(list);
    e.target.reset();
    document.getElementById('coupon-pct-input').value = 15;
    document.getElementById('coupon-min-input').value = 0;
    renderAllAdminTabs();
    showAdminToast(`Coupon "${code}" (${discountPct}% OFF) activated.`);
  });

  document.getElementById('admin-coupons-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const code = btn.getAttribute('data-code');
    let list = readCoupons();

    if (action === 'toggle-coupon') {
      list = list.map(c => c.code === code ? { ...c, active: c.active === false } : c);
      writeCoupons(list);
      renderAllAdminTabs();
      showAdminToast(`Updated status for coupon "${code}".`);
    } else if (action === 'delete-coupon') {
      list = list.filter(c => c.code !== code);
      writeCoupons(list);
      renderAllAdminTabs();
      showAdminToast(`Deleted coupon "${code}".`);
    }
  });

  // Categories CRUD
  document.getElementById('category-create-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const slug = (document.getElementById('cat-slug-input')?.value || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    const label = (document.getElementById('cat-label-input')?.value || '').trim();
    const desc = (document.getElementById('cat-desc-input')?.value || '').trim();
    if (!slug || !label) return;
    const list = readCategories().filter(c => c.slug !== slug);
    list.push({ slug, label, desc, active: true });
    writeCategories(list);
    e.target.reset();
    renderAllAdminTabs();
    showAdminToast(`Saved category "${label}".`);
  });

  document.getElementById('admin-categories-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const slug = btn.getAttribute('data-slug');
    let list = readCategories();
    if (action === 'toggle-category') {
      list = list.map(c => c.slug === slug ? { ...c, active: c.active === false } : c);
      writeCategories(list);
      renderAllAdminTabs();
      showAdminToast(`Updated category "${slug}".`);
    } else if (action === 'delete-category') {
      list = list.filter(c => c.slug !== slug);
      writeCategories(list);
      renderAllAdminTabs();
      showAdminToast(`Deleted category "${slug}".`);
    }
  });

  // Customers Search, Filter & Suspend/Unblock
  document.getElementById('customers-search-input')?.addEventListener('input', renderCustomersTab);
  document.getElementById('customers-status-filter')?.addEventListener('change', renderCustomersTab);
  document.getElementById('admin-customers-table')?.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action="toggle-customer-block"]');
    if (!btn) return;
    const email = btn.getAttribute('data-email');
    const nextBlocked = btn.getAttribute('data-blocked') !== '1';
    try {
      const rawCloud = localStorage.getItem(ADMIN_CUSTOMERS_KEY);
      if (rawCloud) {
        const list = JSON.parse(rawCloud).map(a => String(a.email).toLowerCase() === email ? { ...a, blocked: nextBlocked } : a);
        localStorage.setItem(ADMIN_CUSTOMERS_KEY, JSON.stringify(list));
      }
    } catch (err) { }
    await adminCloudFetch('/api/accounts', {
      method: 'PATCH',
      body: JSON.stringify({ email, blocked: nextBlocked })
    });
    renderAllAdminTabs();
    showAdminToast(`${nextBlocked ? 'Suspended' : 'Activated'} customer account ${email}.`);
  });

  // Payments Search, Filter & Status Updates
  document.getElementById('payments-search-input')?.addEventListener('input', renderPaymentsTab);
  document.getElementById('payments-method-filter')?.addEventListener('change', renderPaymentsTab);
  document.getElementById('admin-payments-table')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="verify-payment"]');
    if (!btn) return;
    verifyOrderPaymentById(btn.getAttribute('data-order-id'));
  });
  document.getElementById('admin-payments-table')?.addEventListener('change', async (e) => {
    const sel = e.target.closest('[data-action="payment-status"]');
    if (!sel) return;
    const orderId = sel.getAttribute('data-order-id');
    const paymentStatus = sel.value;
    const paymentVerified = paymentStatus === 'Verified';
    const shared = getShared();
    const updated = shared.getOrders().map(o => o.orderId === orderId ? { ...o, paymentStatus, paymentVerified } : o);
    shared.saveOrders(updated);
    await adminCloudFetch('/api/orders', {
      method: 'PATCH',
      body: JSON.stringify({ orderId, paymentStatus, paymentVerified })
    });
    renderAllAdminTabs();
    showAdminToast(`Payment status for #${orderId} set to ${paymentStatus}.`);
  });

  // Inventory Management Filters, Global Stock Select & 1-Click Storage Toggle
  document.getElementById('inventory-search-input')?.addEventListener('input', renderInventoryTab);
  document.getElementById('inventory-stock-filter')?.addEventListener('change', renderInventoryTab);
  document.getElementById('admin-inventory-table')?.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-action="inv-global-stock"]');
    if (!sel) return;
    const id = sel.getAttribute('data-id');
    const stockType = sel.value;
    const state = readAdminProductState();
    const prod = getShared().getProducts().find(p => p.id === id);
    const storageStock = {};
    if (prod && Array.isArray(prod.storages)) {
      prod.storages.forEach(s => { storageStock[s] = stockType; });
    }
    const customIdx = state.custom.findIndex(c => c.id === id);
    if (customIdx >= 0) {
      state.custom[customIdx] = { ...state.custom[customIdx], stockType, ...(prod?.storages?.length ? { storageStock } : {}) };
    } else {
      state.overrides[id] = { ...(state.overrides[id] || {}), stockType, ...(prod?.storages?.length ? { storageStock } : {}) };
    }
    writeAdminProductState(state);
    renderAllAdminTabs();
    showAdminToast(`Updated stock for "${prod?.name || id}" to ${stockType}.`);
  });

  document.getElementById('admin-inventory-table')?.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-action="edit-product"]');
    if (editBtn) {
      openProductModal(editBtn.getAttribute('data-id'));
      return;
    }
    const stBtn = e.target.closest('[data-action="inv-cycle-storage"]');
    if (!stBtn) return;
    const id = stBtn.getAttribute('data-id');
    const storage = stBtn.getAttribute('data-storage');
    const prod = getShared().getProducts().find(p => p.id === id);
    if (!prod) return;
    const meta = getShared().getProductMeta(prod);
    const curSt = (meta.stockType === 'out-of-stock') ? 'out-of-stock' : ((prod.storageStock && prod.storageStock[storage]) || meta.stockType);
    const cycle = { 'in-stock': 'low-stock', 'low-stock': 'out-of-stock', 'out-of-stock': 'in-stock' };
    const nextSt = cycle[curSt] || 'in-stock';

    const storageStock = {};
    (prod.storages || []).forEach(s => {
      storageStock[s] = s === storage ? nextSt : ((meta.stockType === 'out-of-stock') ? 'out-of-stock' : ((prod.storageStock && prod.storageStock[s]) || meta.stockType));
    });
    const vals = Object.values(storageStock);
    const nextGlobal = vals.every(v => v === 'out-of-stock') ? 'out-of-stock' : (vals.some(v => v === 'in-stock') ? 'in-stock' : 'low-stock');

    const state = readAdminProductState();
    const customIdx = state.custom.findIndex(c => c.id === id);
    if (customIdx >= 0) {
      state.custom[customIdx] = { ...state.custom[customIdx], stockType: nextGlobal, storageStock };
    } else {
      state.overrides[id] = { ...(state.overrides[id] || {}), stockType: nextGlobal, storageStock };
    }
    writeAdminProductState(state);
    renderAllAdminTabs();
    showAdminToast(`${prod.name} (${storage}) marked "${nextSt}".`);
  });

  // Reviews & Ratings CRUD
  document.getElementById('review-create-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = (document.getElementById('rev-author-input')?.value || '').trim();
    const city = (document.getElementById('rev-city-input')?.value || '').trim();
    const rating = Number(document.getElementById('rev-rating-input')?.value || 5);
    const product = (document.getElementById('rev-product-input')?.value || '').trim();
    const quote = (document.getElementById('rev-quote-input')?.value || '').trim();
    if (!author || !quote) return;
    const list = readReviews();
    list.unshift({ id: 'rev_' + Date.now(), author, city: city || 'India', rating, product, quote, visible: true });
    writeReviews(list);
    e.target.reset();
    renderAllAdminTabs();
    showAdminToast(`Published review by ${author}.`);
  });

  document.getElementById('admin-reviews-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    let list = readReviews();
    if (action === 'toggle-review') {
      list = list.map(r => r.id === id ? { ...r, visible: r.visible === false } : r);
      writeReviews(list);
      renderAllAdminTabs();
      showAdminToast('Updated review visibility.');
    } else if (action === 'delete-review') {
      list = list.filter(r => r.id !== id);
      writeReviews(list);
      renderAllAdminTabs();
      showAdminToast('Deleted review.');
    }
  });

  // Sales Reports CSV Export
  document.getElementById('btn-export-sales-csv')?.addEventListener('click', () => {
    const shared = getShared();
    const orders = shared.getOrders();
    const header = ['OrderId', 'Date', 'Time', 'Customer', 'Email', 'PayMethod', 'PaymentStatus', 'Subtotal', 'Discount', 'GST', 'Total', 'Status'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = orders.map(o => [
      o.orderId, o.date, o.orderTime || '', o.name, o.customerEmail || '', o.payMethod,
      o.paymentStatus || (String(o.payMethod).toUpperCase().includes('COD') ? 'Pending' : 'Paid'),
      o.subtotal, o.discount, o.gst, o.total, o.status
    ].map(esc).join(','));
    const csv = [header.join(','), ...rows].join('\n');
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'NexusStore_Sales_Report.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) { }
    showAdminToast('Exported NexusStore_Sales_Report.csv');
  });

  // Website Settings Save
  document.getElementById('website-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const settings = {
      storeName: (document.getElementById('set-store-name')?.value || 'NexusStore').trim(),
      supportEmail: (document.getElementById('set-support-email')?.value || '').trim(),
      supportPhone: (document.getElementById('set-support-phone')?.value || '').trim(),
      freeShippingThreshold: Math.max(0, Number(document.getElementById('set-free-shipping')?.value) || 0),
      announcementText: (document.getElementById('set-announcement')?.value || '').trim(),
      merchantUpiId: (document.getElementById('set-upi-id')?.value || '').trim(),
      merchantUpiName: (document.getElementById('set-upi-name')?.value || 'NexusStore').trim() || 'NexusStore',
      deliveryWindow: (document.getElementById('set-delivery-window')?.value || '').trim(),
      storeStatus: document.getElementById('set-store-status')?.value || 'live'
    };
    writeWebsiteSettings(settings);
    renderAllAdminTabs();
    showAdminToast('Website settings saved and synced to MongoDB.');
  });

  // Storefront API Connection Modal (Cross-Origin / Standalone Static Mode)
  function openApiConfigModal() {
    const input = document.getElementById('api-base-url-input');
    if (input) input.value = getAdminApiBase();
    document.getElementById('api-config-modal')?.classList.remove('hidden');
  }
  function closeApiConfigModal() {
    document.getElementById('api-config-modal')?.classList.add('hidden');
  }
  document.getElementById('btn-admin-api-config')?.addEventListener('click', openApiConfigModal);
  document.getElementById('btn-close-api-modal')?.addEventListener('click', closeApiConfigModal);
  document.getElementById('btn-clear-api-url')?.addEventListener('click', async () => {
    setAdminApiBase('');
    closeApiConfigModal();
    await syncAdminFromCloud(true);
    showAdminToast('Switched to same-origin /api endpoints.');
  });
  document.getElementById('api-config-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = document.getElementById('api-base-url-input')?.value || '';
    const saved = setAdminApiBase(val);
    closeApiConfigModal();
    const ok = await syncAdminFromCloud(true);
    showAdminToast(
      ok ? `Connected to ${saved || '/api'}` : 'Saved API endpoint (verify URL & CORS /health).',
      Boolean(ok)
    );
  });

  syncStorefrontLinks();
  bootAdminWorkspace();

  // Real-time multi-tab sync: automatically show new orders placed in NexusStore tabs
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('storage', (e) => {
      if (!isAdminAuthenticated()) return;
      if (!e || !e.key || ['nexus_orders', ADMIN_PRODUCTS_KEY, ADMIN_COUPONS_KEY].includes(e.key)) {
        getShared().reloadAdminProducts();
        renderAllAdminTabs();
      }
    });
    window.addEventListener('focus', () => {
      if (!isAdminAuthenticated()) return;
      getShared().reloadAdminProducts();
      renderAllAdminTabs();
    });
  }
});
