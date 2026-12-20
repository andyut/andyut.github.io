(function(){
  "use strict";
  var STORE_EMAIL='order@arsa-atelier.example';
  var pieces=[
    {id:1,no:'01',name:'Senja di Candi',cat:'Jam Tangan Mekanik',img:'img/p1.webp',price:18500000,left:7,total:50,
     desc:'Dial champagne dengan tampilan roda keseimbangan terbuka, casing perunggu disikat tangan, dan tali kulit nabati cokelat tua.',
     specs:[['Gerakan','Mekanik otomatis, 28.800 vph'],['Casing','Perunggu, 40 mm'],['Kaca','Safir anti-pantul'],['Ketahanan air','5 ATM']],
     optLabel:'Tali',opts:['Kulit cokelat tua','Kulit hitam','Suede charcoal'],engrave:true},
    {id:2,no:'02',name:'Malam Borobudur',cat:'Jam Tangan Otomatis',img:'img/p2.webp',price:16200000,left:12,total:50,
     desc:'Dial hitam pekat dengan indeks tipis berlapis bronze, casing baja brushed, dan tali suede charcoal.',
     specs:[['Gerakan','Otomatis, cadangan daya 42 jam'],['Casing','Baja brushed, 39 mm'],['Kaca','Safir'],['Ketahanan air','5 ATM']],
     optLabel:'Tali',opts:['Suede charcoal','Kulit hitam'],engrave:true},
    {id:3,no:'03',name:'Tas Kerja Jati',cat:'Tas Kulit',img:'img/p3.webp',price:8900000,left:5,total:30,
     desc:'Tas kerja dari kulit nabati warna cognac, dijahit tangan dengan benang lilin dan perangkat keras kuningan padat.',
     specs:[['Bahan','Kulit sapi samak nabati'],['Ukuran','40 × 30 × 9 cm'],['Kompartemen','Laptop 14 inci + 3 saku'],['Jahitan','Saddle stitch tangan']],
     optLabel:'Warna',opts:['Cognac','Cokelat tua'],engrave:true},
    {id:4,no:'04',name:'Dompet & Card Holder',cat:'Aksesori Kulit',img:'img/p4.webp',price:2450000,left:18,total:40,
     desc:'Sepasang dompet lipat dan card holder dari kulit nabati cokelat tua dengan jahitan tangan di setiap sisi.',
     specs:[['Bahan','Kulit sapi samak nabati'],['Isi','Dompet lipat + card holder'],['Kapasitas','8 kartu + uang kertas'],['Finishing','Tepi dipoles tangan']],
     optLabel:'Warna',opts:['Cokelat tua','Hitam'],engrave:true},
    {id:5,no:'05',name:'Cendana Malam',cat:'Parfum Artisan · 50 ml',img:'img/p5.webp',price:3200000,left:9,total:25,
     desc:'Eau de parfum dengan cendana Timor, vanila, dan sedikit rempah hangat. Dibotolkan dalam kaca amber dengan tutup kuningan.',
     specs:[['Konsentrasi','Eau de parfum 20%'],['Isi','50 ml'],['Aroma','Cendana · Vanila · Rempah'],['Ketahanan','8–10 jam']],
     optLabel:'Ukuran',opts:['50 ml','100 ml (+Rp2.400.000)'],engrave:false},
    {id:6,no:'06',name:'Melati Senja',cat:'Parfum Artisan · 50 ml',img:'img/p6.webp',price:2950000,left:14,total:25,
     desc:'Perpaduan melati Gambir, akar wangi, dan musk lembut. Segar di awal, hangat dan tenang di akhir.',
     specs:[['Konsentrasi','Eau de parfum 18%'],['Isi','50 ml'],['Aroma','Melati · Akar wangi · Musk'],['Ketahanan','6–8 jam']],
     optLabel:'Ukuran',opts:['50 ml','100 ml (+Rp2.200.000)'],engrave:false}
  ];
  var rp=function(n){return 'Rp'+n.toLocaleString('id-ID');};
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  function extra(p,opt){var m=/\(\+(Rp[\d.]+)\)/.exec(opt||'');return m?parseInt(m[1].replace(/\D/g,''),10):0;}
  function cleanOpt(o){return (o||'').replace(/\s*\(\+[^)]*\)/,'');}

  // render pieces
  var wrap=document.getElementById('pieces');
  wrap.innerHTML=pieces.map(function(p){
    var chips=p.opts.map(function(o,i){return '<button type="button" data-opt="'+esc(o)+'" aria-pressed="'+(i===0?'true':'false')+'">'+esc(o)+'</button>';}).join('');
    var eng=p.engrave?'<div class="opt"><span class="opt-label">Ukiran</span><div class="chips engr-chips"><button type="button" data-eng="no" aria-pressed="true">Tanpa ukiran</button><button type="button" data-eng="yes" aria-pressed="false">Ukiran inisial</button></div><div class="engr"><input maxlength="12" placeholder="Maks. 12 karakter, mis. A.P." aria-label="Teks ukiran untuk '+esc(p.name)+'"><small>Ukiran dikerjakan 5–7 hari kerja, tanpa biaya tambahan.</small></div></div>':'';
    return '<article class="piece" data-id="'+p.id+'"><figure class="piece-img" style="margin:0"><span class="piece-no" aria-hidden="true">'+p.no+'</span><img src="'+p.img+'" width="864" height="1152" loading="lazy" alt="'+esc(p.name)+', '+esc(p.cat)+'"></figure>'+
      '<div class="piece-info"><span class="edition">Tersisa '+p.left+'/'+p.total+'</span><h3>'+esc(p.name)+'</h3><p class="cat">'+esc(p.cat)+' · Edisi '+p.no+'</p><p class="piece-desc">'+esc(p.desc)+'</p>'+
      '<dl class="specs">'+p.specs.map(function(s){return '<div><dt>'+s[0]+'</dt><dd>'+esc(s[1])+'</dd></div>';}).join('')+'</dl>'+
      '<div class="opt"><span class="opt-label">'+p.optLabel+'</span><div class="chips opt-chips">'+chips+'</div></div>'+eng+
      '<div class="piece-buy"><span class="price">'+rp(p.price)+'</span><button type="button" class="btn-bronze add">Tambah ke Tas Pesanan</button></div><div class="added" aria-live="polite"></div></div></article>';
  }).join('');

  wrap.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    var art=b.closest('.piece');
    if(b.dataset.opt!==undefined){art.querySelectorAll('.opt-chips button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      var base=pieces[+art.dataset.id-1]; art.querySelector('.price').textContent=rp(base.price+extra(base,b.dataset.opt));}
    if(b.dataset.eng){art.querySelectorAll('.engr-chips button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      art.querySelector('.engr').classList.toggle('show',b.dataset.eng==='yes'); if(b.dataset.eng==='yes') art.querySelector('.engr input').focus();}
    if(b.classList.contains('add')){
      var p=pieces[+art.dataset.id-1];
      var sel=art.querySelector('.opt-chips [aria-pressed="true"]');
      var opt=sel?sel.dataset.opt:p.opts[0];
      var engBtn=art.querySelector('.engr-chips [data-eng="yes"]');
      var engr=(engBtn&&engBtn.getAttribute('aria-pressed')==='true')?(art.querySelector('.engr input').value.trim()||'(inisial menyusul)'):'';
      addToBag(p,opt,engr);
      var msg=art.querySelector('.added'); msg.textContent='✓ Ditambahkan ke tas pesanan'; setTimeout(function(){msg.textContent='';},2200);
      openDrawer();
    }
  });

  // bag state
  var bag=[];
  var drawer=document.getElementById('drawer'), overlay=document.getElementById('overlay');
  var itemsEl=document.getElementById('bagItems'), emptyEl=document.getElementById('bagEmpty'), totalEl=document.getElementById('bagTotal'), form=document.getElementById('orderForm');
  function addToBag(p,opt,engr){
    var key=p.id+'|'+opt+'|'+engr;
    var it=bag.filter(function(x){return x.key===key;})[0];
    if(it) it.qty++; else bag.push({key:key,p:p,opt:opt,engr:engr,qty:1});
    renderBag();
  }
  function unit(it){return it.p.price+extra(it.p,it.opt);}
  function total(){return bag.reduce(function(s,it){return s+unit(it)*it.qty;},0);}
  function renderBag(){
    var n=bag.reduce(function(s,it){return s+it.qty;},0);
    document.getElementById('bagCount').textContent=n;
    emptyEl.hidden=bag.length>0; totalEl.hidden=!bag.length; form.hidden=!bag.length;
    itemsEl.innerHTML=bag.map(function(it,i){
      var o=cleanOpt(it.opt)+(it.engr?' · Ukiran: '+esc(it.engr):'');
      return '<li><img src="'+it.p.img+'" alt=""><div><div class="bi-name">'+esc(it.p.name)+'</div><div class="bi-opt">'+esc(o)+'</div><div class="bi-price">'+rp(unit(it))+'</div></div>'+
        '<div class="bi-right"><div class="qty"><button type="button" data-dec="'+i+'" aria-label="Kurangi">−</button><span>'+it.qty+'</span><button type="button" data-inc="'+i+'" aria-label="Tambah">+</button></div><button type="button" class="rm" data-rm="'+i+'">Hapus</button></div></li>';
    }).join('');
    document.getElementById('bagTotalVal').textContent=rp(total());
  }
  itemsEl.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.dataset.inc!==undefined) bag[+b.dataset.inc].qty++;
    if(b.dataset.dec!==undefined){var it=bag[+b.dataset.dec]; it.qty--; if(it.qty<=0) bag.splice(+b.dataset.dec,1);}
    if(b.dataset.rm!==undefined) bag.splice(+b.dataset.rm,1);
    renderBag();
  });
  renderBag();

  function openDrawer(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');overlay.hidden=false;document.body.style.overflow='hidden';}
  function closeDrawer(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');if(!modal.classList.contains('open')){overlay.hidden=true;document.body.style.overflow='';}}
  document.getElementById('bagBtn').addEventListener('click',openDrawer);
  document.querySelectorAll('[data-close-drawer]').forEach(function(x){x.addEventListener('click',closeDrawer);});

  // mobile nav
  var burger=document.querySelector('.burger'), mnav=document.getElementById('mnav');
  burger.addEventListener('click',function(){var o=mnav.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
  mnav.addEventListener('click',function(){mnav.classList.remove('open');burger.setAttribute('aria-expanded','false');});

  // order -> email preview
  var modal=document.getElementById('emailModal'), mailText='';
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var err=document.getElementById('orderErr');
    var nama=form.nama.value.trim(), email=form.email.value.trim(), kota=form.kota.value.trim(), alamat=form.alamat.value.trim();
    var msg='';
    if(!bag.length) msg='Tas pesanan masih kosong.';
    else if(!nama) msg='Mohon isi nama lengkap.';
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg='Mohon isi alamat email yang valid.';
    else if(!kota||!alamat) msg='Mohon isi kota dan alamat pengiriman.';
    if(msg){err.textContent=msg;err.hidden=false;return;}
    err.hidden=true;
    var d=new Date();
    var no='ARSA-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));
    var tgl=d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
    var data={no:no,tgl:tgl,nama:nama,email:email,telepon:form.telepon.value.trim(),kota:kota,alamat:alamat,catatan:form.catatan.value.trim()};
    buildMail(data);
    closeDrawer();
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); overlay.hidden=false; document.body.style.overflow='hidden';
  });

  function buildMail(d){
    var subject='Pesanan '+d.no+' · ARSA Atelier · '+d.nama;
    var lines=[];
    lines.push('Pesanan Baru – ARSA Atelier');
    lines.push('Nomor Pesanan: '+d.no);
    lines.push('Tanggal: '+d.tgl);
    lines.push('');
    lines.push('Data Pemesan');
    lines.push('Nama: '+d.nama);
    lines.push('Email: '+d.email);
    if(d.telepon) lines.push('Telepon: '+d.telepon);
    lines.push('Kota: '+d.kota);
    lines.push('Alamat: '+d.alamat);
    if(d.catatan) lines.push('Catatan: '+d.catatan);
    lines.push('');
    lines.push('Rincian Pesanan');
    var rows=bag.map(function(it){
      var o=cleanOpt(it.opt)+(it.engr?' · Ukiran: '+it.engr:'');
      lines.push('- '+it.p.name+' ('+o+') × '+it.qty+' = '+rp(unit(it)*it.qty));
      return '<tr><td>'+esc(it.p.name)+'<small>'+esc(o)+'</small></td><td class="r">'+it.qty+'</td><td class="r">'+rp(unit(it)*it.qty)+'</td></tr>';
    }).join('');
    lines.push('Total: '+rp(total()));
    mailText='Kepada: '+STORE_EMAIL+'\nTembusan: '+d.email+'\nSubjek: '+subject+'\n\n'+lines.join('\n');
    document.getElementById('mailPreview').innerHTML=
      '<div class="mail-meta"><div><b>Dari</b><span>ARSA Atelier &lt;'+STORE_EMAIL+'&gt;</span></div><div><b>Kepada</b><span>'+STORE_EMAIL+' (pemilik toko)</span></div><div><b>Tembusan</b><span>'+esc(d.email)+' (pelanggan)</span></div><div><b>Subjek</b><span>'+esc(subject)+'</span></div></div>'+
      '<div class="mail-body"><div class="mail-brand">ARSA ATELIER</div><h3>Terima kasih atas pesanan Anda, '+esc(d.nama.split(' ')[0])+'</h3><div class="mail-no">'+d.no+' · '+d.tgl+'</div>'+
      '<p>Pesanan Anda telah kami terima. Tim atelier akan menghubungi Anda dalam 1×24 jam untuk konfirmasi ketersediaan dan pembayaran.</p>'+
      '<table><thead><tr><th>Karya</th><th class="r">Jml</th><th class="r">Subtotal</th></tr></thead><tbody>'+rows+'<tr class="tot"><td colspan="2">Total</td><td class="r">'+rp(total())+'</td></tr></tbody></table>'+
      '<div class="mail-ship"><b>Pengiriman</b>'+esc(d.nama)+(d.telepon?' · '+esc(d.telepon):'')+'<br>'+esc(d.alamat)+', '+esc(d.kota)+(d.catatan?'<br>Catatan: '+esc(d.catatan):'')+'</div>'+
      '<div class="mail-foot">ARSA Atelier · Jl. Prawirotaman No. 21, Yogyakarta · '+STORE_EMAIL+'</div></div>';
    document.getElementById('mailtoBtn').href='mailto:'+STORE_EMAIL+'?cc='+encodeURIComponent(d.email)+'&subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));
  }
  function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');overlay.hidden=true;document.body.style.overflow='';}
  document.querySelectorAll('[data-close-modal]').forEach(function(x){x.addEventListener('click',closeModal);});
  overlay.addEventListener('click',function(){closeModal();closeDrawer();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeModal();closeDrawer();}});
  var cp=document.getElementById('copyMail');
  cp.addEventListener('click',function(){
    var ok=function(){cp.textContent='Tersalin ✓';setTimeout(function(){cp.textContent='Salin Ringkasan Email';},1800);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(mailText).then(ok,fallback);}else{fallback();}
    function fallback(){var ta=document.createElement('textarea');ta.value=mailText;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);ok();}
  });
})();
