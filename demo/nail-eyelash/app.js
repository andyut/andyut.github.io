/* Mockup toko online / booking - keranjang & checkout simulasi (tanpa backend) */
(function(){
  "use strict";
  var CFG = window.SHOP;
  var BK = !!CFG.booking;
  var P = CFG.products;
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  var rp = function(n){ return "Rp" + Math.round(n).toLocaleString("id-ID"); };
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var KEY = "mockup_cart_" + CFG.id;
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]") || []; } catch(e){ cart = []; }
  cart = cart.filter(function(it){ return P.some(function(p){ return p.id === it.id; }); });
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch(e){} }

  var state = { cat: "Semua", q: "", sort: "default" };
  var grid = $("#grid"), countEl = $("#count");

  function variantsOf(p){ return CFG.variantSets[p.vset]; }
  function unitPrice(p, vi){ var v = variantsOf(p)[vi] || variantsOf(p)[0]; return p.price + (v.add || 0); }
  function addonObj(p, id){ return (p.addons || []).filter(function(o){ return o.id === id; })[0]; }
  function addonSum(p, ids){ return (ids || []).reduce(function(s, a){ var x = addonObj(p, a); return s + (x ? x.add : 0); }, 0); }
  function addonNames(p, ids){ return (ids || []).map(function(a){ var x = addonObj(p, a); return x ? x.name : ""; }).filter(Boolean).join(", "); }
  function prod(id){ return P.filter(function(x){ return x.id === id; })[0]; }
  function linePrice(it){ var p = prod(it.id); return (unitPrice(p, it.v) + addonSum(p, it.addons)) * it.qty; }
  function today(){ var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
  function fmtDate(s){ if (!s) return ""; var d = new Date(s + "T00:00:00"); return isNaN(d) ? s : d.toLocaleDateString("id-ID", {day:"numeric", month:"short", year:"numeric"}); }

  /* ---------- catalog ---------- */
  function visible(){
    var q = state.q.trim().toLowerCase();
    var list = P.filter(function(p){
      if (state.cat !== "Semua" && p.cat !== state.cat) return false;
      if (q && (p.name + " " + p.cat + " " + p.desc).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    if (state.sort === "low") list.sort(function(a,b){ return a.price - b.price; });
    if (state.sort === "high") list.sort(function(a,b){ return b.price - a.price; });
    return list;
  }
  function render(){
    var list = visible();
    if (!list.length){
      grid.innerHTML = '<div class="empty">Belum ada yang cocok. Coba kata kunci atau kategori lain.</div>';
    } else {
      grid.innerHTML = list.map(function(p){
        return '<article class="card" data-id="'+p.id+'">' +
          '<button class="ph" type="button" data-view="'+p.id+'" aria-label="Lihat detail '+esc(p.name)+'">' +
            (p.label ? '<span class="lbl">'+esc(p.label)+'</span>' : '') +
            '<img src="img/'+p.img+'.webp" width="800" height="800" loading="lazy" alt="'+esc(p.name)+'">' +
            '<span class="qv">Lihat detail</span>' +
          '</button>' +
          '<div class="cb"><p class="cat">'+esc(p.cat)+'</p><h3>'+esc(p.name)+'</h3>' +
          '<p class="desc">'+esc(p.short)+'</p>' +
          (p.dur ? '<p class="dur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'+esc(p.dur)+'</p>' : '') +
          '<div class="row"><span class="price"><small>mulai </small>'+rp(p.price)+'</span>' +
          '<button class="add" type="button" data-view="'+p.id+'" aria-label="Pilih dan tambah '+esc(p.name)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>';
      }).join("");
    }
    countEl.textContent = list.length + (BK ? " treatment" : " produk");
  }
  $$(".pill").forEach(function(b){
    b.addEventListener("click", function(){
      state.cat = b.dataset.cat;
      $$(".pill").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render();
    });
  });
  function setCat(cat, scroll){
    var b = $$(".pill").filter(function(x){ return x.dataset.cat === cat; })[0];
    if (b) b.click();
    if (scroll) $("#koleksi").scrollIntoView({behavior:"smooth"});
  }
  $$("[data-goto-cat]").forEach(function(a){
    a.addEventListener("click", function(e){ e.preventDefault(); state.q = ""; syncSearch(""); setCat(a.dataset.gotoCat, true); });
  });
  var sortSel = $("#sort");
  if (sortSel) sortSel.addEventListener("change", function(){ state.sort = sortSel.value; render(); });

  var searches = $$(".search input");
  function syncSearch(v){ searches.forEach(function(i){ i.value = v; }); }
  searches.forEach(function(inp){
    inp.addEventListener("input", function(){
      state.q = inp.value; syncSearch(inp.value); render();
      if (inp.value) { var k = $("#koleksi").getBoundingClientRect(); if (k.top > window.innerHeight * 0.6 || k.bottom < 0) $("#koleksi").scrollIntoView({behavior:"smooth"}); }
    });
  });
  var st = $(".search-toggle");
  if (st) st.addEventListener("click", function(){
    var s = $(".search.mobile"); var open = s.classList.toggle("open");
    st.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) $("input", s).focus();
  });

  /* ---------- overlays ---------- */
  var overlay = $("#overlay"), drawer = $("#drawer"), pmodal = $("#pmodal"), cmodal = $("#cmodal");
  var lastFocus = null;
  function anyOpen(){ return drawer.classList.contains("on") || pmodal.classList.contains("on") || cmodal.classList.contains("on"); }
  function openEl(el){
    if (!anyOpen()) lastFocus = document.activeElement;
    [drawer, pmodal, cmodal].forEach(function(x){ if (x !== el) { x.classList.remove("on"); x.setAttribute("aria-hidden","true"); } });
    el.classList.add("on"); el.setAttribute("aria-hidden","false");
    overlay.classList.add("on"); document.body.classList.add("lock");
    var c = $(".close", el); if (c) setTimeout(function(){ c.focus({preventScroll:true}); }, 60);
  }
  function closeAll(){
    [drawer, pmodal, cmodal].forEach(function(x){ x.classList.remove("on"); x.setAttribute("aria-hidden","true"); });
    overlay.classList.remove("on"); document.body.classList.remove("lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
  }
  overlay.addEventListener("click", closeAll);
  document.addEventListener("click", function(e){ var b = e.target.closest("[data-close]"); if (b) closeAll(); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && anyOpen()) closeAll(); });

  /* ---------- product modal ---------- */
  var cur = null, curV = 0, curQ = 1;
  function selectedAddons(){ return $$("#addons .opt[aria-pressed='true']").map(function(b){ return b.dataset.addon; }); }
  function updatePPrice(){ $("#pprice").textContent = rp((unitPrice(cur, curV) + addonSum(cur, selectedAddons())) * curQ); }
  function renderProduct(){
    var p = cur, vs = variantsOf(p);
    var body = $("#pbody");
    body.innerHTML = '<div class="pd"><div class="pimg"><img src="img/'+p.img+'.webp" width="800" height="800" alt="'+esc(p.name)+'"></div>' +
      '<div class="pinfo"><p class="cat">'+esc(p.cat)+(p.dur ? ' · '+esc(p.dur) : '')+'</p><h3 id="ptitle">'+esc(p.name)+'</h3>' +
      '<p class="pdesc">'+esc(p.desc)+'</p><div class="pprice" id="pprice">'+rp(unitPrice(p, curV))+'</div>' +
      '<div class="field"><span class="fl">'+esc(CFG.variantLabel)+'</span><div class="opts" id="vopts">' +
        vs.map(function(v,i){ return '<button type="button" class="opt" data-v="'+i+'" aria-pressed="'+(i===curV)+'"><b>'+esc(v.name)+'</b><span>'+(v.note ? esc(v.note) + " · " : "")+(v.add ? (v.add > 0 ? "+" : "−") + rp(Math.abs(v.add)) : (BK ? "sudah termasuk" : "harga dasar"))+'</span></button>'; }).join("") +
      '</div></div>' +
      (BK && p.addons && p.addons.length ? '<div class="field"><span class="fl">Add-on <small>(boleh pilih lebih dari satu)</small></span><div class="opts" id="addons">' + p.addons.map(function(a){ return '<button type="button" class="opt" data-addon="'+esc(a.id)+'" aria-pressed="false"><b>'+esc(a.name)+'</b><span>+'+rp(a.add)+'</span></button>'; }).join("") + '</div></div>' : '') +
      (CFG.noteLabel ? '<div class="field"><label for="pnote">'+esc(CFG.noteLabel)+' <small>(opsional)</small></label><textarea id="pnote" maxlength="160" placeholder="'+esc(CFG.notePlaceholder)+'"></textarea><div class="hint"><span id="pnoteLen">0</span>/160</div></div>' : '') +
      (CFG.askDate ? '<div class="field"><label for="pdate">Tanggal pengiriman <small>(opsional)</small></label><input type="date" id="pdate"></div>' : '') +
      (BK ? '<div class="bk-grid"><div class="field"><label for="pdate">Tanggal kunjungan <small>(opsional)</small></label><input type="date" id="pdate"></div>' +
        '<div class="field"><label for="ptime">Jam</label><select id="ptime"><option value="">Pilih jam</option>' + CFG.times.map(function(t){ return '<option>'+esc(t)+'</option>'; }).join("") + '</select></div>' +
        '<div class="field full"><label for="pstylist">'+esc(CFG.stylistLabel || "Stylist")+'</label><select id="pstylist">' + CFG.stylists.map(function(t){ return '<option>'+esc(t)+'</option>'; }).join("") + '</select></div></div>' : '') +
      '<div class="buyrow">' + (BK ? '' : '<div class="step" aria-label="Jumlah"><button type="button" id="qm" aria-label="Kurangi">−</button><span id="pq">1</span><button type="button" id="qp" aria-label="Tambah">+</button></div>') +
      '<button type="button" class="btn btn-primary" id="padd">'+esc(CFG.addLabel || "Tambah ke Keranjang")+'</button></div>' +
      '<p class="mini">'+esc(CFG.productMini)+'</p></div></div>';
    if ($("#pdate")) $("#pdate").min = today();
    $$("#vopts .opt").forEach(function(b){ b.addEventListener("click", function(){
      curV = +b.dataset.v; $$("#vopts .opt").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      updatePPrice();
    }); });
    $$("#addons .opt").forEach(function(b){ b.addEventListener("click", function(){ b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); updatePPrice(); }); });
    if ($("#pnote")) $("#pnote").addEventListener("input", function(){ $("#pnoteLen").textContent = this.value.length; });
    if ($("#qm")) $("#qm").addEventListener("click", function(){ curQ = Math.max(1, curQ - 1); $("#pq").textContent = curQ; updatePPrice(); });
    if ($("#qp")) $("#qp").addEventListener("click", function(){ curQ = Math.min(20, curQ + 1); $("#pq").textContent = curQ; updatePPrice(); });
    $("#padd").addEventListener("click", function(){
      var note = $("#pnote") ? $("#pnote").value.trim() : "";
      var date = $("#pdate") && $("#pdate").value ? $("#pdate").value : "";
      var extra = BK ? { addons: selectedAddons(), time: $("#ptime").value, stylist: $("#pstylist").value } : {};
      addToCart(p, curV, curQ, note, date, extra);
      openEl(drawer);
    });
  }
  function openProduct(id){
    cur = prod(id); if (!cur) return;
    curV = 0; curQ = 1; renderProduct(); openEl(pmodal);
  }
  grid.addEventListener("click", function(e){
    var b = e.target.closest("[data-view]"); if (b) openProduct(b.dataset.view);
  });
  $$("[data-open-product]").forEach(function(a){ a.addEventListener("click", function(e){ e.preventDefault(); openProduct(a.dataset.openProduct); }); });

  /* ---------- cart ---------- */
  function addToCart(p, vi, q, note, date, extra){
    extra = extra || {};
    var key = [p.id, vi, note || "", date || "", (extra.addons || []).join(","), extra.time || "", extra.stylist || ""].join("|");
    var ex = cart.filter(function(it){ return it.key === key; })[0];
    if (ex && !BK) ex.qty += q; else if (!ex) cart.push({ key:key, id:p.id, v:vi, qty:q, note:note || "", date:date || "", addons: extra.addons || [], time: extra.time || "", stylist: extra.stylist || "" });
    save(); renderCart(); bump();
    /* drawer terbuka sebagai konfirmasi */
  }
  function cartCount(){ return cart.reduce(function(s,it){ return s + it.qty; }, 0); }
  function subtotal(){ return cart.reduce(function(s,it){ return s + linePrice(it); }, 0); }
  function bump(){ $$(".badge").forEach(function(b){ b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }); }
  function renderCart(){
    var n = cartCount();
    $$(".badge").forEach(function(b){ b.textContent = n; b.hidden = n === 0; });
    var box = $("#citems");
    if (!cart.length){
      box.innerHTML = '<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 8h13l-1 12.5h-11z M9 10.5V6.5a3 3 0 0 1 6 0v4"/></svg><p>'+esc(CFG.emptyText || "Keranjang masih kosong.")+'</p><button type="button" class="btn btn-outline" data-close>'+esc(CFG.emptyCta || "Lihat Koleksi")+'</button></div>';
    } else {
      box.innerHTML = cart.map(function(it, i){
        var p = prod(it.id);
        var v = variantsOf(p)[it.v] || variantsOf(p)[0];
        return '<div class="ci"><img src="img/'+p.img+'.webp" width="78" height="78" alt=""><div><h3>'+esc(p.name)+'</h3>' +
          '<div class="v">'+esc(CFG.variantLabel)+': '+esc(v.name)+(it.date ? (BK ? " · " : " · kirim ") + esc(fmtDate(it.date)) : "")+(it.time ? " · " + esc(it.time) : "")+'</div>' +
          (BK && it.addons && it.addons.length ? '<div class="v">Add-on: '+esc(addonNames(p, it.addons))+'</div>' : '') +
          (BK && it.stylist ? '<div class="v">'+esc(it.stylist)+'</div>' : '') +
          (it.note ? '<div class="note">“'+esc(it.note)+'”</div>' : '') + '<div class="lp">'+rp(linePrice(it))+'</div></div>' +
          '<div class="side"><button type="button" class="rm" data-rm="'+i+'">Hapus</button>' + (BK ? '' : '<div class="step"><button type="button" data-dec="'+i+'" aria-label="Kurangi">−</button><span>'+it.qty+'</span><button type="button" data-inc="'+i+'" aria-label="Tambah">+</button></div>') + '</div></div>';
      }).join("");
    }
    var sub = subtotal();
    $("#csub").textContent = rp(sub);
    $("#ctotal").textContent = rp(sub);
    $("#ccheckout").disabled = !cart.length;
    if (CFG.freeShip){
      var left = CFG.freeShip - sub, pct = Math.min(100, sub / CFG.freeShip * 100);
      $("#shipText").textContent = !cart.length ? "Gratis ongkir untuk belanja mulai " + rp(CFG.freeShip) : (left > 0 ? "Belanja " + rp(left) + " lagi untuk gratis ongkir" : "Selamat, pesanan ini dapat gratis ongkir!");
      $("#shipBar").style.width = pct + "%";
    }
  }
  $("#citems").addEventListener("click", function(e){
    var t = e.target.closest("button"); if (!t) return;
    if (t.dataset.inc != null) cart[+t.dataset.inc].qty = Math.min(20, cart[+t.dataset.inc].qty + 1);
    else if (t.dataset.dec != null) { var it = cart[+t.dataset.dec]; it.qty -= 1; if (it.qty <= 0) cart.splice(+t.dataset.dec, 1); }
    else if (t.dataset.rm != null) cart.splice(+t.dataset.rm, 1);
    else return;
    save(); renderCart();
  });
  $$("[data-open-cart]").forEach(function(b){ b.addEventListener("click", function(){ renderCart(); openEl(drawer); }); });

  /* ---------- checkout (simulasi) ---------- */
  var ck = { slot: (CFG.slots || [""])[0], pay: (CFG.payments || [""])[0] };
  function summaryLines(){
    return cart.map(function(it){ var p = prod(it.id); var v = variantsOf(p)[it.v];
      return '<div class="li"><span>'+esc(p.name)+' <small>· '+esc(v.name)+(BK ? (it.addons && it.addons.length ? " · +" + esc(addonNames(p, it.addons)) : "") : " × "+it.qty)+'</small></span><span>'+rp(linePrice(it))+'</span></div>'; }).join("");
  }
  function renderCheckout(){
    var body = $("#cbody");
    $("#ctitle").textContent = BK ? "Konfirmasi Booking" : "Checkout";
    var first = cart[0] || {};
    body.innerHTML = '<div class="steps-ind"><span>1 · '+(BK ? "Pilih treatment" : "Keranjang")+'</span><span style="border-color:var(--primary);color:var(--primary)">2 · '+(BK ? "Data booking" : "Data pengiriman")+'</span><span>3 · Selesai</span></div>' +
      '<div class="demo-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span><b>Simulasi demo.</b> '+(BK ? "Tidak ada booking sungguhan yang tercatat." : "Tidak ada pesanan atau pembayaran sungguhan yang diproses.")+' Silakan isi data contoh.</span></div>' +
      '<form id="ckform" novalidate><div class="formgrid">' +
      (BK ?
        '<div class="field"><label for="ckName">Nama</label><input type="text" id="ckName" autocomplete="off" placeholder="Contoh: Rina"></div>' +
        '<div class="field"><label for="ckPhone">No. HP</label><input type="tel" id="ckPhone" autocomplete="off" placeholder="08xx-xxxx-xxxx"></div>' +
        '<div class="field"><label for="ckDate">Tanggal kunjungan</label><input type="date" id="ckDate"></div>' +
        '<div class="field"><label for="ckTime">Jam kunjungan</label><select id="ckTime">' + CFG.times.map(function(t){ return '<option'+(t === first.time ? " selected" : "")+'>'+esc(t)+'</option>'; }).join("") + '</select></div>' +
        '<div class="field full"><label for="ckStylist">'+esc(CFG.stylistLabel || "Stylist")+'</label><select id="ckStylist">' + CFG.stylists.map(function(t){ return '<option'+(t === first.stylist ? " selected" : "")+'>'+esc(t)+'</option>'; }).join("") + '</select></div>'
      :
        '<div class="field"><label for="ckName">Nama pemesan</label><input type="text" id="ckName" autocomplete="off" placeholder="Contoh: Rina"></div>' +
        '<div class="field"><label for="ckPhone">No. HP pemesan</label><input type="tel" id="ckPhone" autocomplete="off" placeholder="08xx-xxxx-xxxx"></div>' +
        '<div class="field"><label for="ckRecv">Nama penerima</label><input type="text" id="ckRecv" autocomplete="off" placeholder="Nama yang menerima"></div>' +
        '<div class="field"><label for="ckDate">Tanggal kirim</label><input type="date" id="ckDate"></div>' +
        '<div class="field full"><label for="ckAddr">Alamat pengiriman</label><textarea id="ckAddr" placeholder="Jalan, nomor rumah, kelurahan, kota"></textarea></div>' +
        '<div class="field full"><span class="fl">Jam pengiriman</span><div class="slots" id="ckSlots">' + CFG.slots.map(function(s,i){ return '<button type="button" class="opt" data-slot="'+esc(s)+'" aria-pressed="'+(i===0)+'"><b>'+esc(s)+'</b></button>'; }).join("") + '</div></div>' +
        '<div class="field full"><span class="fl">Metode pembayaran <small>(pratinjau)</small></span><div class="pay" id="ckPay">' + CFG.payments.map(function(s,i){ return '<button type="button" class="opt" data-pay="'+esc(s)+'" aria-pressed="'+(i===0)+'"><b>'+esc(s)+'</b></button>'; }).join("") + '</div></div>'
      ) +
      '<div class="field full"><label for="ckMsg">'+(BK ? "Catatan untuk studio" : "Catatan untuk toko")+' <small>(opsional)</small></label><input type="text" id="ckMsg" placeholder="'+esc(CFG.checkoutNotePlaceholder)+'"></div>' +
      '</div>' +
      '<div class="cksum">' + summaryLines() +
      (BK ? '' : '<div class="li"><span>Ongkir</span><span>'+(CFG.freeShip && subtotal() >= CFG.freeShip ? "Gratis" : "Dihitung saat konfirmasi")+'</span></div>') +
      '<div class="li" style="border-top:1px solid var(--line);margin-top:6px;padding-top:8px;font-weight:600"><span>'+(BK ? "Total" : "Subtotal")+'</span><span>'+rp(subtotal())+'</span></div></div>' +
      '<p class="err" id="ckErr">'+(BK ? "Mohon isi nama dan tanggal kunjungan dulu ya." : "Mohon lengkapi nama penerima, tanggal kirim, dan alamat dulu ya.")+'</p>' +
      '<button type="submit" class="btn btn-primary btn-block">'+(BK ? "Konfirmasi Booking (Simulasi)" : "Buat Pesanan (Simulasi)")+'</button></form>';
    var dd = $("#ckDate"); dd.min = today(); dd.value = (BK && first.date) ? first.date : today();
    ck.slot = (CFG.slots || [""])[0]; ck.pay = (CFG.payments || [""])[0];
    $$("#ckSlots .opt").forEach(function(b){ b.addEventListener("click", function(){ ck.slot = b.dataset.slot; $$("#ckSlots .opt").forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true":"false"); }); }); });
    $$("#ckPay .opt").forEach(function(b){ b.addEventListener("click", function(){ ck.pay = b.dataset.pay; $$("#ckPay .opt").forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true":"false"); }); }); });
    $("#ckform").addEventListener("input", function(){ $("#ckErr").classList.remove("on"); });
    $("#ckform").addEventListener("submit", function(e){
      e.preventDefault();
      var recv = BK ? $("#ckName").value.trim() : ($("#ckRecv").value.trim() || $("#ckName").value.trim());
      var addr = BK ? "booking" : $("#ckAddr").value.trim(), date = dd.value;
      if (!recv || !addr || !date){ $("#ckErr").classList.add("on"); return; }
      var no = CFG.prefix + "-" + String(Math.floor(1000 + Math.random()*9000));
      var total = subtotal(), n = cartCount();
      var recap = BK ?
        '<div class="li"><span>Nama</span><span>'+esc(recv)+'</span></div><div class="li"><span>Jadwal kunjungan</span><span>'+esc(fmtDate(date))+' · '+esc($("#ckTime").value)+'</span></div><div class="li"><span>'+esc(CFG.stylistLabel || "Stylist")+'</span><span>'+esc($("#ckStylist").value)+'</span></div><div class="li"><span>Jumlah treatment</span><span>'+n+'</span></div>' :
        '<div class="li"><span>Penerima</span><span>'+esc(recv)+'</span></div><div class="li"><span>Jadwal kirim</span><span>'+esc(fmtDate(date))+' · '+esc(ck.slot)+'</span></div><div class="li"><span>Pembayaran</span><span>'+esc(ck.pay)+'</span></div><div class="li"><span>Jumlah item</span><span>'+n+'</span></div>';
      body.innerHTML = '<div class="done"><div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
        '<h3>'+(BK ? "Booking simulasi diterima" : "Pesanan simulasi diterima")+'</h3><p>'+(BK ? "Terima kasih! Ini hanya simulasi tampilan booking untuk mockup, jadi tidak ada booking sungguhan yang tercatat." : "Terima kasih! Ini hanya simulasi tampilan checkout untuk mockup, jadi tidak ada pesanan atau pembayaran sungguhan.")+'</p>' +
        '<div class="ord">'+(BK ? "Kode Booking " : "No. Pesanan ")+esc(no)+'</div>' +
        '<div class="cksum recap">'+recap+'<div class="li" style="font-weight:600"><span>Total</span><span>'+rp(total)+'</span></div></div>' +
        '<button type="button" class="btn btn-primary" id="ckDone">'+(BK ? "Kembali ke Menu" : "Kembali Belanja")+'</button></div>';
      $("#ctitle").textContent = "Konfirmasi";
      cart = []; save(); renderCart();
      $("#ckDone").addEventListener("click", closeAll);
    });
  }
  $("#ccheckout").addEventListener("click", function(){ if (!cart.length) return; renderCheckout(); openEl(cmodal); });

  /* ---------- toast ---------- */
  var toastEl = $("#toast"), toastT;
  function toast(msg){ toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function(){ toastEl.classList.remove("on"); }, 2200); }

  render(); renderCart();
  window.__shopReady = true;
})();
