/* Lumokito: tema, sonido, buscador, juego del día, racha, seguir jugando, instalar */
(function(){
var ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var root=document.documentElement,$=function(i){return document.getElementById(i)};
var th=$('thm');if(th)th.onclick=function(){var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;var n=dark?'light':'dark';root.dataset.theme=n;ls.set('lk_theme',n)};
var sn=$('snd');function sui(){if(sn){var m=ls.get('lk_mute')==='1';sn.textContent=m?'🔇':'🔊';sn.setAttribute('aria-pressed',m?'true':'false')}}sui();if(sn)sn.onclick=function(){ls.set('lk_mute',ls.get('lk_mute')==='1'?'0':'1');sui()};
/* buscador y etiquetas */
var q=$('q'),gg=$('gg'),tag='',fam='';function filt(){if(!gg)return;var s=(q&&q.value||'').trim().toLowerCase(),n=0;gg.querySelectorAll('.gc').forEach(function(c){var ok=(!s||c.dataset.n.indexOf(s)>=0)&&(!tag||(' '+c.dataset.tags+' ').indexOf(' '+tag+' ')>=0)&&(!fam||c.dataset.fam===fam);c.hidden=!ok;if(ok)n++});var nr=$('nores');if(nr)nr.style.display=n?'none':'block'}
if(q)q.oninput=filt;document.querySelectorAll('#tg .chip').forEach(function(b){b.onclick=function(){document.querySelectorAll('#tg .chip').forEach(function(c){c.setAttribute('aria-pressed',c===b?'true':'false')});tag=b.dataset.t||'';fam=b.dataset.f||'';filt()}});
/* racha: días con al menos una partida ganada en la web (lo guarda demo.js) */
function days(){var d=[];try{d=JSON.parse(ls.get('lk_days')||'[]')}catch(e){}return d}
function streak(){var d=days(),t=Math.floor(Date.now()/864e5),n=0;if(d.indexOf(t)<0)t--;while(d.indexOf(t)>=0){n++;t--}return n}
var L=window.LK;if(L){var D=L.daily[((L.day%L.daily.length)+L.daily.length)%L.daily.length],n=streak(),st=$('streak');
 if(st)st.textContent=n?L.tx.streak.replace('{n}',n):L.tx.streak0;
 var sh=$('share');if(sh)sh.href='https://wa.me/?text='+encodeURIComponent(L.tx.share_msg.replace('{g}',D.n).replace('{n}',n||1));
 var go=$('dGo');if(go)go.onclick=function(){if(matchMedia('(max-width:760px)').matches){location.href=D.u;return}$('daily').classList.add('playing');var f=document.createElement('iframe');f.src=D.u;f.title=D.n;f.setAttribute('allow','autoplay');$('dScr').appendChild(f);go.remove();var im=$('dImg');if(im)im.remove()};
 /* seguir jugando: última partida guardada por demo.js */
 try{var last=JSON.parse(ls.get('lk_last')||'null');if(last&&last.u){var c=$('cont');var g=L.daily.filter(function(x){return x.id===last.g})[0];c.href=last.u;if(g){$('contN').textContent=document.getElementById('contN').textContent+' · '+g.n;c.querySelector('img').src=L.icons[g.a]||c.querySelector('img').src}c.classList.add('on')}}catch(e){}}
/* instalable */
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});
})();
/* animaciones al aparecer y barra inferior que se esconde al bajar */
(function(){var r=document.querySelectorAll('.reveal');if('IntersectionObserver' in window&&r.length){document.documentElement.classList.add('rv');var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});r.forEach(function(x){io.observe(x)});var all=function(){r.forEach(function(x){x.classList.add('in')})};setTimeout(all,3000);addEventListener('scroll',function(){r.forEach(function(x){if(x.getBoundingClientRect().top<innerHeight)x.classList.add('in')})},{passive:true})}else r.forEach(function(x){x.classList.add('in')});
var sb=document.querySelector('.sbar'),ly=0;if(sb)addEventListener('scroll',function(){var y=scrollY;sb.classList.toggle('hide',y>ly&&y>300&&(innerHeight+y)<document.body.scrollHeight-200);ly=y},{passive:true})})();
