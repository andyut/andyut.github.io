(() => {
'use strict';
const USD_RATE = 16250; // kurs contoh
const SHIP = { jne: { label: 'JNE/J&T Express Domestik (1–4 hari)', price: 25000 }, dhl: { label: 'DHL Express Internasional 4–7 Hari', price: 650000 } };
const EMAIL = 'sales@apexracing-demo.example';

const BIKES = [
  { id: 'all', name: 'Semua Motor', sub: 'Tampilkan semua' },
  { id: 'crf110', name: 'Honda CRF110F', sub: 'Pit bike 110cc' },
  { id: 'crf125', name: 'Honda CRF125F / 150L', sub: 'Trail 125–150cc' },
  { id: 'klx', name: 'Kawasaki KLX140 / 150', sub: 'Trail 140–150cc' },
  { id: 'ttr', name: 'Yamaha TT-R110', sub: 'Pit bike 110cc' },
  { id: 'universal', name: 'Universal', sub: 'Semua tipe motor' },
];
const BRANDS = [
  { name: 'Honda', sub: 'Genuine Style' },
  { name: 'Kawasaki', sub: 'Team Green' },
  { name: 'Yamaha', sub: 'Racing Blue' },
  { name: 'Over Racing', sub: 'Japan' },
  { name: 'Keihin', sub: 'Carburetor' },
  { name: 'BBR Spec', sub: 'Race Series' },
];
const CATS = [
  { id: 'all', name: 'Semua' },
  { id: 'deals', name: "Today's Deals · Promo Minggu Ini", cls: 'deals' },
  { id: 'new', name: 'New Arrivals' },
  { id: 'bigbore', name: 'Big Bore Kit' },
  { id: 'exhaust', name: 'Exhaust System' },
  { id: 'susp', name: 'Suspension & Clamp' },
  { id: 'carb', name: 'Carburetor & Intake' },
  { id: 'engine', name: 'Engine & Aksesoris' },
];
const FIN = {
  gold: { name: 'Gold Anodized', c: 'linear-gradient(135deg,#F3D37A,#B8860B)' },
  black: { name: 'Matte Black', c: '#1B1D24' },
  titan: { name: 'Raw Titanium', c: 'linear-gradient(135deg,#6A5AA0,#C9B37A,#4F6FA8)' },
  silver: { name: 'Silver Polish', c: 'linear-gradient(135deg,#F2F3F5,#8A8D96)' },
  carbon: { name: 'Carbon Sleeve', c: 'repeating-linear-gradient(45deg,#15161A 0 3px,#2A2C33 3px 6px)' },
  std: { name: 'Standar', c: '#A3A6B0' },
};
const P = [
  { id: 'p01', img: 'p01-bigbore-klx', name: 'KLX140 / KLX150 Ultimate Big Bore Kit 220cc', sku: 'APX-BBK-220-KLX', brand: 'BBR Spec', cat: 'bigbore', bikes: ['klx'], price: 4850000, old: 5400000, deal: true, stock: 'ok',
    fit: ['Kawasaki KLX140 (2008–2024)', 'Kawasaki KLX140L / KLX140G', 'Kawasaki KLX150 / KLX150L'],
    desc: 'Paket bore-up lengkap dengan silinder aluminium berlapis, piston forged, ring set, gasket, dan wrist pin. Torsi bawah lebih berisi untuk trail maupun track.',
    specs: { 'Kapasitas': '220cc', 'Bore × Stroke': '67mm × 62.4mm', 'Material piston': 'Forged aluminium', 'Isi paket': 'Silinder, piston, ring, gasket, pin' }, fin: ['black', 'silver'] },
  { id: 'p02', img: 'p02-exhaust-titanium-klx', name: 'Full System Performance Exhaust Titanium KLX 140/150', sku: 'APX-EXH-TI-KLX', brand: 'Over Racing', cat: 'exhaust', bikes: ['klx'], price: 6250000, old: 0, isNew: true, stock: 'low',
    fit: ['Kawasaki KLX140 / KLX140L', 'Kawasaki KLX150 / KLX150L / KLX150BF'],
    desc: 'Full system header stainless + muffler titanium dengan sleeve carbon opsional. Bobot lebih ringan dan suara khas racing yang tetap sopan di jalan.',
    specs: { 'Material header': 'Stainless steel', 'Material muffler': 'Titanium grade 2', 'Bobot': '±1,9 kg (lebih ringan 35%)', 'Kelengkapan': 'Pipa, muffler, bracket, paking' }, fin: ['titan', 'carbon', 'black'] },
  { id: 'p03', img: 'p03-exhaust-crf125', name: 'CRF125F D3 Race Exhaust System (2019–Present)', sku: 'APX-EXH-D3-125', brand: 'BBR Spec', cat: 'exhaust', bikes: ['crf125'], price: 3980000, old: 4450000, deal: true, stock: 'ok',
    fit: ['Honda CRF125F (2019–sekarang)', 'Honda CRF125FB Big Wheel (2019–sekarang)'],
    desc: 'Sistem knalpot race D3 dengan header berdiameter besar dan muffler carbon, dirancang untuk respons gas lebih cepat pada CRF125F.',
    specs: { 'Tahun': '2019–sekarang', 'Material': 'Header stainless, muffler carbon', 'Tipe': 'Slip-on full system', 'Suara': 'Race, dengan insert peredam' }, fin: ['carbon', 'black'] },
  { id: 'p04', img: 'p04-bigbore-crf150l', name: 'Honda CRF150L / XR150L Big Bore Kit 208cc', sku: 'APX-BBK-208-150L', brand: 'Honda', cat: 'bigbore', bikes: ['crf125'], price: 3650000, old: 0, stock: 'ok',
    fit: ['Honda CRF150L (2017–sekarang)', 'Honda XR150L', 'Honda CRF125F (dengan adaptor)'],
    desc: 'Big bore kit 208cc plug-and-play untuk CRF150L harian maupun kompetisi trail. Termasuk piston, ring, dan set gasket atas.',
    specs: { 'Kapasitas': '208cc', 'Bore': '65mm', 'Kompresi': 'Standar / high compression', 'Instalasi': 'Plug and play' }, fin: ['black', 'silver'] },
  { id: 'p05', img: 'p05-tripleclamp-gold', name: 'CNC Billet Tripleclamp Gold Edition — TT-R110 / CRF110F', sku: 'APX-TC-GLD-110', brand: 'BBR Spec', cat: 'susp', bikes: ['ttr', 'crf110'], price: 2950000, old: 3300000, deal: true, stock: 'ok',
    fit: ['Yamaha TT-R110 (2008–sekarang)', 'Honda CRF110F (2013–sekarang)'],
    desc: 'Triple clamp CNC billet aluminium 6061 dengan finishing anodized, lebih kaku dan presisi untuk handling racing. Tersedia offset standar.',
    specs: { 'Material': 'Aluminium billet 6061-T6', 'Diameter fork': '33mm', 'Offset': 'Standar OEM', 'Finishing': 'Anodized' }, fin: ['gold', 'black', 'silver'] },
  { id: 'p06', img: 'p06-carb-pwk28', name: 'PWK 28mm Racing Carburetor Kit Complete with Jets', sku: 'APX-CRB-PWK28', brand: 'Keihin', cat: 'carb', bikes: ['crf125', 'klx', 'universal'], price: 1450000, old: 1650000, deal: true, stock: 'ok',
    fit: ['Honda CRF125F / CRF150L', 'Kawasaki KLX140 / KLX150', 'Universal motor 125–230cc'],
    desc: 'Karburator racing PWK 28mm lengkap dengan pilot jet, main jet berbagai ukuran, power jet, dan kabel gas. Cocok untuk mesin standar maupun bore-up.',
    specs: { 'Diameter venturi': '28mm', 'Tipe': 'Flat slide PWK', 'Isi paket': 'Karburator, 6 main jet, 3 pilot jet, kabel', 'Koneksi': 'Clamp / flange' }, fin: ['black', 'gold'] },
  { id: 'p07', img: 'p07-skidplate', name: 'Heavy-Duty Aluminum Skid Plate — TT-R110', sku: 'APX-SKD-TTR110', brand: 'Yamaha', cat: 'engine', bikes: ['ttr'], price: 1150000, old: 0, stock: 'ok',
    fit: ['Yamaha TT-R110E (2008–sekarang)'],
    desc: 'Pelindung kolong mesin aluminium tebal 4mm dengan ventilasi dan lubang pembuangan lumpur. Melindungi crankcase dari batu saat riding trail.',
    specs: { 'Material': 'Aluminium 5052, 4mm', 'Bobot': '±0,8 kg', 'Pemasangan': 'Bolt-on, tanpa bor', 'Finishing': 'Powder coat' }, fin: ['black', 'gold', 'silver'] },
  { id: 'p08', img: 'p08-fork-springs', name: 'Race Fork Springs Set — CRF250F / KLX150', sku: 'APX-FRK-SPR-01', brand: 'Kawasaki', cat: 'susp', bikes: ['klx', 'crf125'], price: 890000, old: 990000, deal: true, stock: 'ok',
    fit: ['Kawasaki KLX150 / KLX140', 'Honda CRF150L', 'Honda CRF250F'],
    desc: 'Per shock depan racing dengan rate lebih progresif, mengurangi diving saat pengereman dan memberi rasa suspensi lebih stabil di tikungan.',
    specs: { 'Spring rate': '0.42 kg/mm', 'Material': 'Baja pegas chrome silicon', 'Isi': 'Sepasang (kiri & kanan)', 'Finishing': 'Gold zinc' }, fin: ['gold', 'black'] },
  { id: 'p09', img: 'p09-manifold', name: 'Performance Intake Carburetor Manifold KLX140/150', sku: 'APX-INT-MNF-KLX', brand: 'Kawasaki', cat: 'carb', bikes: ['klx'], price: 540000, old: 0, stock: 'ok',
    fit: ['Kawasaki KLX140 / KLX140L / KLX140G', 'Kawasaki KLX150 / KLX150L'],
    desc: 'Intake manifold dengan jalur aliran lebih lurus untuk suplai campuran bahan bakar lebih optimal, mendukung pemasangan karburator PWK.',
    specs: { 'Material': 'Karet kompon tahan panas', 'Diameter dalam': '28–32mm', 'Kelengkapan': 'Manifold + klem' }, fin: ['black'] },
  { id: 'p10', img: 'p10-battery', name: 'Firepower Featherweight Lithium Race Battery (Universal)', sku: 'APX-BAT-LI-12V', brand: 'Over Racing', cat: 'engine', bikes: ['universal'], price: 1250000, old: 0, isNew: true, stock: 'ok',
    fit: ['Universal pit bike & trail 110–250cc', 'Honda CRF110F / CRF125F', 'Kawasaki KLX140 / Yamaha TT-R110'],
    desc: 'Aki lithium LiFePO4 ringan dengan indikator level daya dan perlindungan over-charge. Bobot hanya sepertiga aki basah konvensional.',
    specs: { 'Tegangan': '12V', 'Kapasitas': '3.5Ah LiFePO4', 'Bobot': '±0,6 kg', 'Fitur': 'Indikator LED, BMS' }, fin: ['black'] },
  { id: 'p11', img: 'p11-chain-sprocket', name: 'Gold Racing Chain & Sprocket Kit 420 — CRF110F / TT-R110', sku: 'APX-CHN-GLD-420', brand: 'Honda', cat: 'engine', bikes: ['crf110', 'ttr'], price: 980000, old: 0, isNew: true, stock: 'ok',
    fit: ['Honda CRF110F (2013–sekarang)', 'Yamaha TT-R110E (2008–sekarang)'],
    desc: 'Paket rantai 420 gold heavy-duty, sprocket depan dan belakang aluminium CNC. Transmisi tenaga lebih efisien dengan tampilan mewah.',
    specs: { 'Ukuran rantai': '420, 108 link', 'Sprocket depan': '14T', 'Sprocket belakang': '37T aluminium', 'Finishing': 'Gold' }, fin: ['gold', 'black'] },
  { id: 'p12', img: 'p12-air-filter', name: 'High-Flow Performance Air Filter CRF110F / CRF125F', sku: 'APX-AIR-HF-CRF', brand: 'Honda', cat: 'carb', bikes: ['crf110', 'crf125'], price: 385000, old: 450000, deal: true, stock: 'low',
    fit: ['Honda CRF110F (2013–sekarang)', 'Honda CRF125F / CRF125FB'],
    desc: 'Filter udara high-flow berlapis foam ganda yang bisa dicuci, meningkatkan aliran udara masuk tanpa mengorbankan penyaringan debu.',
    specs: { 'Material': 'Foam ganda', 'Perawatan': 'Cuci ulang', 'Aliran udara': '+25% vs standar' }, fin: ['gold', 'black'] },
];

const state = { bike: 'all', brand: 'all', cat: 'all', q: '', sort: 'featured', cur: 'IDR' };
let cart = [];
let qv = { id: null, variant: null, qty: 1 };
let ship = 'jne';
let lastFocus = null;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = id => P.find(p => p.id === id);
const bikeName = id => (BIKES.find(b => b.id === id) || {}).name || id;

function money(idr) {
  if (state.cur === 'USD') return 'US$' + (idr / USD_RATE).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return 'Rp' + Math.round(idr).toLocaleString('id-ID');
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

const BIKE_ICON = '<svg viewBox="0 0 40 26" aria-hidden="true"><circle cx="8" cy="18" r="6"/><circle cx="32" cy="18" r="6"/><path d="M8 18l7-9h9l8 9M15 9l-3-4h5M24 9l4-4h5l-2 4M14 18h10l4-9"/></svg>';

function renderBikes() {
  $('#bikeStrip').innerHTML = BIKES.map(b => {
    const n = b.id === 'all' ? P.length : P.filter(p => p.bikes.includes(b.id)).length;
    return `<button type="button" class="bike${state.bike === b.id ? ' on' : ''}" data-bike="${b.id}" aria-pressed="${state.bike === b.id}">${BIKE_ICON}<b>${esc(b.name)}</b><small>${n} part</small></button>`;
  }).join('');
}
function renderBrands() {
  $('#brandStrip').innerHTML = BRANDS.map(b => {
    const n = P.filter(p => p.brand === b.name).length;
    return `<button type="button" class="brand-card${state.brand === b.name ? ' on' : ''}" data-brand="${esc(b.name)}" aria-pressed="${state.brand === b.name}"><b>${esc(b.name)}</b><small>${n} produk · ${esc(b.sub)}</small></button>`;
  }).join('');
}
function renderCats() {
  $('#catPills').innerHTML = CATS.map(c => `<button type="button" class="pill${c.cls ? ' ' + c.cls : ''}${state.cat === c.id ? ' on' : ''}" data-cat="${c.id}" aria-pressed="${state.cat === c.id}">${esc(c.name)}</button>`).join('');
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = P.filter(p => {
    if (state.bike !== 'all' && !p.bikes.includes(state.bike)) return false;
    if (state.brand !== 'all' && p.brand !== state.brand) return false;
    if (state.cat === 'deals' && !p.deal) return false;
    if (state.cat === 'new' && !p.isNew) return false;
    if (!['all', 'deals', 'new'].includes(state.cat) && p.cat !== state.cat) return false;
    if (q) {
      const hay = [p.name, p.sku, p.brand, ...p.fit, ...p.bikes.map(bikeName)].join(' ').toLowerCase();
      if (!q.split(/\s+/).every(t => hay.includes(t))) return false;
    }
    return true;
  });
  if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function cardHTML(p) {
  const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const fits = p.bikes.map(b => `<span class="fit${state.bike === b ? ' hl' : ''}">${esc(bikeName(b))}</span>`).join('');
  return `<article class="card" data-id="${p.id}">` +
    `<div class="card-media" data-qv="${p.id}" tabindex="0" role="button" aria-label="Quick View ${esc(p.name)}">` +
      `<img src="img/${p.img}.svg" width="800" height="640" loading="lazy" alt="${esc(p.name)}">` +
      `<div class="badges">${p.deal ? '<span class="badge deal">Today\'s Deal</span>' : ''}${p.isNew ? '<span class="badge new">New Arrival</span>' : ''}</div>` +
      `${off ? '<span class="badge off">-' + off + '%</span>' : ''}` +
      '<span class="qv-hover">Quick View</span>' +
    '</div>' +
    '<div class="card-body">' +
      `<div class="card-meta"><span class="card-brand">${esc(p.brand)}</span><span class="card-sku">${esc(p.sku)}</span></div>` +
      `<h3>${esc(p.name)}</h3>` +
      `<div class="fits">${fits}</div>` +
      `<div class="price-row"><span class="price">${money(p.price)}</span>${p.old ? '<s class="old">' + money(p.old) + '</s>' : ''}<span class="stock ${p.stock}">${p.stock === 'low' ? 'Stok terbatas' : 'Stok tersedia'}</span></div>` +
      `<div class="card-actions"><button type="button" class="b-qv" data-qv="${p.id}">Quick View</button><button type="button" class="b-add" data-add="${p.id}">+ Keranjang</button></div>` +
    '</div>' +
  '</article>';
}

function renderGrid() {
  const list = filtered();
  $('#grid').innerHTML = list.map(cardHTML).join('');
  $('#empty').hidden = list.length > 0;
  const parts = [];
  if (state.bike !== 'all') parts.push('motor <b>' + esc(bikeName(state.bike)) + '</b>');
  if (state.brand !== 'all') parts.push('brand <b>' + esc(state.brand) + '</b>');
  if (state.cat !== 'all') parts.push('<b>' + esc(CATS.find(c => c.id === state.cat).name) + '</b>');
  if (state.q.trim()) parts.push('pencarian “<b>' + esc(state.q.trim()) + '</b>”');
  $('#resultInfo').innerHTML = 'Menampilkan <b>' + list.length + '</b> dari ' + P.length + ' produk' + (parts.length ? ' untuk ' + parts.join(' · ') : '');
  $('#resetFilters').hidden = parts.length === 0;
  renderBikes(); renderBrands(); renderCats();
}

function resetAll() { state.bike = 'all'; state.brand = 'all'; state.cat = 'all'; state.q = ''; $('#searchInput').value = ''; renderGrid(); }

function openQV(id) {
  const p = byId(id); if (!p) return;
  qv = { id, variant: p.fin[0], qty: 1 };
  lastFocus = document.activeElement;
  fillQV();
  $('#qv').hidden = false; $('#qvOverlay').hidden = false; document.body.classList.add('lock');
  $('[data-close="qv"]').focus();
}
function fillQV() {
  const p = byId(qv.id);
  $('#qvImg').src = 'img/' + p.img + '.svg'; $('#qvImg').alt = p.name;
  const b = $('#qvBadge'); b.hidden = !(p.deal || p.isNew); b.textContent = p.deal ? "Today's Deal" : 'New Arrival'; b.className = 'badge ' + (p.deal ? 'deal' : 'new');
  $('#qvBrand').textContent = p.brand + ' · ' + (CATS.find(c => c.id === p.cat) || {}).name;
  $('#qvName').textContent = p.name;
  $('#qvSku').textContent = p.sku;
  const st = $('#qvStock'); st.textContent = p.stock === 'low' ? 'Stok terbatas' : 'Stok tersedia'; st.className = 'stock ' + p.stock;
  $('#qvPrice').textContent = money(p.price);
  $('#qvOld').textContent = p.old ? money(p.old) : ''; $('#qvOld').hidden = !p.old;
  const sv = $('#qvSave'); sv.hidden = !p.old; if (p.old) sv.textContent = 'Hemat ' + money(p.old - p.price);
  $('#qvDesc').textContent = p.desc;
  $('#qvFit').innerHTML = p.fit.map(f => '<li>' + esc(f) + '</li>').join('');
  $('#qvSpecs').innerHTML = Object.entries(p.specs).map(([k, v]) => '<dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd>').join('');
  $('#qvVariants').innerHTML = p.fin.map(f => `<button type="button" class="variant${qv.variant === f ? ' on' : ''}" role="radio" aria-checked="${qv.variant === f}" data-var="${f}"><i style="background:${FIN[f].c}"></i>${esc(FIN[f].name)}</button>`).join('');
  $('#qvQty').textContent = qv.qty;
}
function closeQV() { $('#qv').hidden = true; $('#qvOverlay').hidden = true; if ($('#drawer').hidden) document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus(); }

function saveCart() { try { localStorage.setItem('apex_cart_demo', JSON.stringify(cart)); } catch (e) {} }
function loadCart() { try { const c = JSON.parse(localStorage.getItem('apex_cart_demo') || '[]'); if (Array.isArray(c)) cart = c.filter(i => byId(i.id) && FIN[i.variant] && i.qty > 0); } catch (e) { cart = []; } }
const cartQty = () => cart.reduce((s, i) => s + i.qty, 0);
const subtotal = () => cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);

function addToCart(id, variant, qty = 1) {
  const p = byId(id); if (!p) return;
  variant = variant || p.fin[0];
  const ex = cart.find(i => i.id === id && i.variant === variant);
  if (ex) ex.qty += qty; else cart.push({ id, variant, qty });
  saveCart(); updateCount(true); renderCart();
  toast(p.name + ' (' + FIN[variant].name + ') ditambahkan ke keranjang');
}
function updateCount(bump) {
  const n = cartQty();
  const el = $('#cartCount'); el.textContent = n;
  $('#drawerCount').textContent = n ? '(' + n + ')' : '';
  if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}
function renderCart() {
  const list = $('#cartList');
  list.innerHTML = cart.map((i, idx) => {
    const p = byId(i.id);
    return '<li class="ci" data-idx="' + idx + '"><img src="img/' + p.img + '.svg" width="800" height="640" alt=""><div><div class="ci-name">' + esc(p.name) + '</div><div class="ci-var">' + esc(p.sku) + ' · ' + esc(FIN[i.variant].name) + '</div><div class="ci-price">' + money(p.price * i.qty) + '</div><div class="qty"><button type="button" data-dec="' + idx + '" aria-label="Kurangi ' + esc(p.name) + '">−</button><output>' + i.qty + '</output><button type="button" data-inc="' + idx + '" aria-label="Tambah ' + esc(p.name) + '">+</button></div></div><button type="button" class="ci-rm" data-rm="' + idx + '" aria-label="Hapus ' + esc(p.name) + '">Hapus ✕</button></li>';
  }).join('');
  const empty = cart.length === 0;
  $('#cartEmpty').hidden = !empty;
  $('#cartFoot').hidden = empty;
  const sub = subtotal(); const sh = empty ? 0 : SHIP[ship].price;
  $('#sumSub').textContent = money(sub);
  $('#sumShip').textContent = money(sh);
  $('#sumTotal').textContent = money(sub + sh);
  $$('[data-ship-price]').forEach(e => { e.textContent = money(SHIP[e.dataset.shipPrice].price); });
  updateCount(false);
}
function openCart() {
  lastFocus = document.activeElement;
  showCartView(); renderCart();
  $('#drawer').hidden = false; $('#cartOverlay').hidden = false; document.body.classList.add('lock');
  $('[data-close="cart"]').focus();
}
function closeCart() { $('#drawer').hidden = true; $('#cartOverlay').hidden = true; document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus(); }
function showCartView() { $('#cartView').hidden = false; $('#confirmView').hidden = true; $('#drawerTitle').firstChild.textContent = 'Keranjang '; }

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2400); }

function submitOrder(e) {
  e.preventDefault();
  const f = e.target;
  const data = {};
  let bad = [];
  ['nama', 'email', 'kota', 'motor'].forEach(k => {
    const el = f.elements[k];
    const v = el.value.trim();
    let ok = v.length > 0;
    if (k === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    el.classList.toggle('invalid', !ok);
    if (!ok) bad.push(k);
    data[k] = v;
  });
  data.catatan = f.elements.catatan.value.trim();
  const err = $('#formErr');
  if (bad.length) { err.hidden = false; err.textContent = 'Mohon lengkapi ' + bad.map(k => ({ nama: 'Nama', email: 'Email (format valid)', kota: 'Kota/Negara', motor: 'Tipe Motor' }[k])).join(', ') + '.'; f.elements[bad[0]].focus(); return; }
  if (!cart.length) return;
  err.hidden = true;
  const no = 'APX-2026-' + String(Math.floor(1000 + Math.random() * 9000));
  const sub = subtotal(), sh = SHIP[ship].price;
  const d = new Date();
  const tgl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const lines = [];
  lines.push('APEX RACING PARTS — RINGKASAN PESANAN');
  lines.push('No. Pesanan : ' + no);
  lines.push('Tanggal     : ' + tgl);
  lines.push('');
  lines.push('PEMESAN');
  lines.push('Nama        : ' + data.nama);
  lines.push('Email       : ' + data.email);
  lines.push('Kota/Negara : ' + data.kota);
  lines.push('Tipe Motor  : ' + data.motor + ' (untuk verifikasi fitment)');
  if (data.catatan) lines.push('Catatan     : ' + data.catatan);
  lines.push('');
  lines.push('ITEM PESANAN');
  cart.forEach((i, n) => { const p = byId(i.id); lines.push((n + 1) + '. ' + p.name); lines.push('   SKU ' + p.sku + ' · ' + FIN[i.variant].name + ' · ' + i.qty + ' × ' + money(p.price) + ' = ' + money(p.price * i.qty)); });
  lines.push('');
  lines.push('Subtotal    : ' + money(sub));
  lines.push('Pengiriman  : ' + SHIP[ship].label);
  lines.push('Ongkos kirim: ' + money(sh));
  lines.push('TOTAL       : ' + money(sub + sh));
  if (state.cur === 'USD') lines.push('(Harga USD memakai kurs contoh)');
  lines.push('');
  lines.push('Kirim ke: ' + EMAIL);
  const text = lines.join('\n');
  $('#confNo').textContent = no;
  $('#confText').textContent = text;
  $('#mailtoBtn').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Pesanan ' + no + ' — ' + data.nama) + '&body=' + encodeURIComponent(text);
  $('#cartView').hidden = true; $('#confirmView').hidden = false;
  $('#drawerTitle').firstChild.textContent = 'Konfirmasi ';
  $('#drawerCount').textContent = '';
  $('#drawerBody').scrollTop = 0;
  cart = []; saveCart(); updateCount(false); f.reset();
}

async function copySummary() {
  const text = $('#confText').textContent;
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch (e2) {}
    ta.remove();
  }
  toast(ok ? 'Ringkasan pesanan tersalin ✓' : 'Tidak bisa menyalin otomatis, silakan salin manual.');
}

function setCur(c) {
  state.cur = c;
  $$('.cur-btn').forEach(b => { const on = b.dataset.cur === c; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  renderGrid(); renderCart();
  if (!$('#qv').hidden) fillQV();
}

function scrollToCatalog() { $('#katalog').scrollIntoView({ behavior: 'smooth', block: 'start' }); }

document.addEventListener('click', e => {
  const t = e.target.closest('button, a, [data-qv]');
  if (!t) return;
  if (t.dataset.bike) { state.bike = state.bike === t.dataset.bike ? 'all' : t.dataset.bike; renderGrid(); if (t.closest('#bikeStrip')) scrollToCatalog(); return; }
  if (t.dataset.brand) { state.brand = state.brand === t.dataset.brand ? 'all' : t.dataset.brand; renderGrid(); scrollToCatalog(); return; }
  if (t.dataset.cat) { state.cat = t.dataset.cat; renderGrid(); return; }
  if (t.dataset.cur) { setCur(t.dataset.cur); return; }
  if (t.dataset.qv) { openQV(t.dataset.qv); return; }
  if (t.dataset.add) { addToCart(t.dataset.add); return; }
  if (t.dataset.var) { qv.variant = t.dataset.var; fillQV(); return; }
  if (t.dataset.inc !== undefined) { cart[+t.dataset.inc].qty++; saveCart(); renderCart(); return; }
  if (t.dataset.dec !== undefined) { const i = cart[+t.dataset.dec]; i.qty--; if (i.qty <= 0) cart.splice(+t.dataset.dec, 1); saveCart(); renderCart(); return; }
  if (t.dataset.rm !== undefined) { cart.splice(+t.dataset.rm, 1); saveCart(); renderCart(); return; }
  if (t.dataset.close === 'qv') { closeQV(); return; }
  if (t.dataset.close === 'cart') { closeCart(); return; }
  if (t.dataset.jump === 'deals') { state.cat = 'deals'; renderGrid(); }
  if (t.closest('.mnav')) { $('#mnav').hidden = true; $('#burger').setAttribute('aria-expanded', 'false'); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('#qv').hidden) closeQV(); else if (!$('#drawer').hidden) closeCart(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card-media[data-qv]')) { e.preventDefault(); openQV(e.target.dataset.qv); }
});
$('#qvOverlay').addEventListener('click', closeQV);
$('#cartOverlay').addEventListener('click', closeCart);
$('#qvMinus').addEventListener('click', () => { qv.qty = Math.max(1, qv.qty - 1); $('#qvQty').textContent = qv.qty; });
$('#qvPlus').addEventListener('click', () => { qv.qty = Math.min(99, qv.qty + 1); $('#qvQty').textContent = qv.qty; });
$('#qvAdd').addEventListener('click', () => { addToCart(qv.id, qv.variant, qv.qty); closeQV(); });
$('#cartBtn').addEventListener('click', openCart);
$('#burger').addEventListener('click', () => { const m = $('#mnav'); m.hidden = !m.hidden; $('#burger').setAttribute('aria-expanded', String(!m.hidden)); });
$('#searchInput').addEventListener('input', e => { state.q = e.target.value; renderGrid(); });
$('#searchForm').addEventListener('submit', e => { e.preventDefault(); state.q = $('#searchInput').value; renderGrid(); scrollToCatalog(); });
$('#sortSel').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });
$('#resetFilters').addEventListener('click', resetAll);
$('#emptyReset').addEventListener('click', resetAll);
$$('input[name="ship"]').forEach(r => r.addEventListener('change', () => { ship = r.value; renderCart(); }));
$('#checkoutForm').addEventListener('submit', submitOrder);
$('#copyBtn').addEventListener('click', copySummary);
$('#newOrder').addEventListener('click', () => { closeCart(); showCartView(); scrollToCatalog(); });

loadCart();
renderGrid();
renderCart();
})();
