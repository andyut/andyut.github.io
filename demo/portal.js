(function(){
  var pills=[].slice.call(document.querySelectorAll('.pill'));
  var cards=[].slice.call(document.querySelectorAll('#grid .card'));
  var count=document.getElementById('count');
  var names={all:'demo mockup',branding:'demo Branding & Korporat',toko:'demo Toko Online',jasa:'demo Jasa & Studio'};
  function apply(f,push){
    var n=0;
    cards.forEach(function(c){var show=f==='all'||c.dataset.cat===f;c.hidden=!show;if(show)n++;});
    pills.forEach(function(p){var on=p.dataset.filter===f;p.classList.toggle('on',on);p.setAttribute('aria-pressed',on?'true':'false');});
    count.textContent='Menampilkan '+n+' '+names[f];
    if(push&&history.replaceState){history.replaceState(null,'',f==='all'?location.pathname:location.pathname+'?kategori='+f);}
  }
  pills.forEach(function(p){p.addEventListener('click',function(){apply(p.dataset.filter,true);});});
  var q=new URLSearchParams(location.search).get('kategori');
  apply(q&&names[q]?q:'all',false);
})();
