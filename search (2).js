
(function(){
  var data = window.__INDEX__ || [];
  var q = document.getElementById('q'), box = document.getElementById('res');
  if(!q || !box) return;
  function norm(s){
    return (s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'')
      .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
      .replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-1632);})
      .replace(/\s+/g,' ').trim().toLowerCase();
  }
  var idx = data.map(function(o){ return {n:o.n, p:o.p, a:o.a, k:norm(o.n)}; });
  var names = {};
  idx.forEach(function(o){ names[o.p] = o.p; });
  function branchLabel(p){
    var m = {'index':'الرئيسية','yusuf':'آل يوسف فقير','faraj':'آل فراج فقير','fawaz':'آل فواز فقير','ahmed':'آل أحمد فقير','mahran':'آل مهران فقير','original':'النص الأصلي'};
    return m[p] || p;
  }
  function run(){
    var v = norm(q.value);
    if(v.length < 2){ box.className=''; box.innerHTML=''; return; }
    var hits = idx.filter(function(o){ return o.k.indexOf(v) !== -1; }).slice(0,40);
    if(!hits.length){ box.innerHTML = '<div class="empty">لا يوجد اسم مطابق</div>'; box.className='show'; return; }
    box.innerHTML = hits.map(function(o){
      return '<a href="'+o.p+'.html#'+o.a+'"><span>'+o.n+'</span><span class="br">'+branchLabel(o.p)+'</span></a>';
    }).join('');
    box.className = 'show';
  }
  q.addEventListener('input', run);
  q.addEventListener('focus', run);
  document.addEventListener('click', function(e){ if(!box.contains(e.target) && e.target!==q){ box.className=''; } });
  q.addEventListener('keydown', function(e){
    if(e.key==='Escape'){ q.value=''; box.className=''; q.blur(); }
    if(e.key==='Enter'){ var a=box.querySelector('a'); if(a) location.href=a.getAttribute('href'); }
  });
  // highlight the searched name on the target page
  if(location.hash){
    var el = document.getElementById(location.hash.slice(1));
    if(el){ el.style.background='#fff6d6'; el.scrollIntoView({block:'center'}); }
  }
})();
