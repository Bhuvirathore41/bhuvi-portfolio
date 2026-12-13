/**
 * NexusStore Admin Dashboard Controller (admin.js)
 * Manages Authentication, Store Analytics, Order Status Tracking,
 * Product Catalog CRUD, and Promo Coupons synced via localStorage.
 */

const ADMIN_EMAIL = 'rathorebhuvi52@gmail.com';
const ADMIN_ROLES = { CUSTOMER: 'customer', ADMIN: 'admin', SUPER_ADMIN: 'super_admin' };
const ADMIN_SESSION_KEY = 'nexus_admin_session';
const ADMIN_PRODUCTS_KEY = 'nexus_admin_products';
const ADMIN_COUPONS_KEY = 'nexus_coupons';
const ADMIN_PIN_STORAGE_KEY = 'nexus_admin_pin';
const ADMIN_API_BASE_KEY = 'nexus_admin_api_base';
const VALID_ADMIN_PINS = ['admin123', '2026', 'bhuvi2026'];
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
  const [ordersRes, configRes] = await Promise.all([
    adminCloudFetch('/api/orders?admin=true', { method: 'GET' }),
    adminCloudFetch('/api/store-config', { method: 'GET' })
  ]);

  if (ordersRes && ordersRes.ok && ordersRes.data && ordersRes.data.ok && Array.isArray(ordersRes.data.orders)) {
    shared.saveOrders(ordersRes.data.orders);
  }
  if (configRes && configRes.ok && configRes.data && configRes.data.ok) {
    if (configRes.data.catalog) {
      localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(configRes.data.catalog));
      shared.reloadAdminProducts();
    }
    if (Array.isArray(configRes.data.coupons)) {
      localStorage.setItem(ADMIN_COUPONS_KEY, JSON.stringify(configRes.data.coupons));
    }
  }
  renderAllAdminTabs();
  if (showNotice) showAdminToast('Synced latest cross-device orders & catalog from MongoDB.');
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

function syncSidebarBadges() {
  const shared = getShared();
  const ordersCountEl = document.getElementById('nav-orders-count');
  const productsCountEl = document.getElementById('nav-products-count');
  const couponsCountEl = document.getElementById('nav-coupons-count');

  if (ordersCountEl) ordersCountEl.textContent = shared.getOrders().length;
  if (productsCountEl) productsCountEl.textContent = shared.getProducts().length;
  if (couponsCountEl) couponsCountEl.textContent = readCoupons().filter(c => c.active !== false).length;
}

function renderAnalyticsTab() {
  const shared = getShared();
  const orders = shared.getOrders();
  const products = shared.getProducts();

  const totalRevenue = orders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
  const totalGst = orders.reduce((acc, o) => acc + (Number(o.gst) || 0), 0);
  const deliveredCount = orders.filter(o => o.trackingStep === 5 || String(o.status).toLowerCase().includes('delivered')).length;
  const lowOrOutCount = products.filter(p => shared.getProductMeta(p).stockType !== 'in-stock').length;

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
          <div class="kpi-sub">${deliveredCount} Delivered • ${orders.length - deliveredCount} Active</div>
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
    `;
  }

  // Category Breakdown Bars
  const catBars = document.getElementById('analytics-category-bars');
  if (catBars) {
    const catTotals = {};
    const catLabels = { phones: 'Smartphones', laptops: 'Laptops', audio: 'Audio & Sound', gaming: 'Gaming', accessories: 'Accessories' };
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

  // Recent Orders Table
  const recentWrap = document.getElementById('analytics-recent-orders');
  if (recentWrap) {
    if (orders.length === 0) {
      recentWrap.innerHTML = '<p style="color:#64748b;font-size:0.88rem;">No orders found yet.</p>';
    } else {
      recentWrap.innerHTML = `
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date &amp; Time</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${orders.slice(0, 6).map(ord => `
              <tr>
                <td><strong>#${ord.orderId}</strong></td>
                <td>${ord.name}</td>
                <td>${shared.formatOrderTimestamp ? shared.formatOrderTimestamp(ord) : ord.date}</td>
                <td>${ord.payMethod}</td>
                <td><span class="status-badge ${ord.trackingStep === 5 ? 'delivered' : 'active'}">${ord.status}</span></td>
                <td><strong>${shared.formatINR(ord.total)}</strong></td>
              </tr>
            `).join('')}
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
    if (stepFilter !== 'all' && String(ord.trackingStep) !== stepFilter) return false;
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
  container.innerHTML = orders.map(ord => `
    <article class="order-admin-card" data-order-id="${ord.orderId}">
      <div class="order-admin-head">
        <div>
          <strong style="font-size:1.05rem;">#${ord.orderId}</strong>
          <span class="status-badge ${ord.trackingStep === 5 ? 'delivered' : 'active'}" style="margin-left:0.5rem;">${ord.status}</span>
          <div class="order-admin-meta">
            <span><i class="fa-regular fa-user"></i> ${ord.name}${ord.customerEmail ? ` (${ord.customerEmail})` : ''}</span>
            <span><i class="fa-regular fa-clock"></i> Ordered: <strong>${shared.formatOrderTimestamp ? shared.formatOrderTimestamp(ord) : ord.date}</strong></span>
            <span><i class="fa-solid fa-credit-card"></i> ${ord.payMethod}</span>
            <span><strong>Total: ${shared.formatINR(ord.total)}</strong></span>
          </div>
        </div>

        <div class="order-admin-controls">
          <select class="admin-select" data-action="order-status" data-order-id="${ord.orderId}" aria-label="Tracking status for ${ord.orderId}">
            ${steps.map((st, idx) => `<option value="${idx}" ${ord.trackingStep === idx ? 'selected' : ''}>Step ${idx + 1}: ${st.label}</option>`).join('')}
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
  `).join('');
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

function renderAllAdminTabs() {
  syncSidebarBadges();
  renderAnalyticsTab();
  renderOrdersTab();
  renderProductsTab();
  renderCouponsTab();
}

function switchAdminTab(tabName) {
  activeAdminTab = tabName;
  const titles = {
    analytics: 'Store Analytics',
    orders: 'Orders & Tracking Management',
    products: 'Products Inventory (CRUD)',
    coupons: 'Promo Coupons Manager'
  };
  const titleEl = document.getElementById('admin-page-title');
  if (titleEl) titleEl.textContent = titles[tabName] || 'Admin Dashboard';

  document.querySelectorAll('.sidebar-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-admin-tab') === tabName);
  });
  document.querySelectorAll('.admin-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `panel-${tabName}`);
  });

  closeAdminMobileSidebar();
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
      roleBadge.innerHTML = '<i class="fa-solid fa-crown"></i> Super Admin';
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
    setAdminCloudBadge(false, 'Local Mode');
    if (adminCloudTimer && typeof clearInterval === 'function') {
      clearInterval(adminCloudTimer);
      adminCloudTimer = null;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Login Handlers
  document.getElementById('admin-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-login-email').value.trim().toLowerCase();
    const pin = document.getElementById('admin-login-pin').value.trim();
    const errEl = document.getElementById('admin-login-error');

    if (!isAuthorizedAdminEmail(email)) {
      clearAdminSession();
      if (errEl) {
        errEl.textContent = `Access Denied: Admin Dashboard is restricted to ${ADMIN_EMAIL} only.`;
        errEl.classList.remove('hidden');
      }
      return;
    }

    if (VALID_ADMIN_PINS.includes(pin)) {
      errEl?.classList.add('hidden');
      setAdminAuthenticated(email, pin);
      bootAdminWorkspace();
      showAdminToast('Signed in to NexusStore Admin Dashboard.');
    } else if (errEl) {
      errEl.textContent = 'Incorrect Admin PIN or password.';
      errEl.classList.remove('hidden');
    }
  });

  document.getElementById('btn-admin-logout')?.addEventListener('click', () => {
    clearAdminSession();
    bootAdminWorkspace();
    showAdminToast('Signed out from Admin Dashboard.');
  });

  // Navigation Tabs
  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.getAttribute('data-admin-tab')));
  });
  document.querySelectorAll('[data-jump-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchAdminTab(btn.getAttribute('data-jump-tab')));
  });

  // Mobile Sidebar
  document.getElementById('btn-admin-menu')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar')?.classList.add('open');
    document.getElementById('admin-sidebar-overlay')?.classList.remove('hidden');
  });
  document.getElementById('btn-admin-sidebar-close')?.addEventListener('click', closeAdminMobileSidebar);
  document.getElementById('admin-sidebar-overlay')?.addEventListener('click', closeAdminMobileSidebar);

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
    if (!sel) return;
    const orderId = sel.getAttribute('data-order-id');
    const stepIdx = Math.min(5, Math.max(0, Number(sel.value) || 0));
    const shared = getShared();
    const stepLabel = shared.ORDER_TIMELINE_STEPS[stepIdx].label;
    const statusText = stepIdx === 5 ? 'Delivered' : `${stepLabel} (Updated by Admin)`;

    const orders = shared.getOrders().map(o => o.orderId === orderId ? {
      ...o,
      trackingStep: stepIdx,
      status: statusText
    } : o);
    shared.saveOrders(orders);
    adminCloudFetch('/api/orders', {
      method: 'PATCH',
      body: JSON.stringify({ orderId, trackingStep: stepIdx, status: statusText })
    });
    renderAllAdminTabs();
    showAdminToast(`Order #${orderId} updated to "${stepLabel}".`);
  });

  document.getElementById('admin-orders-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const orderId = btn.getAttribute('data-order-id');
    const shared = getShared();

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
      accessories: 'Accessories'
    };
    const catIcons = {
      phones: 'fa-mobile-screen',
      laptops: 'fa-laptop',
      audio: 'fa-headphones',
      gaming: 'fa-gamepad',
      accessories: 'fa-keyboard'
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
    const discountPct = Math.min(80, Math.max(1, Number(document.getElementById('coupon-pct-input').value) || 10));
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
