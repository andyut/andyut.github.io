(function(){
  "use strict";
  // mobile nav
  var burger=document.querySelector('.burger'), nav=document.getElementById('nav');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
  nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});

  // case studies
  var cases=[
    {tab:'Kedai Kopi', tag:'F&B · 4 cabang', img:'img/case1.webp', title:'Jaringan kedai kopi: dari pemilik yang serba urus ke manajer yang mandiri',
     text:'Pemilik menghabiskan 10 jam sehari untuk urusan operasional empat cabang. Kami menyusun struktur peran, SOP pembukaan dan penutupan, serta laporan harian sederhana.',
     metrics:[['Jam kerja pemilik per hari','11 jam','4 jam'],['Laporan cabang terlambat','68%','5%'],['Omzet per cabang (6 bulan)','Rp142 jt','Rp181 jt']],
     durasi:'3 bulan', layanan:'Pendampingan Strategi 90 Hari'},
    {tab:'Brand Fashion', tag:'Retail · online & offline', img:'img/case2.webp', title:'Brand fashion lokal: merapikan stok dan margin sebelum ekspansi',
     text:'Penjualan tumbuh, tetapi margin terus turun karena diskon tidak terkontrol dan stok menumpuk di ukuran tertentu. Kami menata perencanaan stok dan kebijakan promo.',
     metrics:[['Margin kotor','31%','43%'],['Stok tidak bergerak','27%','9%'],['Waktu hitung stok bulanan','3 hari','4 jam']],
     durasi:'90 hari', layanan:'Pendampingan Strategi 90 Hari'},
    {tab:'Restoran Keluarga', tag:'F&B · 2 outlet', img:'img/case3.webp', title:'Restoran keluarga: menyelaraskan supervisor dua outlet',
     text:'Dua outlet berjalan dengan standar berbeda. Lewat workshop dan pendampingan singkat, supervisor menyepakati standar layanan dan target bersama.',
     metrics:[['Keluhan pelanggan per bulan','46','17'],['Turnover karyawan (tahunan)','38%','14%'],['Skor kepuasan tamu','3,9','4,6']],
     durasi:'6 minggu', layanan:'Workshop Tim & Kepemimpinan'}
  ];
  var tabs=document.getElementById('caseTabs'), panel=document.getElementById('casePanel');
  cases.forEach(function(c,i){
    var b=document.createElement('button');b.type='button';b.role='tab';b.textContent=c.tab;b.id='caseTab'+i;b.setAttribute('aria-selected',i===0?'true':'false');
    b.addEventListener('click',function(){show(i);});
    tabs.appendChild(b);
  });
  function show(i){
    var c=cases[i];
    Array.prototype.forEach.call(tabs.children,function(b,j){b.setAttribute('aria-selected',j===i?'true':'false');});
    panel.setAttribute('aria-labelledby','caseTab'+i);
    panel.innerHTML='<figure class="case-img"><img src="'+c.img+'" width="1000" height="750" alt="'+c.title.replace(/"/g,'&quot;')+'"><figcaption>Kasus 0'+(i+1)+'</figcaption></figure>'+
      '<div class="case-body"><h3>'+c.title+'</h3><p>'+c.text+'</p><div class="metrics">'+
      c.metrics.map(function(m){return '<div class="metric"><span class="m-label">'+m[0]+'</span><span class="before">'+m[1]+'</span><span class="arrow" aria-label="menjadi">→</span><span class="after">'+m[2]+'</span></div>';}).join('')+
      '</div><div class="case-foot"><span>Durasi: <b>'+c.durasi+'</b></span><span>Layanan: <b>'+c.layanan+'</b></span><span>Industri: <b>'+c.tag+'</b></span></div></div>';
  }
  show(0);

  // service links preselect
  var sel=document.getElementById('svcSelect');
  document.querySelectorAll('[data-service]').forEach(function(a){a.addEventListener('click',function(){
    Array.prototype.forEach.call(sel.options,function(o){if(o.textContent.replace(/&amp;/g,'&')===a.dataset.service)sel.value=o.value;});
  });});

  // consult form simulation
  var form=document.getElementById('consultForm'), done=document.getElementById('formDone'), err=document.getElementById('formErr');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var nama=form.nama.value.trim(), email=form.email.value.trim();
    if(!nama){err.textContent='Mohon isi nama lengkap.';err.hidden=false;form.nama.focus();return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Mohon isi alamat email yang valid.';err.hidden=false;form.email.focus();return;}
    err.hidden=true;
    document.getElementById('doneName').textContent=nama.split(' ')[0];
    document.getElementById('doneSvc').textContent=sel.value;
    document.getElementById('doneEmail').textContent=email;
    var d=new Date();
    document.getElementById('doneRef').textContent='RP-'+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));
    form.hidden=true;done.hidden=false;done.focus();
  });
  document.getElementById('formAgain').addEventListener('click',function(){form.reset();done.hidden=true;form.hidden=false;form.nama.focus();});
})();
