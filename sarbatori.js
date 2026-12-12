/* Intro de sarbatori (12 dec 2026, varianta C aleasa de L.).
   Apare pe prima pagina, o data pe tab (sessionStorage "holidayIntro"), pana la PANA.
   "Enter the site" / Esc il inchid si lasa vizitatorul pe prima pagina.
   Nu apare pentru teste automate (navigator.webdriver) si nici cu #nointro in adresa. */
(function(){
  var PANA = new Date('2027-01-07T00:00:00');
  try{
    if (new Date() >= PANA || navigator.webdriver || /nointro/.test(location.hash)) return;
    if (sessionStorage.getItem('holidayIntro')) return;
  }catch(e){ return; }
  var mic = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style');
  st.textContent =
'#hx{position:fixed;inset:0;z-index:2147483000;background:#dfe7ee;color:#26323A;font-family:"Familjen Grotesk",system-ui,sans-serif;overflow:hidden;transition:opacity .7s ease,visibility .7s}'+
'#hx.gata{opacity:0;visibility:hidden}#hx:focus{outline:none}'+
'#hx .sc{position:absolute;inset:0}#hx .sc img{width:100%;height:100%;object-fit:cover;object-position:62% 50%;transform:scale(1.04);animation:hxz 2.6s cubic-bezier(.2,.7,.2,1) forwards}'+
'@keyframes hxz{to{transform:scale(1)}}'+
'#hx .vl{position:absolute;inset:0;background:linear-gradient(90deg,rgba(248,250,252,.84) 0%,rgba(248,250,252,.6) 30%,rgba(248,250,252,0) 56%)}'+
'#hx canvas,#hx svg.gl{position:absolute;inset:0;pointer-events:none}'+
'#hx .sg{position:absolute;top:28px;left:7vw;display:flex;align-items:center;gap:12px;z-index:3}#hx .sg img{height:46px;width:auto}#hx .sg span{font-size:15px;font-weight:600}'+
'#hx .tx{position:relative;z-index:4;height:100%;display:flex;flex-direction:column;justify-content:center;padding:10vh 0 0 7vw;max-width:48rem}'+
'#hx .sp{font-size:15px;color:#0E7C76;font-weight:600;letter-spacing:.03em;margin:0 0 18px}'+
'#hx h2{font-family:Newsreader,serif;font-weight:300;line-height:.95;letter-spacing:-.012em;font-size:clamp(60px,8vw,128px);margin:0}#hx h2 em{font-style:italic;color:#B96F0E}'+
'#hx .ld{margin:24px 0 0;font-size:clamp(16px,1.35vw,20px);line-height:1.55;max-width:28rem;color:#3A4750}'+
'#hx button{margin-top:38px;align-self:flex-start;display:inline-flex;align-items:center;gap:12px;background:#F2A33A;color:#2a1a05;border:0;cursor:pointer;font:600 17px "Familjen Grotesk",system-ui,sans-serif;padding:17px 30px;border-radius:999px;box-shadow:0 10px 30px rgba(196,120,20,.32),inset 0 1px 0 rgba(255,255,255,.45);transition:transform .25s,box-shadow .25s}'+
'#hx button:hover,#hx button:focus-visible{transform:translateY(-2px);box-shadow:0 14px 40px rgba(196,120,20,.45),inset 0 1px 0 rgba(255,255,255,.45)}#hx button:focus-visible{outline:2px solid #26323A;outline-offset:4px}'+
'#hx button svg{transition:transform .25s}#hx button:hover svg{transform:translateX(4px)}'+
'#hx .an>*{opacity:0;animation:hxa 1.1s forwards}#hx .an>*:nth-child(1){animation-delay:.6s}#hx .an>*:nth-child(2){animation-delay:.8s}#hx .an>*:nth-child(3){animation-delay:1.05s}#hx .an>*:nth-child(4){animation-delay:1.3s}'+
'#hx svg.gl{z-index:3;opacity:0;animation:hxa 1.2s .2s forwards}'+
'@keyframes hxa{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@keyframes hxl{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}'+
'@media (max-width:760px){#hx{background:linear-gradient(180deg,#eef3f7,#dfe8ef)}#hx .sc{inset:auto 0 0 0;height:58%}#hx .sc img{object-position:71% 70%;transform:none;animation:none}'+
'#hx .sc:before{content:"";position:absolute;inset:0 0 auto 0;height:34%;background:linear-gradient(180deg,#e7eef4,rgba(231,238,244,0));z-index:1}#hx .vl{display:none}'+
'#hx .tx{justify-content:flex-start;padding:112px 24px 0;max-width:none}#hx .sg{left:24px;top:22px}#hx h2{font-size:64px}#hx button{margin-top:26px}}'+
'@media (prefers-reduced-motion:reduce){#hx *{animation-duration:.01s!important;animation-delay:0s!important}}'+
'html.hxon,html.hxon body{overflow:hidden}';
  document.head.appendChild(st);

  var d = document.createElement('div');
  d.id = 'hx'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-labelledby','hxt');
  d.innerHTML =
'<div class="sc"><img src="sarbatori/scena-2400.webp" srcset="sarbatori/scena-1400.webp 1400w, sarbatori/scena-2400.webp 2400w" sizes="100vw" alt="A smiling snowman in a turquoise hat and scarf waving beside a decorated Christmas tree on a bright snowy day"></div>'+
'<div class="vl"></div><canvas aria-hidden="true"></canvas><svg class="gl" aria-hidden="true"></svg>'+
'<div class="sg"><img src="img/logo_sm.webp" alt="" width="243" height="288"><span>Madiland AI</span></div>'+
'<div class="tx an"><p class="sp">Madiland AI · madilandai.com</p><h2 id="hxt">Happy <em>Holidays</em></h2>'+
'<p class="ld">Cozy wishes from all of us. May the new year bring you calm mornings, kind people and stories worth writing down.</p>'+
'<button type="button">Enter the site <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>';
  document.body.appendChild(d);
  document.documentElement.classList.add('hxon');
  var btn = d.querySelector('button'), prev = document.activeElement;
  d.tabIndex=-1; setTimeout(function(){ try{ d.focus({preventScroll:true}); }catch(e){} }, 50);

  /* globuri atarnate */
  var NS='http://www.w3.org/2000/svg', S=d.querySelector('svg.gl');
  var PAL=[['#9FEFE7','#13A39B','#0A5E5A'],['#FFF1C9','#E2B04A','#8E6418'],['#FFFFFF','#E9EEF1','#A9B5BC'],['#FFD7A1','#F2A33A','#9A5A0C']];
  function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||S).appendChild(e);return e}
  var defs=el('defs',{});
  PAL.forEach(function(p,i){var g=el('radialGradient',{id:'hxb'+i,cx:'.35',cy:'.3',r:'.85'},defs);[[0,p[0]],[.45,p[1]],[1,p[2]]].forEach(function(s){el('stop',{offset:s[0],'stop-color':s[1]},g)})});
  function glob(p,x,y,r,c){el('circle',{cx:x,cy:y+r,r:r,fill:'url(#hxb'+c+')'},p);el('rect',{x:x-r*.32,y:y-r*.12,width:r*.64,height:r*.36,rx:r*.1,fill:'#C9A24B'},p);
    el('ellipse',{cx:x-r*.35,cy:y+r*.6,rx:r*.22,ry:r*.13,fill:'rgba(255,255,255,.55)',transform:'rotate(-30 '+(x-r*.35)+' '+(y+r*.6)+')'},p)}
  function des(){
    while(S.childNodes.length>1)S.removeChild(S.lastChild);
    var W=innerWidth,H=innerHeight,mob=W<760;S.setAttribute('viewBox','0 0 '+W+' '+H);
    var xs=mob?[.5,.64,.78,.92]:[.22,.3,.38,.46,.54],ls=mob?[28,52,20,60]:[52,104,34,120,70],rs=mob?[11,14,10,15]:[18,24,15,27,20],cs=[0,1,3,0,2];
    xs.forEach(function(f,i){var x=W*f,g=el('g',{});el('line',{x1:x,y1:0,x2:x,y2:ls[i],stroke:'#C9A24B','stroke-width':1.3},g);glob(g,x,ls[i],rs[i],cs[i]);
      if(!mic){g.style.transformOrigin=x+'px 0px';g.style.animation='hxl '+(4+i*.6)+'s ease-in-out '+(-i*.9)+'s infinite alternate'}});
  }
  des(); addEventListener('resize',des);

  /* zapada fina si rara, legata de ceas */
  var rafId=0;
  if(!mic){ var c=d.querySelector('canvas'),x=c.getContext('2d'),W,H,dp=Math.min(devicePixelRatio||1,2),f=[],N=60,t0=performance.now();
    var m=function(){W=innerWidth;H=innerHeight;c.width=W*dp;c.height=H*dp;x.setTransform(dp,0,0,dp,0,0)};m();addEventListener('resize',m);
    for(var i=0;i<N;i++)f.push({x:Math.random(),y:Math.random(),r:.7+Math.random()*1.7,v:10+Math.random()*16,a:Math.random()*6.28,o:.55+Math.random()*.4});
    var p=function(t){var s=Math.min((t-t0)/1000,.05);t0=t;x.clearRect(0,0,W,H);x.fillStyle='#fff';x.shadowColor='rgba(120,140,160,.5)';x.shadowBlur=2;
      for(var i=0;i<N;i++){var k=f[i];k.y+=k.v*s/H;k.a+=s*.6;if(k.y>1.02){k.y=-.02;k.x=Math.random()}x.globalAlpha=k.o;x.beginPath();x.arc(k.x*W+Math.sin(k.a)*12,k.y*H,k.r,0,6.28);x.fill()}
      rafId=requestAnimationFrame(p)};rafId=requestAnimationFrame(p); }

  function inchide(){
    try{ sessionStorage.setItem('holidayIntro','1'); }catch(e){}
    d.classList.add('gata'); document.documentElement.classList.remove('hxon');
    removeEventListener('keydown',tasta,true);
    setTimeout(function(){ cancelAnimationFrame(rafId); removeEventListener('resize',des); d.remove(); st.remove(); try{ (prev&&prev.focus?prev:document.body).focus({preventScroll:true}); }catch(e){} }, mic?0:750);
  }
  function tasta(e){ if(e.key==='Escape'){ e.preventDefault(); inchide(); } else if(e.key==='Tab'){ e.preventDefault(); btn.focus(); } }
  btn.addEventListener('click',inchide);
  addEventListener('keydown',tasta,true);
})();
