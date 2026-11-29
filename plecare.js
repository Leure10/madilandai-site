/* 29 nov (aprobat de L.): plecarea de pe pagina unei carti spre o incapere, cu aceeasi lumina ca intre categorii.
   Pagina cartii se apropie putin si se topeste in lumina calda; incaperea de destinatie isi face singura sosirea (film.js, mod "link"). */
(function(){
  var ROOMS={'':1,'index.html':1,'planners.html':1,'coloring.html':1,'journals.html':1,'trading.html':1,'puzzles.html':1,'novels.html':1};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(max-width:900px)').matches||!window.WebGL2RenderingContext) return;
  var fog=document.createElement('div'), busy=false;
  fog.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#F4EEE3;opacity:0;pointer-events:none;transition:opacity .75s cubic-bezier(.45,0,.25,1)';
  addEventListener('click',function(e){
    if(busy||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a||a.target==='_blank') return;
    var u=new URL(a.href,location.href); if(u.origin!==location.origin||u.hash) return;
    if(!(u.pathname.split('/').pop() in ROOMS)) return;
    e.preventDefault(); busy=true; document.body.appendChild(fog);
    var b=document.body; b.style.transformOrigin='50% '+(scrollY+innerHeight*.45)+'px'; b.style.transition='transform .85s cubic-bezier(.45,0,.25,1)'; document.documentElement.style.overflow='hidden';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ fog.style.opacity=1; b.style.transform='scale(1.06)'; }); });
    setTimeout(function(){ try{ sessionStorage.setItem('film',Date.now()); }catch(x){} location.href=u.href; },780);
  });
  addEventListener('pageshow',function(e){ if(e.persisted){ busy=false; fog.remove(); document.body.style.transform=''; document.documentElement.style.overflow=''; } });
})();
