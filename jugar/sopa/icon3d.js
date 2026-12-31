/* Lumokito · iconos en «botón 3D» (opción B, dic 2026).
   Envuelve el emoji inicial de botones y fichas en una pastilla con relieve
   y da volumen a los iconos SVG propios. No cambia textos ni lógica. */
(function(){
  if(window.__lk3d)return;window.__lk3d=1;
  var css=
  '.c3d{display:inline-grid;place-items:center;width:1.9em;height:1.9em;border-radius:.62em;margin-right:.42em;vertical-align:middle;font-style:normal;line-height:1;'+
  'background:linear-gradient(180deg,#fff,#EDE6FA);box-shadow:0 .16em 0 #CFC3EA,0 .3em .6em rgba(40,30,70,.22),inset 0 .08em 0 rgba(255,255,255,.95);'+
  'transition:transform .12s,box-shadow .12s}'+
  '.c3d>b{font-weight:400;font-size:1.05em;filter:drop-shadow(0 .06em .05em rgba(42,33,64,.35))}'+
  'button:active .c3d{transform:translateY(.12em);box-shadow:0 .04em 0 #CFC3EA,0 .1em .25em rgba(40,30,70,.2),inset 0 .08em 0 rgba(255,255,255,.95)}'+
  /* sobre botones de color: pastilla de cristal */
  '.big .c3d,.tile.day .c3d,.hintb .c3d,.thchip .c3d{background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.16));box-shadow:0 .14em 0 rgba(0,0,0,.18),0 .25em .5em rgba(0,0,0,.18),inset 0 .08em 0 rgba(255,255,255,.55)}'+
  /* botones redondos de la cabecera */
  '.ib.c3db{background:linear-gradient(180deg,#fff,#EDE6FA)!important;box-shadow:0 3px 0 #CFC3EA,0 5px 10px rgba(40,30,70,.25),inset 0 2px 0 rgba(255,255,255,.95)!important;border-radius:14px!important;color:#362C52!important}'+
  '.ib.c3db:active{transform:translateY(2px);box-shadow:0 1px 0 #CFC3EA,0 2px 4px rgba(40,30,70,.2)!important}'+
  '@media (prefers-color-scheme:dark){'+
    '.c3d{background:linear-gradient(180deg,#4A3E6E,#2E2547);box-shadow:0 .16em 0 #17122A,0 .3em .6em rgba(0,0,0,.4),inset 0 .08em 0 rgba(255,255,255,.16)}'+
    'button:active .c3d{box-shadow:0 .04em 0 #17122A,inset 0 .08em 0 rgba(255,255,255,.16)}'+
    '.ib.c3db{background:linear-gradient(180deg,#4A3E6E,#2E2547)!important;box-shadow:0 3px 0 #17122A,0 5px 10px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.16)!important;color:#F2ECFF!important}'+
  '}'+
  /* iconos SVG propios (Parejas): pastilla + volumen */
  'svg.ico{filter:url(#lk3d)}'+
  '.tabbar svg.ico,[data-mode] i{border-radius:30%;background:linear-gradient(180deg,#fff,#EDE6FA);box-shadow:0 3px 0 #CFC3EA,0 5px 10px rgba(40,30,70,.22),inset 0 2px 0 rgba(255,255,255,.95);padding:4px;box-sizing:border-box}'+
  '[data-mode] i svg.ico{padding:0;background:none;box-shadow:none}'+
  '@media (prefers-color-scheme:dark){.tabbar svg.ico,[data-mode] i{background:linear-gradient(180deg,#4A3E6E,#2E2547);box-shadow:0 3px 0 #17122A,0 5px 10px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.16)}}';
  var st=document.createElement('style');st.id='lk3d-css';st.textContent=css;document.head.appendChild(st);

  var NS='http://www.w3.org/2000/svg';
  function addFilter(){
    if(document.getElementById('lk3d'))return;
    var s=document.createElementNS(NS,'svg');s.setAttribute('width','0');s.setAttribute('height','0');s.setAttribute('aria-hidden','true');s.style.position='absolute';
    s.innerHTML='<defs><filter id="lk3d" x="-20%" y="-20%" width="150%" height="150%" color-interpolation-filters="sRGB">'+
    '<feGaussianBlur in="SourceAlpha" stdDeviation="1.8" result="bl"/>'+
    '<feDiffuseLighting in="bl" surfaceScale="5" diffuseConstant="1.22" lighting-color="#fff" result="df"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting>'+
    '<feComposite in="SourceGraphic" in2="df" operator="arithmetic" k1="1" result="s1"/>'+
    '<feSpecularLighting in="bl" surfaceScale="5" specularConstant="1.15" specularExponent="16" lighting-color="#fff" result="sp"><fePointLight x="-8" y="-22" z="40"/></feSpecularLighting>'+
    '<feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>'+
    '<feComposite in="s1" in2="spi" operator="arithmetic" k2="1" k3=".9" result="lit"/>'+
    '<feComposite in="lit" in2="SourceAlpha" operator="in" result="l2"/>'+
    '<feOffset in="bl" dy="2.4" result="of"/><feFlood flood-color="#2a2140" flood-opacity=".38"/><feComposite in2="of" operator="in" result="sh"/>'+
    '<feMerge><feMergeNode in="sh"/><feMergeNode in="l2"/></feMerge></filter></defs>';
    document.body.appendChild(s);
  }

  var EMO=/^\s*((?:\p{Regional_Indicator}{2})|[\u2654-\u265F]\uFE0F?|(?:\p{Extended_Pictographic}(?:\uFE0F|\u20E3)?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*))\s*/u;
  var SEL='.big,.tile>span,.hintb,.thchip,.lkchip,.menu button,.sheet button,.list button,.opts button,.row3d';
  function wrapEl(el){
    var n=el.firstChild;
    if(!n||n.nodeType!==3)return;
    var m=EMO.exec(n.nodeValue);if(!m)return;
    var rest=n.nodeValue.slice(m[0].length);
    if(!rest.trim())return; /* sólo emoji: no es un botón con texto */
    var i=document.createElement('i');i.className='c3d';i.setAttribute('aria-hidden','true');
    var b=document.createElement('b');b.textContent=m[1];i.appendChild(b);
    n.nodeValue=rest;el.insertBefore(i,n);
  }
  function run(root){
    try{
      (root.querySelectorAll?root:document).querySelectorAll(SEL).forEach(wrapEl);
      if(root.matches&&root.matches(SEL))wrapEl(root);
      document.querySelectorAll('.ib:not(.c3db)').forEach(function(b){b.classList.add('c3db')});
    }catch(e){}
  }
  var busy=false;
  function sched(){if(busy)return;busy=true;requestAnimationFrame(function(){busy=false;run(document)})}
  function start(){addFilter();run(document);new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
