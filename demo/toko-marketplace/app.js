(function(){
  "use strict";
  var markets={
    shopee:{name:'Shopee',logo:'S',url:'https://shopee.co.id'},
    toped:{name:'Tokopedia',logo:'T',url:'https://www.tokopedia.com'},
    tiktok:{name:'TikTok Shop',logo:'♪',url:'https://shop.tiktok.com'},
    blibli:{name:'Blibli',logo:'B',url:'https://www.blibli.com'}
  };
  var products=[
    {id:1,name:'Centella Calming Serum 30ml',img:'img/p1.webp',price:89000,old:119000,tags:['best'],sold:'3,1rb terjual',rating:'4.9'},
    {id:2,name:'Barrier Repair Cream 50g',img:'img/p2.webp',price:95000,old:0,tags:['best'],sold:'2,4rb terjual',rating:'4.9'},
    {id:3,name:'Daily Sunscreen SPF 50 PA++++',img:'img/p3.webp',price:79000,old:0,tags:['best'],sold:'4,8rb terjual',rating:'5.0'},
    {id:4,name:'Gentle Foam Cleanser 120ml',img:'img/p4.webp',price:65000,old:0,tags:[],sold:'1,6rb terjual',rating:'4.8'},
    {id:5,name:'Paket Glowing: Serum + Cream + Sunscreen',img:'img/p5.webp',price:219000,old:263000,tags:['bundling','best'],sold:'1,2rb terjual',rating:'4.9'},
    {id:6,name:'Hydrating Toner 150ml',img:'img/p6.webp',price:72000,old:0,tags:['baru'],sold:'320 terjual',rating:'4.8'},
    {id:7,name:'Travel Kit 4-in-1',img:'img/p7.webp',price:149000,old:185000,tags:['bundling','baru'],sold:'210 terjual',rating:'4.9'},
    {id:8,name:'Lip Balm & Hand Cream Set',img:'img/p8.webp',price:59000,old:75000,tags:['bundling'],sold:'980 terjual',rating:'4.7'}
  ];
  var tagLabel={best:'Best Seller',bundling:'Bundling',baru:'Baru'};
  var rp=function(n){return 'Rp'+n.toLocaleString('id-ID');};
  var grid=document.getElementById('products'), count=document.getElementById('catCount');

  function render(filter){
    var list=products.filter(function(p){return filter==='semua'||p.tags.indexOf(filter)>=0;});
    count.textContent=list.length+' produk';
    if(!list.length){grid.innerHTML='<p class="empty">Belum ada produk di kategori ini.</p>';return;}
    grid.innerHTML=list.map(function(p){
      var badge=p.tags.length?'<span class="p-badge '+p.tags[0]+'">'+tagLabel[p.tags[0]]+'</span>':'';
      var off=p.old?'<span class="p-off">-'+Math.round((1-p.price/p.old)*100)+'%</span>':'';
      var buys=Object.keys(markets).map(function(k){return '<button type="button" class="buy '+k+'" data-market="'+k+'" data-id="'+p.id+'" aria-label="Beli '+p.name+' di '+markets[k].name+'">'+markets[k].name+'</button>';}).join('');
      return '<article class="product" data-id="'+p.id+'"><div class="p-img"><img src="'+p.img+'" width="700" height="700" loading="lazy" alt="'+p.name+'">'+badge+off+'</div>'+
        '<div class="p-body"><h3>'+p.name+'</h3><p class="p-meta">★ '+p.rating+' · '+p.sold+'</p><div class="p-price"><b>'+rp(p.price)+'</b>'+(p.old?'<s>'+rp(p.old)+'</s>':'')+'</div>'+
        '<p class="p-buy-label">Beli di</p><div class="p-buys">'+buys+'</div></div></article>';
    }).join('');
  }
  render('semua');
  document.getElementById('filters').addEventListener('click',function(e){
    var b=e.target.closest('.pill'); if(!b) return;
    document.querySelectorAll('.pill').forEach(function(x){var on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on?'true':'false');});
    render(b.dataset.filter);
  });

  // voucher copy
  var cv=document.getElementById('copyVoucher');
  cv.addEventListener('click',function(){
    var code=document.getElementById('voucherCode').textContent;
    var done=function(){cv.textContent='Tersalin ✓';setTimeout(function(){cv.textContent='Salin';},1800);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(done,done);}else{done();}
  });

  // marketplace handoff sheet
  var sheet=document.getElementById('sheet'), overlay=document.getElementById('overlay');
  var loading=document.getElementById('sheetLoading'), body=document.getElementById('sheetBody');
  var lastFocus=null, timer=null;
  function openSheet(mk, pid){
    var m=markets[mk]; if(!m) return;
    var p=pid?products.filter(function(x){return x.id===+pid;})[0]:null;
    lastFocus=document.activeElement;
    document.getElementById('sheetMarket').innerHTML='<span class="m-logo '+mk+'" aria-hidden="true">'+m.logo+'</span><span><b>'+m.name+'</b><small>Official Store</small></span>';
    document.getElementById('sheetLoadingText').textContent='Menghubungkan ke '+m.name+'…';
    document.getElementById('sheetTitle').textContent='Membuka KALA Daily Official di '+m.name;
    document.getElementById('sheetProd').innerHTML=p
      ? '<img src="'+p.img+'" width="700" height="700" alt=""><span><small>Produk</small><b>'+p.name+'</b><span class="sp-price">Harga '+rp(p.price)+'</span></span>'
      : '<img src="img/avatar.webp" width="300" height="300" alt=""><span><small>Toko</small><b>KALA Daily Official Store</b><span class="sp-price">★ 4.9 · 12.4rb+ terjual</span></span>';
    var go=document.getElementById('sheetGo');
    go.href=m.url; go.className='sheet-go '+mk; go.textContent='Lanjut ke '+m.name+' ›';
    loading.hidden=false; body.hidden=true;
    overlay.hidden=false; sheet.classList.add('open'); sheet.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    clearTimeout(timer);
    timer=setTimeout(function(){loading.hidden=true;body.hidden=false;go.focus();},900);
  }
  function closeSheet(){
    clearTimeout(timer);
    sheet.classList.remove('open'); sheet.setAttribute('aria-hidden','true'); overlay.hidden=true;
    document.body.style.overflow='';
    if(lastFocus&&lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-market]'); if(!t) return;
    e.preventDefault();
    openSheet(t.dataset.market, t.dataset.id);
  });
  overlay.addEventListener('click',closeSheet);
  document.getElementById('sheetClose').addEventListener('click',closeSheet);
  document.getElementById('sheetCancel').addEventListener('click',closeSheet);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('open'))closeSheet();});
})();
