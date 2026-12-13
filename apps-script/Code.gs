/**
 * EXOTICA — Google Sheet back end (Apps Script web app)
 *
 * Stores orders in the "Orders" tab and product settings in the "Products" tab.
 * The shop page and admin page talk to this script; see SETUP.md for installation.
 *
 * After changing this file: Deploy → Manage deployments → Edit (pencil) →
 * Version: "New version" → Deploy. The web-app URL stays the same.
 */

const ORDERS_TAB = 'Orders';
const PRODUCTS_TAB = 'Products';

// Orders tab columns (1-based positions are derived from this list — add new columns at the END)
const ORDER_COLS = ['Received', 'Order ID', 'Status', 'Paid', 'Name', 'Phone', 'Mode',
                    'Address', 'Pincode', 'Items', 'Instructions', 'Item count', 'Data'];
const PRODUCT_COLS = ['Code', 'English', 'Marathi', 'Category', 'Available', 'Extra names'];
const STATUSES = ['Pending', 'Scheduled', 'Out for delivery', 'Delivered', 'Cancelled'];

const OC = colIndex_(ORDER_COLS);     // e.g. OC['Status'] === 3
const PC = colIndex_(PRODUCT_COLS);

const TOKEN_DAYS = 30;                // admin stays signed in on the phone for this long
const MAX_ORDERS_PER_MINUTE = 30;     // simple protection against someone flooding the sheet
const ORDERS_RETURNED = 300;          // newest orders sent to the admin page

// ───────────────────────── one-time setup ─────────────────────────
/** Run once from the Apps Script editor (select "setup" → Run). Safe to run again. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  const orders = ensureTab_(ss, ORDERS_TAB, ORDER_COLS);
  orders.setColumnWidth(OC['Items'], 320);
  orders.setColumnWidth(OC['Address'], 220);
  orders.hideColumns(OC['Data']);
  ensureTab_(ss, PRODUCTS_TAB, PRODUCT_COLS);
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('TOKEN_SECRET')) {
    props.setProperty('TOKEN_SECRET', Utilities.getUuid() + Utilities.getUuid());
  }
  if (!props.getProperty('ADMIN_PASSWORD')) {
    Logger.log('Setup done. NEXT: Project Settings → Script properties → add ADMIN_PASSWORD.');
  } else {
    Logger.log('Setup done.');
  }
}

function ensureTab_(ss, name, cols) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// ───────────────────────── web entry points ─────────────────────────
function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'catalogue') return json_(catalogue_());
  return json_({ ok: true, service: 'exotica' });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); }
  catch (err) { return json_({ ok: false, error: 'BAD_REQUEST' }); }
  try {
    switch (body.action) {
      // public (customers)
      case 'catalogue': return json_(catalogue_());
      case 'order':     return json_(addOrder_(body.order));
      case 'login':     return json_(login_(body.password));
    }
    // everything below needs the admin token
    requireAdmin_(body.token);
    switch (body.action) {
      case 'orders':       return json_(listOrders_());
      case 'setOrder':     return json_(setOrder_(body));
      case 'products':     return json_(listProducts_());
      case 'setProduct':   return json_(setProduct_(body));
      case 'syncProducts': return json_(syncProducts_(body.products));
      case 'getSabji':     return json_({ ok: true, sabji: getSabji_() });
      case 'setSabji':     return json_(setSabji_(body.sabji));
    }
    return json_({ ok: false, error: 'UNKNOWN_ACTION' });
  } catch (err) {
    return json_({ ok: false, error: err.code || 'SERVER', message: String(err && err.message || err) });
  }
}

// ───────────────────────── customers: product settings ─────────────────────────
/** Availability + extra names per product code, for the shop page. Cached for 60 s. */
function catalogue_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('catalogue');
  if (hit) return JSON.parse(hit);
  const products = {};
  listProducts_().products.forEach(function (p) {
    products[p.code] = { available: p.available, names: p.names };
  });
  const s = getSabji_();
  const sabji = s && s.visible ? { code: s.code, price: s.price, per: s.per, note: s.note } : null;
  const res = { ok: true, products: products, sabji: sabji, at: Date.now() };
  cache.put('catalogue', JSON.stringify(res), 60);
  return res;
}

// ───────────────────────── customers: new order ─────────────────────────
function addOrder_(o) {
  if (!o || typeof o !== 'object') fail_('BAD_ORDER');
  const id = String(o.id || '');
  if (!/^[0-9A-Za-z-]{6,30}$/.test(id)) fail_('BAD_ORDER');

  const c = o.customer || {};
  const name = String(c.name || '').replace(/\s+/g, ' ').trim();
  const phone = String(c.phone || '').replace(/\D/g, '');
  if (name.length < 2 || name.length > 60) fail_('BAD_NAME');
  if (!/^[6-9]\d{9}$/.test(phone)) fail_('BAD_PHONE');

  const mode = o.delivery === 'delivery' ? 'delivery' : 'pickup';
  const address = mode === 'delivery' ? String(c.address || '').trim().slice(0, 300) : '';
  // Pincode is no longer asked for; kept only if an older page still sends a valid one
  let pincode = mode === 'delivery' ? String(c.pincode || '').replace(/\D/g, '') : '';
  if (!/^[1-9]\d{5}$/.test(pincode)) pincode = '';
  if (mode === 'delivery' && address.length < 10) fail_('BAD_ADDRESS');

  const raw = Array.isArray(o.items) ? o.items.slice(0, 150) : [];
  if (!raw.length) fail_('NO_ITEMS');
  const items = raw.map(function (i) {
    return {
      code: String(i.code || '').slice(0, 6),
      en: String(i.en || '').slice(0, 80),
      mr: String(i.mr || '').slice(0, 80),
      size: String(i.size || '').slice(0, 30),
      qty: Math.max(1, Math.min(99, parseInt(i.qty, 10) || 1)),
      deal: String(i.deal || '').slice(0, 40),     // e.g. "₹30 / kg" when ordered as Sabji of the Day
    };
  });
  const note = String(o.note || '').trim().slice(0, 300);
  const itemsText = items.map(function (i, n) {
    return (n + 1) + '. [' + i.code + '] ' + i.en + (i.mr ? ' (' + i.mr + ')' : '') + ' — ' + i.size + ' × ' + i.qty +
      (i.deal ? '  ⭐ Sabji of the Day ' + i.deal : '');
  }).join('\n');

  rateLimit_();
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = tab_(ORDERS_TAB);
    // Same order sent twice (customer retried after a network error) → keep only one
    const last = sh.getLastRow();
    if (last > 1) {
      const n = Math.min(100, last - 1);
      const ids = sh.getRange(last - n + 1, OC['Order ID'], n, 1).getValues().map(function (r) { return String(r[0]); });
      if (ids.indexOf(id) >= 0) return { ok: true, id: id, duplicate: true };
    }
    const data = { v: 2, id: id, ts: String(o.ts || ''), customer: { name: name, phone: phone, address: address, pincode: pincode },
                   delivery: mode, note: note, items: items };
    const row = [];
    row[OC['Received'] - 1] = new Date();
    row[OC['Order ID'] - 1] = text_(id);
    row[OC['Status'] - 1] = 'Pending';
    row[OC['Paid'] - 1] = false;
    row[OC['Name'] - 1] = safe_(name);
    row[OC['Phone'] - 1] = text_(phone);
    row[OC['Mode'] - 1] = mode === 'delivery' ? 'Delivery' : 'Pickup';
    row[OC['Address'] - 1] = safe_(address);
    row[OC['Pincode'] - 1] = pincode ? text_(pincode) : '';
    row[OC['Items'] - 1] = safe_(itemsText);
    row[OC['Instructions'] - 1] = safe_(note);
    row[OC['Item count'] - 1] = items.length;
    row[OC['Data'] - 1] = JSON.stringify(data);
    sh.appendRow(row);
    const r = sh.getLastRow();
    sh.getRange(r, OC['Status']).setDataValidation(statusRule_());
    sh.getRange(r, OC['Paid']).insertCheckboxes();
    return { ok: true, id: id };
  } finally {
    lock.releaseLock();
  }
}

function rateLimit_() {
  const cache = CacheService.getScriptCache();
  const key = 'orders-' + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 120);
  if (n > MAX_ORDERS_PER_MINUTE) fail_('BUSY');
}

// ───────────────────────── admin: sign in ─────────────────────────
function login_(password) {
  const cache = CacheService.getScriptCache();
  const fails = Number(cache.get('login-fails') || 0);
  if (fails >= 10) fail_('TOO_MANY_TRIES');           // 10 wrong tries → locked for 10 minutes
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSWORD');
  if (!real) fail_('NO_PASSWORD_SET');
  if (String(password || '') !== real) {
    cache.put('login-fails', String(fails + 1), 600);
    Utilities.sleep(700);
    fail_('WRONG_PASSWORD');
  }
  cache.remove('login-fails');
  const exp = Date.now() + TOKEN_DAYS * 24 * 3600 * 1000;
  return { ok: true, token: exp + '.' + sign_(String(exp)), expires: exp };
}

/** Token = expiry + signature. Changing ADMIN_PASSWORD signs everyone out. */
function sign_(value) {
  const props = PropertiesService.getScriptProperties();
  const key = (props.getProperty('TOKEN_SECRET') || '') + '|' + (props.getProperty('ADMIN_PASSWORD') || '');
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(value, key));
}

function requireAdmin_(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) fail_('NOT_SIGNED_IN');
  const exp = Number(parts[0]);
  if (!exp || exp < Date.now()) fail_('NOT_SIGNED_IN');
  if (sign_(parts[0]) !== parts[1]) fail_('NOT_SIGNED_IN');
}

// ───────────────────────── admin: orders ─────────────────────────
function listOrders_() {
  const sh = tab_(ORDERS_TAB);
  const last = sh.getLastRow();
  if (last < 2) return { ok: true, orders: [], statuses: STATUSES };
  const n = Math.min(ORDERS_RETURNED, last - 1);
  const first = last - n + 1;
  const values = sh.getRange(first, 1, n, ORDER_COLS.length).getValues();
  const orders = values.map(function (v, i) {
    let data = null;
    try { data = JSON.parse(v[OC['Data'] - 1]); } catch (e) {}
    const received = v[OC['Received'] - 1];
    return {
      row: first + i,
      received: received instanceof Date ? received.toISOString() : String(received),
      id: String(v[OC['Order ID'] - 1]),
      status: String(v[OC['Status'] - 1] || 'Pending'),
      paid: v[OC['Paid'] - 1] === true,
      name: String(v[OC['Name'] - 1]),
      phone: String(v[OC['Phone'] - 1]),
      mode: String(v[OC['Mode'] - 1]),
      address: String(v[OC['Address'] - 1]),
      pincode: String(v[OC['Pincode'] - 1]),
      itemsText: String(v[OC['Items'] - 1]),
      note: String(v[OC['Instructions'] - 1]),
      items: data && Array.isArray(data.items) ? data.items : null,
    };
  }).reverse();                                        // newest first
  return { ok: true, orders: orders, statuses: STATUSES };
}

function setOrder_(b) {
  const sh = tab_(ORDERS_TAB);
  const row = parseInt(b.row, 10);
  if (!row || row < 2 || row > sh.getLastRow()) fail_('ORDER_NOT_FOUND');
  // make sure the row still holds the same order (rows could be moved/deleted in the sheet)
  if (String(sh.getRange(row, OC['Order ID']).getValue()) !== String(b.id)) fail_('ORDER_MOVED');
  if (b.status !== undefined) {
    if (STATUSES.indexOf(b.status) < 0) fail_('BAD_STATUS');
    sh.getRange(row, OC['Status']).setValue(b.status);
  }
  if (b.paid !== undefined) sh.getRange(row, OC['Paid']).setValue(b.paid === true);
  return { ok: true };
}

// ───────────────────────── admin: products ─────────────────────────
function listProducts_() {
  const sh = tab_(PRODUCTS_TAB);
  const last = sh.getLastRow();
  if (last < 2) return { ok: true, products: [] };
  const values = sh.getRange(2, 1, last - 1, PRODUCT_COLS.length).getValues();
  return {
    ok: true,
    products: values.map(function (v, i) {
      return { v: v, row: i + 2 };
    }).filter(function (entry) {
      return String(entry.v[PC['Code'] - 1]) !== '';
    }).map(function (entry) {
      const v = entry.v;
      return {
        row: entry.row,
        code: String(v[PC['Code'] - 1]),
        en: String(v[PC['English'] - 1]),
        mr: String(v[PC['Marathi'] - 1]),
        cat: String(v[PC['Category'] - 1]),
        available: v[PC['Available'] - 1] !== false && String(v[PC['Available'] - 1]).toUpperCase() !== 'FALSE',
        names: splitNames_(v[PC['Extra names'] - 1]),
      };
    }),
  };
}

function setProduct_(b) {
  const code = String(b.code || '');
  const p = listProducts_().products.filter(function (x) { return x.code === code; })[0];
  if (!p) fail_('PRODUCT_NOT_FOUND');
  const sh = tab_(PRODUCTS_TAB);
  if (b.available !== undefined) sh.getRange(p.row, PC['Available']).setValue(b.available === true);
  if (b.names !== undefined) {
    const names = splitNames_(Array.isArray(b.names) ? b.names.join(',') : b.names);
    sh.getRange(p.row, PC['Extra names']).setValue(safe_(names.join(', ')));
  }
  CacheService.getScriptCache().remove('catalogue');
  return { ok: true };
}

/** Adds products from catalog.js that the sheet does not have yet; refreshes names/category. */
function syncProducts_(list) {
  if (!Array.isArray(list)) fail_('BAD_REQUEST');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = tab_(PRODUCTS_TAB);
    const existing = {};
    listProducts_().products.forEach(function (p) { existing[p.code] = p; });
    let added = 0;
    list.slice(0, 1000).forEach(function (p) {
      const code = String(p.code || '').slice(0, 6);
      if (!/^\d+$/.test(code)) return;
      const en = safe_(String(p.en || '').slice(0, 80));
      const mr = safe_(String(p.mr || '').slice(0, 80));
      const cat = safe_(String(p.cat || '').slice(0, 30));
      const have = existing[code];
      if (!have) {
        const row = [];
        row[PC['Code'] - 1] = Number(code);
        row[PC['English'] - 1] = en;
        row[PC['Marathi'] - 1] = mr;
        row[PC['Category'] - 1] = cat;
        row[PC['Available'] - 1] = true;
        row[PC['Extra names'] - 1] = '';
        sh.appendRow(row);
        sh.getRange(sh.getLastRow(), PC['Available']).insertCheckboxes();
        sh.getRange(sh.getLastRow(), PC['Available']).setValue(true);
        added++;
      } else if (have.en !== en || have.mr !== mr || have.cat !== cat) {
        sh.getRange(have.row, PC['English'], 1, 3).setValues([[en, mr, cat]]);
      }
    });
    CacheService.getScriptCache().remove('catalogue');
    return { ok: true, added: added };
  } finally {
    lock.releaseLock();
  }
}

// ───────────────────────── admin: sabji of the day ─────────────────────────
/** Stored in Script Properties as JSON: {code, price, per, note, visible, updated}. */
function getSabji_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('SABJI') || 'null'); }
  catch (e) { return null; }
}
function setSabji_(s) {
  if (!s || typeof s !== 'object') fail_('BAD_REQUEST');
  const code = String(s.code || '');
  if (!/^\d{1,6}$/.test(code)) fail_('BAD_PRODUCT');
  if (!listProducts_().products.some(function (p) { return p.code === code; })) fail_('PRODUCT_NOT_FOUND');
  const price = Math.round(Number(s.price) * 100) / 100;
  if (!(price > 0 && price <= 100000)) fail_('BAD_PRICE');
  const clean = {
    code: code,
    price: price,
    per: String(s.per || '').replace(/\s+/g, ' ').trim().slice(0, 20),
    note: String(s.note || '').replace(/\s+/g, ' ').trim().slice(0, 80),
    visible: s.visible === true,
    updated: new Date().toISOString(),
  };
  PropertiesService.getScriptProperties().setProperty('SABJI', JSON.stringify(clean));
  CacheService.getScriptCache().remove('catalogue');
  return { ok: true, sabji: clean };
}

// ───────────────────────── helpers ─────────────────────────
function tab_(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sh) fail_('NOT_SET_UP');
  return sh;
}
function statusRule_() {
  return SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
}
function splitNames_(v) {
  return String(v || '').split(',').map(function (s) { return s.replace(/\s+/g, ' ').trim().slice(0, 40); })
    .filter(function (s) { return s; }).slice(0, 30);
}
/** Text a spreadsheet must not run as a formula. */
function safe_(s) {
  s = String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
/** Keep digits-only values (phone, pincode, IDs) as text, not numbers. */
function text_(s) { return "'" + String(s); }
function colIndex_(cols) { const m = {}; cols.forEach(function (c, i) { m[c] = i + 1; }); return m; }
function fail_(code) { const e = new Error(code); e.code = code; throw e; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
