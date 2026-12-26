/* 26 dec 2026: raftul anilor de pe Planners. Se vede o singura camera (2027, 2028 sau Any year); firul de dedesubt arata unde e ziua
   vizitatorului. Fara JS se vad toate camerele, una sub alta. Pentru probe: ?t=2027-09-15T10:00 (ca la ora.js).
   Ruleaza imediat dupa raft, inainte de camere, ca sa nu clipeasca pagina. */
(function(){
var S=document.getElementById('books'), T=document.getElementById('thread'), Y=[].slice.call(document.querySelectorAll('.years .yr')); if(!S||!T||!Y.length) return;
var q=new URLSearchParams(location.search).get('t'), d=q?new Date(q):new Date(); if(isNaN(d)) d=new Date();
var from=+T.dataset.from, to=+T.dataset.to, full=T.dataset.full.split(','), an=d.getFullYear();
var A=new Date(from-1,11,1), Z=new Date(to+1,0,1), pct=function(x){ return Math.max(0,Math.min(100,(x-A)/(Z-A)*100)); };
var azi=new Date(an,d.getMonth(),d.getDate()), zile=function(x){ return Math.round((x-azi)/864e5); };
var data=function(x,y){ return x.toLocaleDateString('en-US',y?{weekday:'long',month:'long',day:'numeric',year:'numeric'}:{weekday:'long',month:'long',day:'numeric'}); };
/* anul deschis la intrare: cel curent, iar din septembrie cel urmator; doar daca are carti */
function implicit(){ var v=d.getMonth()>=8?an+1:an; return [v,an,an+1].map(String).filter(function(x){ return full.indexOf(x)>=0; })[0]||'undated'; }
/* #planners-2028, #p28-beauty, #und-beauty -> camera lor */
function dinAdresa(h){ var m=/^#(?:planners-(\d{4}|undated)|p(\d\d)-\w+|(und)-\w+)$/.exec(h||''); if(!m) return ''; var y=m[1]||(m[2]?'20'+m[2]:'undated'); return Y.some(function(a){return a.dataset.y===y;})?y:''; }
function spune(y){
  if(y==='undated') return 'Start on '+data(azi)+', or on any day after it.';
  y=+y; var n=zile(new Date(y,0,1)), r=zile(new Date(y+1,0,1)), bis=new Date(y,1,29).getMonth()===1;
  if(n>0) return 'Page one is '+data(new Date(y,0,1))+(bis?'. A leap year, so there is one more day to fill.':'.');
  if(r>0) return r===1?'One day of '+y+' is left.':r+' days of '+y+' are still ahead, today included.';
  return y+' is written. Keep it on the shelf.';
}
var acum='', raft='';
function alege(y,viu){
  if(y!==acum){ acum=y; S.dataset.y=y;
    Y.forEach(function(a){ if(a.dataset.y===y) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
    var a=y==='undated'?pct(azi):pct(new Date(+y,0,1)), b=y==='undated'?100:pct(new Date(+y+1,0,1)), l=T.querySelector('.lit');
    l.style.left=a+'%'; l.style.width=(b-a)+'%'; T.dataset.sel=y;
    document.getElementById('thread-say').textContent=spune(y);
    if(viu){ S.classList.remove('settle'); void S.offsetWidth; S.classList.add('settle'); } }
  document.querySelectorAll('.subnav a').forEach(function(a){ if(raft&&a.dataset.t===raft) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
}
T.querySelector('.now').style.left=pct(azi)+'%'; T.querySelector('.now').hidden=azi<A||azi>=Z;
T.querySelectorAll('.y').forEach(function(s){ s.style.left=pct(new Date(+s.dataset.y,0,1))+'%'; });
T.hidden=false; S.classList.add('byyear');
var tinta=function(h){ var m=/^#(?:p\d\d|und)-(\w+)$/.exec(h||''); if(m) raft=m[1]; };
tinta(location.hash); alege(dinAdresa(location.hash)||implicit());
/* clic pe un an din raft: camera se schimba pe loc, fara salt; meseria aleasa inainte ramane marcata si se deschide in noul an */
Y.forEach(function(a){ a.addEventListener('click',function(e){ if(e.metaKey||e.ctrlKey||e.shiftKey||e.button) return; e.preventDefault();
  var y=a.dataset.y, p=y==='undated'?'und':'p'+y.slice(2), s=raft&&y!==acum&&document.getElementById(p+'-'+raft), h=s?'#'+s.id:'#planners-'+y;
  if(location.hash!==h) history.pushState(null,'',h); alege(y,true);
  if(s) s.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }); });
/* orice alt link intern (cuprins, rafturi, "Undated" de langa un raft): camera se deschide INAINTE de derularea browserului */
document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a||a.classList.contains('yr')||e.metaKey||e.ctrlKey||e.shiftKey) return;
  var h=a.getAttribute('href'), y=dinAdresa(h); if(y){ tinta(h); alege(y,true); } });
function dinIstoric(){ var y=dinAdresa(location.hash); raft=''; tinta(location.hash); alege(y||implicit()); return y; }
addEventListener('popstate',dinIstoric); addEventListener('hashchange',dinIstoric);
/* intrare directa pe #p27-beauty: sectiunile vin dupa acest script, deci derularea se face cand pagina e gata */
if(dinAdresa(location.hash)) addEventListener('DOMContentLoaded',function(){ var s=document.getElementById(location.hash.slice(1)); if(s) s.scrollIntoView({block:'start',behavior:'auto'}); });
document.addEventListener('DOMContentLoaded',function(){ alege(acum);
  /* langa raftul gol sta chiar Mr. Madi; cel din colt se da la o parte cat timp raftul e pe ecran */
  var g=document.querySelector('.bare'); if(g&&window.IntersectionObserver) new IntersectionObserver(function(e){ document.body.classList.toggle('madi-acasa',e[0].isIntersecting); },{rootMargin:'-60px 0px'}).observe(g); });
})();
