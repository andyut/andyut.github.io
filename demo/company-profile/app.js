(function(){
  "use strict";
  var burger=document.querySelector('.burger'), nav=document.getElementById('mainnav');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});

  // dropdowns (click/tap; hover handled by CSS)
  var dds=document.querySelectorAll('.dd');
  dds.forEach(function(dd){
    var btn=dd.querySelector('.dd-btn');
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      var open=dd.classList.contains('open');
      dds.forEach(function(d){d.classList.remove('open');d.querySelector('.dd-btn').setAttribute('aria-expanded','false');});
      if(!open){dd.classList.add('open');btn.setAttribute('aria-expanded','true');}
    });
  });
  document.addEventListener('click',function(){dds.forEach(function(d){d.classList.remove('open');d.querySelector('.dd-btn').setAttribute('aria-expanded','false');});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){dds.forEach(function(d){d.classList.remove('open');});nav.classList.remove('open');}});

  var units=[
    {name:'Distribusi Energi', img:'img/div1.webp', title:'Distribusi Energi', text:'Pasokan bahan bakar industri, pelumas, dan solusi energi terbarukan untuk pabrik, kawasan industri, dan fasilitas komersial dengan standar keselamatan ketat.',
     specs:[['Kapasitas penyimpanan','48.000 KL'],['Armada tangki','120 unit'],['Cakupan','12 kota'],['Layanan darurat','24/7']]},
    {name:'Logistik & Transportasi', img:'img/div2.webp', title:'Logistik & Transportasi', text:'Transportasi darat dan antarpelabuhan dengan pemantauan armada real-time, cocok untuk kargo industri, kontainer, dan distribusi ritel berskala besar.',
     specs:[['Armada truk','350+ unit'],['Rute reguler','64 rute'],['Pelacakan','GPS real-time'],['Ketepatan kirim','99,2%']]},
    {name:'Pergudangan Terpadu', img:'img/div3.webp', title:'Pergudangan Terpadu', text:'Gudang kering dan cold storage dengan sistem manajemen gudang, layanan fulfillment, dan pengelolaan stok untuk mitra manufaktur maupun distribusi.',
     specs:[['Luas gudang','86.000 m²'],['Kapasitas palet','42.000'],['Cold storage','−25°C s.d. 5°C'],['Sistem','WMS terintegrasi']]},
    {name:'Rekayasa & Konstruksi', img:'img/div4.webp', title:'Rekayasa & Konstruksi', text:'Perancangan dan pembangunan fasilitas industri: depo, gudang, jaringan pipa, dan pembangkit listrik tenaga surya, dari studi kelayakan hingga serah terima.',
     specs:[['Tenaga ahli','180+ insinyur'],['Proyek selesai','240+'],['Standar','ISO 9001 & 45001'],['Layanan','EPC & pemeliharaan']]}
  ];
  var tabs=document.getElementById('bizTabs'), panel=document.getElementById('bizPanel');
  units.forEach(function(u,i){
    var b=document.createElement('button');b.type='button';b.role='tab';b.id='bizTab'+i;
    b.innerHTML='<span class="n">0'+(i+1)+'</span><b>'+u.name+'</b>';
    b.setAttribute('aria-selected',i===0?'true':'false');
    b.addEventListener('click',function(){show(i);});
    b.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();var n=(i+1)%units.length;show(n);tabs.children[n].focus();}
      if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();var p=(i-1+units.length)%units.length;show(p);tabs.children[p].focus();}
    });
    tabs.appendChild(b);
  });
  function show(i){
    var u=units[i];
    Array.prototype.forEach.call(tabs.children,function(b,j){b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1;});
    panel.setAttribute('aria-labelledby','bizTab'+i);
    panel.innerHTML='<div class="biz-img"><img src="'+u.img+'" width="1100" height="825" alt="'+u.title+'"></div>'+
      '<div class="biz-body"><h3>'+u.title+'</h3><p>'+u.text+'</p><dl class="specs">'+
      u.specs.map(function(s){return '<div><dt>'+s[0]+'</dt><dd>'+s[1]+'</dd></div>';}).join('')+
      '</dl><a class="btn navy" href="#kontak" data-unit="'+u.name+'">Minta Penawaran Unit Ini</a></div>';
    var a=panel.querySelector('[data-unit]');
    a.addEventListener('click',function(){selUnit(u.name);});
  }
  var unitSel=document.querySelector('#b2bForm select[name=unit]');
  function selUnit(n){Array.prototype.forEach.call(unitSel.options,function(o){if(o.textContent===n)unitSel.value=o.value;});}
  show(0);

  document.querySelectorAll('[data-tab]').forEach(function(a){
    a.addEventListener('click',function(){show(+a.dataset.tab);nav.classList.remove('open');dds.forEach(function(d){d.classList.remove('open');});});
  });
  nav.addEventListener('click',function(e){if(e.target.closest('a')&&!e.target.closest('.dd-menu a')){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

  // B2B form simulation
  var form=document.getElementById('b2bForm'), done=document.getElementById('b2bDone'), err=document.getElementById('b2bErr');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var nama=form.nama.value.trim(), pt=form.perusahaan.value.trim(), email=form.email.value.trim();
    var msg='';
    if(!nama||!pt) msg='Mohon isi nama lengkap dan nama perusahaan.';
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg='Mohon isi email perusahaan yang valid.';
    else if(!form.setuju.checked) msg='Mohon centang persetujuan penggunaan data.';
    if(msg){err.textContent=msg;err.hidden=false;return;}
    err.hidden=true;
    var d=new Date();
    document.getElementById('dNama').textContent=nama;
    document.getElementById('dPt').textContent=pt;
    document.getElementById('dEmail').textContent=email;
    document.getElementById('dUnit').textContent=unitSel.value;
    document.getElementById('dTiket').textContent='NGE-'+d.getFullYear()+'-'+String(Math.floor(10000+Math.random()*90000));
    form.hidden=true;done.hidden=false;done.focus();
  });
  document.getElementById('b2bAgain').addEventListener('click',function(){form.reset();done.hidden=true;form.hidden=false;form.nama.focus();});
})();
