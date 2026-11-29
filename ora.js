/* Coloana din stanga stie ziua si ora vizitatorului (29 nov 2026). Fara JS ramane textul scris in pagina.
   Pentru probe: ?t=2026-12-04T20:40 in adresa simuleaza alta zi si ora. */
(function(){
var box=document.querySelector('.copy[data-ora]'); if(!box) return;
var q=new URLSearchParams(location.search).get('t'), d=q?new Date(q):new Date(); if(isNaN(d)) d=new Date();
var k=box.getAttribute('data-ora'), $=function(i){return document.getElementById(i);};
var h=d.getHours()+d.getMinutes()/60, wd=d.getDay(), D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][wd], we=wd===0||wd===6;
var part=h>=22||h<5?'night':h<11?'morning':h<17?'day':'evening';
function zile(y,m,z){ return Math.round((new Date(y,m,z)-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5); }
function pune(w,l,t){ if(w&&$('ora-w')){ $('ora-w').textContent=w; if($('ora-l')) $('ora-l').textContent=l||''; } if(t&&$('ora-t')){ $('ora-t').textContent=t+' '; var p=$('ora-t').parentNode; if(p&&p.classList) p.classList.toggle('nocap',/^\s*\d/.test(t)); } }
function inZile(n,ce){ return n===0?ce+' is today.':n===1?ce+' is tomorrow.':ce+' is in '+n+' days.'; }
function paste(y){ var a=y%19,b=Math.floor(y/100),c=y%100,e=Math.floor(b/4),f=b%4,g=Math.floor((8*b+13)/25),i=(19*a+b-e-g+15)%30,j=Math.floor(c/4),l=c%4,m=(32+2*f+2*j-i-l)%7,n=Math.floor((a+11*i+19*m)/433),lu=Math.floor((i+m-7*n+90)/25); return [lu-1,(i+m-7*n+33*lu+19)%32]; }
/* anul agendelor: citit din catalog (data-ani, pus de gen_categorii.py), nu scris de mana.
   In primele 90 de zile ale unui an cu agende ramane anul curent; altfel anul urmator, daca are agende; altfel nimic. */
var ANI=(box.getAttribute('data-ani')||'').split(',').map(Number), yy=d.getFullYear(), zAn=-zile(yy,0,1);
var AN=ANI.indexOf(yy)>=0&&zAn<90?yy:ANI.indexOf(yy+1)>=0?yy+1:0;
/* zilele in care bursa din New York e inchisa (1) sau inchide la 13:00 (2), socotite din reguli, pentru orice an */
function bursa(y,mo,z){ var w=new Date(y,mo,z).getDay(); if(w===0||w===6) return 1;
  var nth=function(m,k,n){ var f=new Date(y,m,1).getDay(); return 1+(k-f+7)%7+7*(n-1); }, last=function(m,k){ var e=new Date(y,m+1,0); return e.getDate()-(e.getDay()-k+7)%7; };
  var fix=function(m,q){ var x=new Date(y,m,q).getDay(); return mo===m&&(z===q&&x>0&&x<6||x===6&&z===q-1&&q>1||x===0&&z===q+1); };
  var p=paste(y), vm=new Date(y,p[0],p[1]-2);
  if(fix(0,1)||fix(5,19)||fix(6,4)||fix(11,25)) return 1;
  if(mo===11&&z===31&&w===5) return 0;                       /* Anul Nou cazut sambata nu se muta pe vineri */
  if(mo===0&&z===nth(0,1,3)||mo===1&&z===nth(1,1,3)||mo===4&&z===last(4,1)||mo===8&&z===nth(8,1,1)||mo===10&&z===nth(10,4,4)) return 1;
  if(mo===vm.getMonth()&&z===vm.getDate()) return 1;
  if(mo===10&&z===nth(10,4,4)+1||mo===11&&z===24||mo===6&&z===3) return 2;
  return 0; }
var nAn=AN?zile(AN,0,1):-1;
/* dupa 1 ianuarie, in primele 90 de zile: cate zile are anul si cate au ramas nescrise (L., 29 nov) */
var trecute=-nAn, ramase=zile(AN+1,0,1), dupa=AN===yy&&trecute>=0&&trecute<90;
var vechi=trecute===0?AN+' begins today':AN+' is '+trecute+' day'+(trecute===1?'':'s')+' old';

if(k==='home'){
  var S={
   plan:['The day is still blank.','Our planners give every appointment a line of its own.','planners'],
   week:['Tomorrow has a shape if you give it one.','A planner page for Monday, before Monday arrives.','planners'],
   trade:['Somewhere, a market is open.','The trade goes on paper first.','trading'],
   write:['A good hour to write to each other.','Journals a parent and a child pass back and forth.','journals'],
   color:['Small hands, nothing planned.','Coloring stories where every page is the next part.','coloring'],
   murder:['A good hour for a quiet mystery.','A village, a puzzle, and clues hidden in word searches.','puzzles'],
   late:['One more chapter, then.','A culinary mystery, best with a kitchen light left on.','novels']}, w, c;
  if(part==='night'){ w=h<5?'Still up.':'Late on a '+D+'.'; c='late'; }
  else if(part==='morning'){ w=D+' morning.'; c=we?'color':'plan'; }
  else if(part==='day'){ w=h<12?D+', nearly noon.':D+' afternoon.'; c=we?'color':bursa(yy,d.getMonth(),d.getDate())===1?'plan':'trade'; }
  else{ w=D+' evening.'; c=wd===0?'week':(wd>=5?'murder':'write'); }
  pune(w,S[c][0]); if($('ora-why')) $('ora-why').textContent=S[c][1];
  if($('ora-imp')&&dupa) $('ora-imp').innerHTML=vechi+'; <a href="planners.html">'+ramase+' days are still unwritten</a>. Amazon prints each copy when you order it.';
  else if($('ora-imp')&&nAn>0&&nAn<=75) $('ora-imp').innerHTML=AN+' begins '+(nAn===1?'tomorrow':'in '+nAn+' days')+'; <a href="planners.html">the dated planners are ready</a>. Amazon prints each copy when you order it.';
}
else if(k==='planners'){
  if(nAn>0&&nAn<=120) pune(AN+' begins '+(nAn===1?'tomorrow.':'in '+nAn+' days.'),'','Time enough to give the year a shape.');
  else if(dupa) pune(vechi+'.','',ramase+' pages are still blank.');
  else if(!we&&part==='morning') pune(D+' morning.','The day is still blank.');
  else if(wd===0&&part==='evening') pune('Sunday evening.','Tomorrow has a shape if you give it one.');
}
else if(k==='coloring'){
  var y=d.getFullYear(), p0=paste(y), p1=paste(y+1), F=[['Christmas',zile(y,11,25)],['Halloween',zile(y,9,31)],['Easter',zile(y,p0[0],p0[1])],['Easter',zile(y+1,p1[0],p1[1])]].filter(function(x){return x[1]>=0&&x[1]<=45;}).sort(function(x,z){return x[1]-z[1];})[0];
  if(F) pune(inZile(F[1],F[0]),'','There is a coloring story for that.');
  else if(we&&h>=7&&h<17) pune(D+(h<12?' morning.':' afternoon.'),'Small hands, nothing planned.');
  else if(h>=19&&h<21.5) pune('Nearly bedtime.','One page, then lights out.');
}
else if(k==='journals'){
  if(part==='evening') pune(D+' evening.','A good hour to write to each other.');
  else if(part==='morning') pune(D+' morning.','Leave a question on the kitchen table.');
}
else if(k==='puzzles'){
  if(part==='evening') pune(D+' evening.','A good hour for a quiet murder.');
  else if(part==='night') pune(h<5?'Still up.':'Late on a '+D+'.','The village is asleep. Mostly.');
  else if(part==='morning') pune(D+' morning.','Tea first, then the body.');
}
else if(k==='novels'){
  if(part==='night') pune(h<5?'Still up.':'Late on a '+D+'.','One more chapter, then.');
  else if(part==='evening') pune(D+' evening.','Dinner is served. So is a murder.');
}
else if(k==='trading'){
  try{
   /* ora si data din New York, socotite din ceasul vizitatorului; sarbatorile bursei vin din bursa() */
   var P={}; new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(d).forEach(function(x){P[x.type]=x.value;});
   var m=(+P.hour)*60+(+P.minute), O=570, ny=new Date(+P.year,+P.month-1,+P.day);
   var st=function(n){ var x=new Date(ny.getFullYear(),ny.getMonth(),ny.getDate()+n); return [bursa(x.getFullYear(),x.getMonth(),x.getDate()),x]; };
   var azi=st(0)[0], C=azi===2?780:960, urm=1; while(st(urm)[0]===1&&urm<10) urm++;
   var inchis=azi===1||m>=C&&urm>1, ZI=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][st(urm)[1].getDay()];
   var cat=function(x){var a=Math.floor(x/60),b=x%60;return ((a?a+' h ':'')+(b||!a?b+' min':'')).trim();};
   /* inchisa azi, deschide maine, iar la vizitator e deja ziua aceea: numaram pana la deschidere */
   var maine=st(1)[1], dejaMaine=azi===1&&urm===1&&d.getDate()===maine.getDate();
   if(dejaMaine) pune('New York opens in '+cat(1440-m+O)+'.','','Enough time to write the plan before the bell.');
   else if(inchis) pune('New York is closed until '+ZI+'.','','Quiet days are when a journal earns its keep: read the week back.');
   else if(m<O) pune('New York opens in '+cat(O-m)+'.','','Enough time to write the plan before the bell.');
   else if(m<C) pune('New York closes in '+cat(C-m)+'.','',azi===2?'A short session today: the bell rings at one.':'Write the trade down before you place it.');
   else if(m===C) pune('New York has just closed.','','Tonight is for the review: what you planned, what you did.');
   else pune('New York closed '+cat(m-C)+' ago.','','Tonight is for the review: what you planned, what you did.');
   var zi=$('ora-zi'); if(zi){
     var loc=d.getHours()*60+d.getMinutes(), off=loc-m, a=((O+off)%1440+1440)%1440, b=((C+off)%1440+1440)%1440, f=function(x){return ('0'+Math.floor(x/60)).slice(-2)+':'+('0'+x%60).slice(-2);};
     /* 29 nov: sesiunea care trece de miezul noptii vizitatorului (India, Japonia) se deseneaza din doua bucati;
        etichetele raman mereu in interiorul liniei (se opresc la capete, altfel stau centrate pe capatul sesiunii) */
     var s=zi.querySelector('.ses'), t=zi.querySelectorAll('span'), seg=b>a?[[a,b]]:[[a,1440],[0,b]];
     seg.forEach(function(g,i){ var e=s; if(i){ e=s.cloneNode(false); s.parentNode.insertBefore(e,s.nextSibling); } e.style.left=(g[0]/14.4)+'%'; e.style.width=((g[1]-g[0])/14.4)+'%'; if(inchis) e.style.opacity=.3; });
     t[0].textContent=f(a); t[1].textContent=f(b); zi.querySelector('.now').style.left='clamp(7.5px,'+(loc/14.4)+'%,calc(100% - 7.5px))'; zi.hidden=false;
     [[t[0],a],[t[1],b]].forEach(function(x){ var w=(x[0].offsetWidth||34)/2; x[0].style.left='clamp('+w+'px,'+(x[1]/14.4)+'%,calc(100% - '+w+'px))'; });
   }
  }catch(e){}
}
})();
