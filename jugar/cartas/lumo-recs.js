/* Lumo te recomienda: promoción cruzada entre los juegos del búho. Archivo común a todos los juegos.
   - Solo recomienda juegos que el jugador no tiene (en Android lo comprueba el complemento nativo LumoApps).
   - Sale dentro de la pantalla de victoria, como mucho una vez cada pocas partidas ganadas.
   - Sin premio por instalar: Apple lo prohíbe (3.2.2) y Google lo desaconseja.
   Uso: <script src="lumo-recs.js" data-self="com.mesadeparejas.sopa"></script> y LREC.slot(botónSiguiente). */
'use strict';
(function(){
const SELF=(document.currentScript&&document.currentScript.dataset.self)||'';
const EVERY=3,FIRST=2;
const APPS=[
 {id:'com.mesadeparejas.app',ios:'6852024912',f:'',
  n:{es:'Parejas y Refranes',en:'Proverb Pairs',pt:'Pares de Ditados',it:'Coppie di Proverbi',fr:'Paires de Proverbes',de:'Sprichwort-Paare',nl:'Spreekwoordparen',pl:'Pary przysłów',ru:'Пары пословиц',ja:'ことわざペア',ko:'속담 짝맞추기',zh:'谚语配对'},
  p:{es:'Encuentra las parejas y descubre un refrán en cada nivel',en:'Match the pairs and discover a proverb every level',pt:'Encontre os pares e descubra um ditado a cada nível',it:'Trova le coppie e scopri un proverbio a ogni livello',fr:'Trouve les paires et découvre un proverbe à chaque niveau',de:'Finde die Paare und entdecke in jedem Level ein Sprichwort',nl:'Vind de paren en ontdek elk level een spreekwoord',pl:'Znajdź pary i odkrywaj przysłowie na każdym poziomie',ru:'Находи пары и открывай пословицу на каждом уровне',ja:'ペアを見つけて、毎回ことわざを発見しよう',ko:'짝을 맞추고 레벨마다 속담을 알아보세요',zh:'找到配对，每关发现一句谚语'}},
 {id:'com.mesadeparejas.ahorcado',ios:'6852428844',f:'hue-rotate(140deg)',
  n:{es:'Ahorcado de Refranes',en:'Proverb Hangman',pt:'Forca de Ditados',it:'Impiccato dei Proverbi',fr:'Pendu des Proverbes',de:'Sprichwort-Galgenmännchen',nl:'Galgje met Spreekwoorden',pl:'Wisielec z Przysłowiami',ru:'Виселица: пословицы',ja:'ことわざ当てゲーム',ko:'속담 행맨',zh:'谚语猜猜看'},
  p:{es:'Adivina el refrán letra a letra antes de que Lumo acabe el dibujo',en:'Guess the proverb letter by letter before Lumo finishes the drawing',pt:'Adivinhe o ditado letra por letra antes que o Lumo termine o desenho',it:'Indovina il proverbio lettera per lettera prima che Lumo finisca il disegno',fr:'Devine le proverbe lettre par lettre avant que Lumo finisse le dessin',de:'Errate das Sprichwort Buchstabe für Buchstabe, bevor Lumo fertig zeichnet',nl:'Raad het spreekwoord letter voor letter voordat Lumo klaar is met tekenen',pl:'Zgadnij przysłowie litera po literze, zanim Lumo skończy rysunek',ru:'Угадай пословицу по буквам, пока Лумо не дорисовал',ja:'ルーモが絵を描き終える前に、ことわざを一文字ずつ当てよう',ko:'루모가 그림을 다 그리기 전에 속담을 한 글자씩 맞혀 보세요',zh:'在Lumo画完之前，一个字一个字猜出谚语'}},
 {id:'com.mesadeparejas.sopa',ios:'6852428858',f:'hue-rotate(250deg)',
  n:{es:'Sopa de Letras de Refranes',en:'Proverb Word Search',pt:'Caça-Palavras de Ditados',it:'Cerca Parole dei Proverbi',fr:'Mots Mêlés des Proverbes',de:'Sprichwort-Wortsuche',nl:'Woordzoeker Spreekwoorden',pl:'Wykreślanka z przysłowiami',ru:'Поиск слов: пословицы',ja:'ことわざ文字さがし',ko:'속담 낱말 찾기',zh:'谚语找字游戏'},
  p:{es:'Busca las palabras escondidas de cada refrán',en:'Find the hidden words of each proverb',pt:'Encontre as palavras escondidas de cada ditado',it:'Trova le parole nascoste di ogni proverbio',fr:'Trouve les mots cachés de chaque proverbe',de:'Finde die versteckten Wörter jedes Sprichworts',nl:'Zoek de verborgen woorden van elk spreekwoord',pl:'Znajdź ukryte słowa każdego przysłowia',ru:'Найди спрятанные слова каждой пословицы',ja:'ことわざに隠れた言葉をさがそう',ko:'속담 속에 숨은 낱말을 찾아보세요',zh:'找出每句谚语里藏着的字词'}},
 {id:'com.mesadeparejas.cartas',ios:'6852429202',f:'hue-rotate(330deg) saturate(1.3)',
  n:{es:'Cartas del Búho',en:'Owl Card Games',pt:'Cartas da Coruja',it:'Carte del Gufo',fr:'Cartes du Hibou',de:'Eulen-Karten',nl:'Kaarten van de Uil',pl:'Karty Sowy',ru:'Карты Совы',ja:'フクロウのカード',ko:'부엉이 카드',zh:'猫头鹰纸牌'},
  p:{es:'Brisca, Tute y Chinchón contra Lumo',en:'Classic Spanish card games against Lumo',pt:'Jogos de cartas espanhóis contra o Lumo',it:'Briscola, Tute e Chinchón contro Lumo',fr:'Jeux de cartes espagnols contre Lumo',de:'Spanische Kartenspiele gegen Lumo',nl:'Spaanse kaartspellen tegen Lumo',pl:'Hiszpańskie gry karciane przeciwko Lumo',ru:'Испанские карточные игры против Лумо',ja:'ルーモとスペインのカードゲーム',ko:'루모와 함께하는 스페인 카드 게임',zh:'和Lumo玩西班牙纸牌'}},
 {id:'com.mesadeparejas.parchis',ios:'6852429292',f:'hue-rotate(40deg) saturate(1.4)',
  n:{es:'Parchís, Oca y Dominó',en:'Ludo, Goose & Dominoes',pt:'Ludo, Ganso e Dominó',it:'Ludo, Oca e Domino',fr:'Petits chevaux, Oie et Dominos',de:'Würfelspiele & Domino',nl:'Ludo, Ganzenbord & Domino',pl:'Chińczyk, Gęś i Domino',ru:'Лудо, Гусёк и Домино',ja:'すごろく＆ドミノ',ko:'루도·거위·도미노',zh:'飞行棋·鹅棋·多米诺'},
  p:{es:'Los clásicos de toda la vida, con 3D y para jugar con amigos',en:'All-time classics in 3D, also with friends',pt:'Os clássicos de sempre, em 3D e com amigos',it:'I classici di sempre, in 3D e con gli amici',fr:'Les grands classiques en 3D, aussi entre amis',de:'Die Klassiker in 3D, auch mit Freunden',nl:'De klassiekers in 3D, ook met vrienden',pl:'Klasyka w 3D, także z przyjaciółmi',ru:'Вечная классика в 3D, можно с друзьями',ja:'定番ゲームを3Dで、友だちとも',ko:'3D로 즐기는 고전 게임, 친구와 함께도',zh:'经典游戏3D版，也能和朋友一起玩'}},
 {id:'com.mesadeparejas.tablero',ios:'6852429151',f:'hue-rotate(200deg)',
  n:{es:'Juegos de Mesa del Búho',en:'Owl Board Games',pt:'Jogos de Tabuleiro da Coruja',it:'Giochi da Tavolo del Gufo',fr:'Jeux de Société du Hibou',de:'Eulen-Brettspiele',nl:'Bordspellen van de Uil',pl:'Gry planszowe Sowy',ru:'Настольные игры Совы',ja:'フクロウのボードゲーム',ko:'부엉이 보드게임',zh:'猫头鹰棋盘游戏'},
  p:{es:'Ajedrez, Damas, Reversi, Hundir la flota y 7 juegos más',en:'Chess, Checkers, Reversi, Sea Battle and 7 more',pt:'Xadrez, Damas, Reversi, Batalha Naval e mais 7',it:'Scacchi, Dama, Reversi, Battaglia navale e altri 7',fr:'Échecs, Dames, Reversi, Bataille navale et 7 autres',de:'Schach, Dame, Reversi, Schiffe versenken und 7 mehr',nl:'Schaken, Dammen, Reversi, Zeeslag en nog 7',pl:'Szachy, Warcaby, Reversi, Statki i 7 innych',ru:'Шахматы, шашки, реверси, морской бой и ещё 7',ja:'チェス、チェッカー、リバーシ、海戦ゲームほか7種',ko:'체스, 체커, 리버시, 해전 게임 외 7가지',zh:'国际象棋、跳棋、黑白棋、海战棋等11款'}},
 {id:'com.mesadeparejas.numeros',ios:'6852834680',f:'hue-rotate(155deg)',
  n:{es:'Números del Búho',en:'Owl Numbers',pt:'Números da Coruja',it:'Numeri del Gufo',fr:'Les Nombres du Hibou',de:'Eulen-Zahlen',nl:'Uilengetallen',pl:'Liczby Sowy',ru:'Числа Совы',ja:'フクロウの数あそび',ko:'부엉이 숫자놀이',zh:'猫头鹰数字游戏'},
  p:{es:'Cálculo veloz, sudoku, series y más retos de números contra Lumo',en:'Speed maths, sudoku, number sequences and more challenges against Lumo',pt:'Cálculo rápido, sudoku, sequências e mais desafios contra o Lumo',it:'Calcolo veloce, sudoku, sequenze e altre sfide contro Lumo',fr:'Calcul rapide, sudoku, suites logiques et d’autres défis contre Lumo',de:'Kopfrechnen, Sudoku, Zahlenreihen und mehr Rätsel gegen Lumo',nl:'Snel rekenen, sudoku, getallenreeksen en meer uitdagingen tegen Lumo',pl:'Szybkie liczenie, sudoku, ciągi liczb i inne wyzwania z Lumo',ru:'Быстрый счёт, судоку, числовые ряды и другие задачи против Лумо',ja:'計算、数独、数列など、ルーモと数字の対決',ko:'빠른 계산, 스도쿠, 수열 등 루모와 함께하는 숫자 도전',zh:'速算、数独、数列等，和Lumo比数字'}}
];
const TX={
 es:{h:'Lumo te recomienda',b:'Probar gratis',have:'Ya lo tengo'},
 en:{h:'Lumo recommends',b:'Try it free',have:'I have it'},
 pt:{h:'Lumo recomenda',b:'Experimentar grátis',have:'Já tenho'},
 it:{h:'Lumo ti consiglia',b:'Provalo gratis',have:'Ce l’ho già'},
 fr:{h:'Lumo te conseille',b:'Essayer gratuitement',have:'Je l’ai déjà'},
 de:{h:'Lumo empfiehlt',b:'Gratis testen',have:'Hab ich schon'},
 nl:{h:'Lumo raadt aan',b:'Gratis proberen',have:'Heb ik al'},
 pl:{h:'Lumo poleca',b:'Wypróbuj za darmo',have:'Już mam'},
 ru:{h:'Лумо советует',b:'Попробовать бесплатно',have:'Уже есть'},
 ja:{h:'ルーモのおすすめ',b:'無料で遊ぶ',have:'もう持ってる'},
 ko:{h:'루모의 추천',b:'무료로 해보기',have:'이미 있어요'},
 zh:{h:'Lumo推荐',b:'免费试玩',have:'我已经有了'}};
const LS=k=>{try{return JSON.parse(localStorage.getItem('lrec_'+k))}catch(e){return null}};
const SS=(k,v)=>{try{localStorage.setItem('lrec_'+k,JSON.stringify(v))}catch(e){}};
const lang=()=>{const l=(window.SHOP_A&&SHOP_A.lang&&SHOP_A.lang())||window.LANG||(typeof LANG!=='undefined'?LANG:'es');return TX[l]?l:'en'};
const x=(k,v)=>{let s=TX[lang()][k];if(v)for(const q in v)s=s.split('{'+q+'}').join(v[q]);return s};
const nm=o=>o[lang()]||o.en;
const cap=()=>window.Capacitor||null;
const plat=()=>{const c=cap();return c&&c.getPlatform?c.getPlatform():'web'};
const self=()=>window.APP_ID||SELF;
let installed=LS('inst')||[];
async function scan(){const c=cap();const P=c&&c.Plugins&&c.Plugins.LumoApps;if(!P||plat()!=='android')return installed;
 try{const r=await P.has({ids:APPS.map(a=>a.id)});installed=(r&&r.installed)||[];SS('inst',installed)}catch(e){}return installed}
const done=()=>LS('done')||[];
const markDone=id=>{const d=done();if(!d.includes(id)){d.push(id);SS('done',d)}};
function pick(){const d=done(),last=LS('last');
 const L=APPS.filter(a=>a.id!==self()&&!installed.includes(a.id)&&!d.includes(a.id));if(!L.length)return null;
 const i=(L.findIndex(a=>a.id===last)+1)%L.length;return L[i]}
function url(a){return plat()==='ios'?'https://apps.apple.com/app/id'+a.ios:'https://play.google.com/store/apps/details?id='+a.id}
function addStars(n){
 try{if(typeof store==='function'&&typeof stars==='function'){store('stars',String(stars()+n));try{const e=document.getElementById('starsTotal');if(e)e.textContent=stars()}catch(e){}try{checkTables()}catch(e){}return}}catch(e){}
 try{if(typeof put==='function'&&typeof get==='function'){put('stars',get('stars',0)+n);try{renderTop()}catch(e){}try{SHOP.tile()}catch(e){}return}}catch(e){}
 try{if(window.WKA&&WKA.addStars)WKA.addStars(n)}catch(e){}}
function css(){if(document.getElementById('lrecCss'))return;const s=document.createElement('style');s.id='lrecCss';s.textContent=`
.lrec{display:grid;grid-template-columns:auto 1fr;column-gap:.75em;row-gap:.55em;align-items:center;text-align:left;margin:.7em 0;padding:.75em .85em;border-radius:18px;background:rgba(124,77,214,.10);border:1.5px solid rgba(124,77,214,.32);color:inherit;animation:lrIn .5s cubic-bezier(.2,1.4,.4,1) both}
.lrec img{width:3.4em;height:3.4em;object-fit:contain;animation:lrBob 2.6s ease-in-out infinite;transform-origin:50% 90%}
.lrec .lt{min-width:0}
.lrec small{display:block;font-size:.72em;font-weight:900;letter-spacing:.06em;text-transform:uppercase;opacity:.7}
.lrec b{display:block;font-size:1.02em;line-height:1.2}
.lrec .lp{display:block;font-size:.85em;opacity:.85;line-height:1.3;margin-top:.15em}
.lrec .lb{grid-column:1/-1;display:flex;align-items:center;gap:.6em;flex-wrap:wrap}
.lrec .lgo{border:0;border-radius:999px;padding:.6em 1.1em;font:inherit;font-weight:900;font-size:.92em;color:#fff;background:linear-gradient(180deg,#8A5CF0,#6236C9);box-shadow:0 3px 0 #43218F;cursor:pointer;white-space:nowrap}
.lrec .lgo:active{transform:translateY(2px);box-shadow:0 1px 0 #43218F}
.lrec .lhv{margin-left:auto;border:0;background:none;color:inherit;font:inherit;font-size:.78em;text-decoration:underline;opacity:.65;cursor:pointer;padding:.2em}
.lfest{margin:.5em auto;padding:.45em .9em;width:max-content;max-width:100%;border-radius:999px;font-weight:900;font-size:.92em;color:#4A2A00;background:linear-gradient(180deg,#FFE58A,#F5C04A);box-shadow:0 3px 0 #C8902A;animation:lrIn .5s .2s cubic-bezier(.2,1.4,.4,1) both}
@keyframes lrIn{from{opacity:0;transform:translateY(10px) scale(.96)}}
@keyframes lrBob{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-6deg) translateY(-2px)}60%{transform:rotate(5deg) translateY(0)}}
@media (prefers-reduced-motion:reduce){.lrec,.lrec img{animation:none}}`;document.head.appendChild(s)}
function card(a){
 return `<img src="buho.png" alt="" style="filter:${a.f||'none'}"><span class="lt"><small>🦉 ${x('h')}</small><b>${nm(a.n)}</b><span class="lp">${nm(a.p)}</span></span>
 <span class="lb"><button class="lgo">${x('b')}</button><button class="lhv">${x('have')}</button></span>`}
/* Inserta la recomendación antes de «before» (el botón Siguiente de la pantalla de victoria). force: siempre */
function slot(before,force){if(!before||!before.parentNode)return false;
 const w=(LS('wins')||0)+1;SS('wins',w);const since=w-(LS('shownAt')||0);
 {const ds=LS('albDays')||[],k=today();if(!ds.includes(k)){ds.push(k);SS('albDays',ds.slice(-30))}}
 if(!force&&albSlot(before))return true;
 if(!force&&(w<FIRST||(LS('shownAt')&&since<EVERY)))return false;
 const a=pick();if(!a)return false;css();
 const d=document.createElement('div');d.className='lrec';d.innerHTML=card(a);before.parentNode.insertBefore(d,before);
 SS('shownAt',w);SS('last',a.id);
 d.querySelector('.lgo').onclick=()=>{try{window.open(url(a),'_blank')}catch(e){location.href=url(a)}};
 d.querySelector('.lhv').onclick=()=>{markDone(a.id);d.style.transition='opacity .3s,transform .3s';d.style.opacity='0';d.style.transform='scale(.95)';setTimeout(()=>d.remove(),300)};
 return true}

/* Fiestas de Lumo: estrellas dobles en fechas señaladas (coinciden con los eventos de Google Play y App Store) */
const FEST=[
 {id:'reyes',i:'👑',a:'2027-01-02',b:'2027-01-06',n:{es:'Reyes Magos',en:'New Year',pt:'Dia de Reis',it:'Befana',fr:'Épiphanie',de:'Dreikönig',nl:'Driekoningen',pl:'Trzech Króli',ru:'Новый год',ja:'お正月',ko:'새해',zh:'新年'}},
 {id:'valentin',i:'💘',a:'2027-02-12',b:'2027-02-15',n:{es:'San Valentín',en:'Valentine’s',pt:'Dia dos Namorados',it:'San Valentino',fr:'Saint-Valentin',de:'Valentinstag',nl:'Valentijn',pl:'Walentynki',ru:'День влюблённых',ja:'バレンタイン',ko:'밸런타인데이',zh:'情人节'}},
 {id:'pascua',i:'🐣',a:'2027-03-21',b:'2027-03-29',n:{es:'Semana Santa',en:'Easter',pt:'Páscoa',it:'Pasqua',fr:'Pâques',de:'Ostern',nl:'Pasen',pl:'Wielkanoc',ru:'Пасха',ja:'イースター',ko:'부활절',zh:'复活节'}}];
const FX={es:'{e}: estrellas dobles · +{n} ⭐',en:'{e}: double stars · +{n} ⭐',pt:'{e}: estrelas em dobro · +{n} ⭐',it:'{e}: stelle doppie · +{n} ⭐',fr:'{e} : étoiles doublées · +{n} ⭐',de:'{e}: doppelte Sterne · +{n} ⭐',nl:'{e}: dubbele sterren · +{n} ⭐',pl:'{e}: podwójne gwiazdki · +{n} ⭐',ru:'{e}: двойные звёзды · +{n} ⭐',ja:'{e}：星が2倍 · +{n} ⭐',ko:'{e}: 별 2배 · +{n} ⭐',zh:'{e}：星星翻倍 · +{n} ⭐'};
function fest(){const d=new Date(),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return FEST.find(f=>k>=f.a&&k<=f.b)||null}
/* Suma las estrellas extra de la fiesta y lo muestra en la pantalla de victoria. got = estrellas de la partida */
function festive(before,got){const f=fest();if(!f||!got||!before||!before.parentNode)return 0;css();
 addStars(got);const d=document.createElement('div');d.className='lfest';d.textContent=f.i+' '+(FX[lang()]||FX.en).replace('{e}',nm(f.n)).replace('{n}',got);
 before.parentNode.insertBefore(d,before);return got}

/* ===== Álbum de Lumo: cartas que se ganan JUGANDO en este juego (no por instalar nada) =====
   6 cartas por hitos de partidas ganadas y días jugados; cada carta da estrellas y el álbum completo da un extra. */
const ALB=[{k:'w1',i:'🎉',w:1},{k:'w5',i:'⭐',w:5},{k:'d3',i:'📅',d:3},{k:'w15',i:'🏆',w:15},{k:'d7',i:'🔥',d:7},{k:'w40',i:'👑',w:40}];
const ALB_F=['none','hue-rotate(40deg) saturate(1.3)','hue-rotate(140deg)','hue-rotate(250deg)','hue-rotate(330deg) saturate(1.3)','hue-rotate(200deg) saturate(1.4)'];
const CARD_STARS=10,FULL_STARS=50;
const AT={
 es:{h:'Álbum de Lumo',nw:'¡Carta nueva del álbum!',pr:'{n} de 6 cartas',full:'¡Álbum completo! +{s} ⭐',open:'Ver álbum',cl:'Cerrar',rw:'Gana {n} partidas',rd:'Juega {n} días distintos',p:'Gana cartas jugando. Cada carta da +{s} ⭐ y el álbum completo, +{f} ⭐.',c:['Primera victoria','Buen comienzo','Tres días de juego','Gran jugador','Una semana con Lumo','Maestro del búho']},
 en:{h:'Lumo’s album',nw:'New album card!',pr:'{n} of 6 cards',full:'Album complete! +{s} ⭐',open:'See album',cl:'Close',rw:'Win {n} games',rd:'Play on {n} different days',p:'Earn cards by playing. Each card gives +{s} ⭐ and the full album +{f} ⭐.',c:['First win','Good start','Three days of play','Great player','A week with Lumo','Owl master']},
 pt:{h:'Álbum do Lumo',nw:'Carta nova no álbum!',pr:'{n} de 6 cartas',full:'Álbum completo! +{s} ⭐',open:'Ver álbum',cl:'Fechar',rw:'Ganhe {n} partidas',rd:'Jogue em {n} dias diferentes',p:'Ganhe cartas jogando. Cada carta dá +{s} ⭐ e o álbum completo, +{f} ⭐.',c:['Primeira vitória','Bom começo','Três dias de jogo','Grande jogador','Uma semana com o Lumo','Mestre coruja']},
 it:{h:'Album di Lumo',nw:'Nuova carta nell’album!',pr:'{n} di 6 carte',full:'Album completo! +{s} ⭐',open:'Vedi album',cl:'Chiudi',rw:'Vinci {n} partite',rd:'Gioca in {n} giorni diversi',p:'Ottieni carte giocando. Ogni carta dà +{s} ⭐ e l’album completo +{f} ⭐.',c:['Prima vittoria','Buon inizio','Tre giorni di gioco','Gran giocatore','Una settimana con Lumo','Maestro gufo']},
 fr:{h:'Album de Lumo',nw:'Nouvelle carte d’album !',pr:'{n} sur 6 cartes',full:'Album complet ! +{s} ⭐',open:'Voir l’album',cl:'Fermer',rw:'Gagne {n} parties',rd:'Joue {n} jours différents',p:'Gagne des cartes en jouant. Chaque carte donne +{s} ⭐ et l’album complet +{f} ⭐.',c:['Première victoire','Bon début','Trois jours de jeu','Grand joueur','Une semaine avec Lumo','Maître hibou']},
 de:{h:'Lumos Album',nw:'Neue Albumkarte!',pr:'{n} von 6 Karten',full:'Album komplett! +{s} ⭐',open:'Album ansehen',cl:'Schließen',rw:'Gewinne {n} Partien',rd:'Spiele an {n} verschiedenen Tagen',p:'Sammle Karten beim Spielen. Jede Karte gibt +{s} ⭐, das volle Album +{f} ⭐.',c:['Erster Sieg','Guter Start','Drei Spieltage','Großer Spieler','Eine Woche mit Lumo','Eulenmeister']},
 nl:{h:'Album van Lumo',nw:'Nieuwe albumkaart!',pr:'{n} van 6 kaarten',full:'Album compleet! +{s} ⭐',open:'Album bekijken',cl:'Sluiten',rw:'Win {n} spellen',rd:'Speel op {n} verschillende dagen',p:'Verdien kaarten door te spelen. Elke kaart geeft +{s} ⭐ en het volle album +{f} ⭐.',c:['Eerste overwinning','Goed begin','Drie speeldagen','Grote speler','Een week met Lumo','Uilenmeester']},
 pl:{h:'Album Lumo',nw:'Nowa karta w albumie!',pr:'{n} z 6 kart',full:'Album gotowy! +{s} ⭐',open:'Zobacz album',cl:'Zamknij',rw:'Wygraj {n} gier',rd:'Graj przez {n} różnych dni',p:'Zdobywaj karty, grając. Każda karta daje +{s} ⭐, a pełny album +{f} ⭐.',c:['Pierwsza wygrana','Dobry początek','Trzy dni gry','Świetny gracz','Tydzień z Lumo','Mistrz sowy']},
 ru:{h:'Альбом Лумо',nw:'Новая карточка в альбоме!',pr:'{n} из 6 карточек',full:'Альбом собран! +{s} ⭐',open:'Открыть альбом',cl:'Закрыть',rw:'Выиграйте {n} партий',rd:'Играйте {n} разных дней',p:'Получайте карточки за игру. Каждая даёт +{s} ⭐, весь альбом — +{f} ⭐.',c:['Первая победа','Хорошее начало','Три дня игры','Сильный игрок','Неделя с Лумо','Мастер совы']},
 ja:{h:'ルーモのアルバム',nw:'アルバムに新しいカード！',pr:'6枚中{n}枚',full:'アルバム完成！ +{s} ⭐',open:'アルバムを見る',cl:'閉じる',rw:'{n}回勝つ',rd:'{n}日遊ぶ',p:'遊ぶとカードがもらえます。1枚ごとに+{s} ⭐、全部そろうと+{f} ⭐。',c:['はじめての勝利','いいスタート','3日間プレイ','すごいプレイヤー','ルーモと1週間','フクロウの達人']},
 ko:{h:'루모의 앨범',nw:'앨범에 새 카드!',pr:'6장 중 {n}장',full:'앨범 완성! +{s} ⭐',open:'앨범 보기',cl:'닫기',rw:'{n}번 이기기',rd:'{n}일 동안 플레이',p:'게임을 하며 카드를 모으세요. 카드마다 +{s} ⭐, 앨범을 다 모으면 +{f} ⭐.',c:['첫 승리','좋은 출발','3일 플레이','멋진 플레이어','루모와 일주일','부엉이 달인']},
 zh:{h:'Lumo的相册',nw:'相册新卡片！',pr:'6张中的{n}张',full:'相册集齐！+{s} ⭐',open:'查看相册',cl:'关闭',rw:'赢{n}局',rd:'在{n}个不同的日子玩',p:'玩游戏就能获得卡片。每张卡片+{s} ⭐，集齐相册+{f} ⭐。',c:['首次胜利','好的开始','玩了三天','游戏高手','和Lumo的一周','猫头鹰大师']}};
const ax=(k,v)=>{let s=(AT[lang()]||AT.en)[k];if(v)for(const q in v)s=String(s).split('{'+q+'}').join(v[q]);return s};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const albGot=()=>LS('alb')||[];
const albDays=()=>(LS('albDays')||[]).length;
function albCheck(){/* devuelve las cartas nuevas */
 const w=LS('wins')||0,dd=albDays(),g=albGot(),nw=[];
 ALB.forEach(c=>{if(!g.includes(c.k)&&((c.w&&w>=c.w)||(c.d&&dd>=c.d))){g.push(c.k);nw.push(c)}});
 if(nw.length){SS('alb',g);addStars(CARD_STARS*nw.length);if(g.length===ALB.length&&!LS('albFull')){SS('albFull',1);addStars(FULL_STARS)}}
 return nw}
function acss(){if(document.getElementById('lalbCss'))return;const s=document.createElement('style');s.id='lalbCss';s.textContent=`
.lalb{display:grid;grid-template-columns:auto 1fr;gap:.35em .75em;align-items:center;text-align:left;margin:.7em 0;padding:.75em .85em;border-radius:18px;background:rgba(245,192,74,.16);border:1.5px solid rgba(200,144,42,.55);color:inherit;animation:lrIn .5s cubic-bezier(.2,1.4,.4,1) both;cursor:pointer}
.lalb .lc{position:relative;width:3.2em;height:4.2em;border-radius:.6em;background:linear-gradient(160deg,#FFE58A,#F5A623);box-shadow:0 3px 0 #C8902A;display:grid;place-items:center;animation:lrFlip .8s .1s both}
.lalb .lc img{width:2.6em;height:2.6em;object-fit:contain}.lalb .lc i{position:absolute;right:-.35em;bottom:-.3em;font-style:normal;font-size:1.25em}
.lalb small{display:block;font-size:.72em;font-weight:900;letter-spacing:.04em;opacity:.75}.lalb b{display:block;line-height:1.2}.lalb .lp{display:block;font-size:.85em;opacity:.85}
.lalbov{position:fixed;inset:0;z-index:9999;background:rgba(10,12,20,.6);display:grid;place-items:center;padding:16px}
.lalbbx{background:var(--card,#fff);color:var(--ink,#1F2430);border-radius:22px;max-width:440px;width:100%;max-height:90vh;overflow:auto;padding:18px 16px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.lalbbx h2{margin:.1em 0 .2em}.lalbbx p{margin:.3em 0 .8em;opacity:.85;font-size:.92em}
.lalbg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:8px 0 14px}
.lalbg div{border-radius:14px;padding:10px 4px 8px;background:linear-gradient(160deg,#FFE58A,#F5A623);color:#4A2A00;box-shadow:0 3px 0 #C8902A;font-size:.8em;font-weight:800;line-height:1.2}
.lalbg div img{width:52px;height:52px;object-fit:contain;display:block;margin:0 auto 4px}.lalbg div em{font-style:normal;display:block;font-size:1.3em}
.lalbg div.lk{background:rgba(127,127,127,.18);color:inherit;box-shadow:none;font-weight:600;opacity:.85}.lalbg div.lk img{filter:grayscale(1) brightness(.55)!important;opacity:.6}
.lalbbx button{border:0;border-radius:999px;padding:.7em 1.4em;font:inherit;font-weight:900;color:#fff;background:linear-gradient(180deg,#8A5CF0,#6236C9);box-shadow:0 3px 0 #43218F;cursor:pointer;min-height:44px}
@keyframes lrFlip{from{transform:rotateY(90deg)}}
@media (prefers-reduced-motion:reduce){.lalb,.lalb .lc{animation:none}}`;document.head.appendChild(s)}
function albumOpen(){css();acss();const g=albGot(),T=AT[lang()]||AT.en;
 const ov=document.createElement('div');ov.className='lalbov';
 ov.innerHTML=`<div class="lalbbx" role="dialog" aria-label="${ax('h')}"><h2>🃏 ${ax('h')}</h2><p>${ax('p',{s:CARD_STARS,f:FULL_STARS})}</p><b>${ax('pr',{n:g.length})}</b>
 <div class="lalbg">${ALB.map((c,i)=>{const ok=g.includes(c.k);return `<div class="${ok?'':'lk'}"><img src="buho.png" alt="" style="filter:${ALB_F[i]}"><em>${ok?c.i:'🔒'}</em>${ok?T.c[i]:(c.w?ax('rw',{n:c.w}):ax('rd',{n:c.d}))}</div>`}).join('')}</div>
 <button>${ax('cl')}</button></div>`;
 ov.onclick=e=>{if(e.target===ov||e.target.tagName==='BUTTON')ov.remove()};document.body.appendChild(ov)}
function albSlot(before){const nw=albCheck();if(!nw.length||!before||!before.parentNode)return false;css();acss();
 const c=nw[nw.length-1],i=ALB.indexOf(c),g=albGot(),full=g.length===ALB.length;
 const d=document.createElement('div');d.className='lalb';d.setAttribute('role','button');
 d.innerHTML=`<span class="lc"><img src="buho.png" alt="" style="filter:${ALB_F[i]}"><i>${c.i}</i></span><span><small>🃏 ${ax('nw')}</small><b>${(AT[lang()]||AT.en).c[i]}</b><span class="lp">${full?ax('full',{s:FULL_STARS+CARD_STARS*nw.length}):ax('pr',{n:g.length})+' · +'+CARD_STARS*nw.length+' ⭐'} · ${ax('open')} ›</span></span>`;
 d.onclick=albumOpen;before.parentNode.insertBefore(d,before);return true}
/* En iPhone, los enlaces a Google Play de otros juegos se cambian por su página del App Store (o por lumokito.com) */
function storeFix(u){try{const m=String(u).match(/play\.google\.com\/store\/apps\/details\?id=([\w.]+)/);if(!m||plat()!=='ios')return u;const a=APPS.find(z=>z.id===m[1]);return a?'https://apps.apple.com/app/id'+a.ios:'https://lumokito.com/'}catch(e){return u}}
if(plat()==='ios'){const wo=window.open;window.open=function(u,...r){return wo.call(window,storeFix(u),...r)};
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="play.google.com/store/apps"]');if(a)a.href=storeFix(a.href)},true)}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(scan,600)});
window.addEventListener('load',()=>{SS('pend',null);scan()});
window.LREC={slot,festive,fest,FEST,scan,APPS,x,_pick:pick,album:albumOpen,albumLabel:()=>'🃏 '+ax('h'),storeFix};
})();
