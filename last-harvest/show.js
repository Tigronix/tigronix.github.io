'use strict';
const byId=id=>document.getElementById(id);
const chapters=[...document.querySelectorAll('.chapter')];
const slides=[...document.querySelectorAll('article')];
const dialog=byId('more'),swap=byId('swap'),art=byId('art');
const views=[
  [
    "breach",
    "deckfight",
    "redline"
  ],
  [
    "crossfire",
    "gargoyles",
    "barrage"
  ],
  [
    "impact",
    "ambush",
    "outburst"
  ],
  [
    "overflight",
    "skyfire"
  ],
  [
    "rush",
    "sandstorm"
  ]
];
const images={
  "breach": "art/ops/breach.png",
  "deckfight": "art/ops/deckfight.png",
  "redline": "art/ops/redline.png",
  "crossfire": "art/ops/crossfire.jpg",
  "gargoyles": "art/ops/gargoyles.png",
  "barrage": "art/ops/barrage.png",
  "impact": "art/ops/impact.jpg",
  "ambush": "art/ops/ambush.png",
  "outburst": "art/ops/outburst.png",
  "overflight": "art/ops/overflight.jpg",
  "skyfire": "art/ops/skyfire.png",
  "rush": "art/ops/rush.png?v=ops1",
  "sandstorm": "art/ops/sandstorm.png"
};
const altEN={
  "breach": "Twin fists in the middle of a Tyranid swarm on the sand",
  "deckfight": "Jump pack jets above a deck surrounded by Tyranids",
  "redline": "Close combat on an industrial walkway",
  "crossfire": "Wrist bolters firing down a city street",
  "gargoyles": "Tracking Gargoyles above the battlements",
  "barrage": "Taking aim at a flying enemy inside the facility",
  "impact": "A close-range strike against a Tyranid Warrior",
  "ambush": "Leaping over Tyranids on a gantry",
  "outburst": "The swarm breaks around the Marine on the sand",
  "overflight": "Jet-assisted flight towards the desert fortifications",
  "skyfire": "Hovering among Tyranids under red emergency lights",
  "rush": "A jump pack dash towards the Tyranid Prime",
  "sandstorm": "A wrist bolter burst against the advancing swarm"
};
const altRU={
  "breach": "Штурмовик с парными кулаками в гуще тиранидов на песке",
  "deckfight": "Штурмовик на тяге ранца в кольце тиранидов",
  "redline": "Схватка на металлическом настиле",
  "crossfire": "Залп из наручных болтеров на городской улице",
  "gargoyles": "Стрельба по гаргульям над укреплениями",
  "barrage": "Штурмовик целится в летящего врага в цехе",
  "impact": "Удар в упор по воину тиранидов",
  "ambush": "Прыжок над тиранидами на переходе",
  "outburst": "Тираниды разлетаются вокруг штурмовика на песке",
  "overflight": "Полёт над песками к укреплениям",
  "skyfire": "Бой в парении среди тиранидов в красном свете тревоги",
  "rush": "Рывок на ранце к тираниду-прайму",
  "sandstorm": "Очередь по наступающему рою из наручного болтера"
};
const {pick}=siteLanguage;

const coop=byId('coop'),tip=byId('coop-tip');
let coopClicked=false;
function closeCoop(){
  tip.hidden=true;
  coopClicked=false;
  coop.setAttribute('aria-expanded','false');
}
function placeCoop(){
  if(tip.hidden)return;
  const r=coop.getBoundingClientRect();
  const top=Math.max(0,document.querySelector('header').getBoundingClientRect().bottom);
  if(r.bottom<=top||r.top>=innerHeight)return closeCoop();
  const center=r.left+r.width/2;
  const left=Math.max(12,Math.min(center-tip.offsetWidth/2,document.documentElement.clientWidth-tip.offsetWidth-12));
  const below=r.top-top<tip.offsetHeight+20 && innerHeight-r.bottom>r.top-top;
  tip.classList.toggle('below',below);
  tip.style.setProperty('--arrow',(center-left)+'px');
  tip.style.left=left+'px';
  tip.style.top=(below?r.bottom+10:r.top-tip.offsetHeight-10)+'px';
}
function openCoop(){
  tip.hidden=false;
  coop.setAttribute('aria-expanded','true');
  placeCoop();
}
const hint=coop.parentElement;
hint.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')openCoop()});
hint.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse'&&!coop.matches(':focus-visible'))closeCoop();
});
coop.onfocus=()=>{if(coop.matches(':focus-visible'))openCoop()};
coop.onblur=closeCoop;
coop.onclick=e=>{
  if(coopClicked||(!e.detail&&!tip.hidden))return closeCoop();
  coopClicked=true;
  openCoop();
};
document.addEventListener('pointerdown',e=>{if(!tip.hidden&&!hint.contains(e.target))closeCoop()});
document.addEventListener('focusin',e=>{if(!tip.hidden&&!hint.contains(e.target))closeCoop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCoop()});
window.addEventListener('scroll',placeCoop,{passive:true});
window.addEventListener('resize',placeCoop);
window.addEventListener('blur',closeCoop);

// Clone before the language switcher and changelog bind their controls.
const logButton=document.querySelector('.intro .log-link');
for(const row of document.querySelectorAll('article:not(.intro) .release-kicker')){
  row.append(logButton.cloneNode(true));
}
const translated=[...document.querySelectorAll('[data-ru]')].map(el=>[el,el.innerHTML]);
function translateDeck(){
  for(const [el,en] of translated) el.innerHTML=pick(en,el.dataset.ru);
  const control=byId('deck-language');
  const refocus=control.contains(document.activeElement);
  control.innerHTML=siteLanguage.controls();
  if(refocus)control.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  byId('deck').setAttribute('aria-label',pick('Last Harvest presentation','Презентация Last Harvest'));
  byId('deck').setAttribute('aria-roledescription',pick('Carousel','Карусель'));
  document.querySelector('.brand img').alt=pick('Scythes of the Emperor','Косы Императора');
  document.querySelector('nav').setAttribute('aria-label',pick('Slides','Слайды'));
  byId('infoBtn').title=byId('modalName').textContent;
  byId('infoBtn').setAttribute('aria-label',byId('infoBtn').title);
  byId('closeBtn').setAttribute('aria-label',pick('Close','Закрыть'));
  fullscreenState();
  showFrame(frame);
}
const names=['overview','bolters','melee','hover','perks'];
let page=0, frame=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let frameRequest=0;
function showFrame(n,attempt=0){
  closeCoop();
  const request=++frameRequest;
  frame=n;
  const alt=pick(altEN,altRU);
  const list=views[page], label=list[n];
  const current=art.firstElementChild;
  if(current.classList.contains(label) && current.naturalWidth){
    current.alt=alt[label];
  }else{
    // Keep the last painted frame until its replacement is decoded.
    const shot=new Image();
    shot.className='shot battle '+label;
    shot.alt=alt[label];
    shot.fetchPriority='high';
    shot.src=images[label];
    shot.decode().then(()=>{
      if(request!==frameRequest)return;
      art.replaceChildren(shot);
      if(!reduce.matches)shot.animate([{opacity:.7},{opacity:1}],{duration:180,easing:'ease-out'});
    }).catch(()=>{
      if(request===frameRequest && attempt+1<list.length)showFrame((n+1)%list.length,attempt+1);
    });
  }
  swap.querySelector('span').textContent=page===0?pick('Next view','Другой ракурс'):pick('Next image','Другой кадр');
  swap.querySelector('i').innerHTML=list.map((_,j)=>'<b class="'+(j===n?'on':'')+'"></b>').join('');
  swap.setAttribute('aria-label',swap.innerText+pick('. Image ','. Сейчас ')+(n+1)+pick(' of ',' из ')+list.length);
  swap.title=alt[label];
}
function openSlide(i,update=true){
  page=(i+slides.length)%slides.length;
  slides.forEach((s,j)=>{
    s.hidden=j!==page;
    if(j===page)chapters[j].setAttribute('aria-current','true');
    else chapters[j].removeAttribute('aria-current');
  });
  byId('num').textContent='0'+(page+1);
  showFrame(0);
  if(update){
    if(!reduce.matches)slides[page].animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
    if(document.activeElement?.classList.contains('chapter'))chapters[page].focus({preventScroll:true});
    try{history.replaceState(null,'','#'+names[page])}catch{}
    window.scrollTo(0,0);
  }
}
function fromURL(){
  const hash=location.hash.slice(1);
  if(hash==='changelog' && history.state?.fromHarvest && swap.querySelector('b'))return;
  if(hash==='builder'&&history.state?.perksFromDeck)return;
  const target=hash==='builder'?4:Math.max(0,names.indexOf(hash));
  if(target!==page||!swap.querySelector('b'))openSlide(target,false);
}
fromURL();
window.addEventListener('hashchange',fromURL);
chapters.forEach((el,i)=>el.addEventListener('click',()=>openSlide(i)));
swap.onclick=()=>showFrame((frame+1)%views[page].length);
const full=byId('expand');
function fullscreenState(){
  full.title=document.fullscreenElement?pick('Exit full screen (F)','Выйти из полноэкранного режима (F)'):pick('Full screen (F)','На весь экран (F)');
  full.setAttribute('aria-label',full.title);
  full.querySelector('use').setAttribute('href',document.fullscreenElement?'#exit':'#full');
}
translateDeck();
document.addEventListener('site-language',translateDeck);
byId('about-browse').onclick=()=>{dialog.close();byId('browse').click()};
full.hidden=!document.fullscreenEnabled;
full.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{full.hidden=true}
};
document.addEventListener('fullscreenchange',fullscreenState);
document.addEventListener('keydown',e=>{
  if(document.querySelector("dialog[open]")||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='KeyF'&&!full.hidden){full.click();return}
  if(e.key==='Home')openSlide(0);
  else if(e.key==='End')openSlide(slides.length-1);
  else if(['ArrowRight','PageDown'].includes(e.key))openSlide(page+1);
  else if(['ArrowLeft','PageUp'].includes(e.key))openSlide(page-1);
  else if(e.code==='Space'&&!e.target.closest('button,a'))openSlide(page+1);
  else return;
  e.preventDefault();
});
let touch=null;
const main=byId('deck');
main.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
main.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))openSlide(page+(dx<0?1:-1));
  touch=null;
},{passive:true});
byId('infoBtn').onclick=()=>{
  dialog.showModal();
  byId('details').scrollTop=0;
};
byId('closeBtn').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
function randomSequence(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
// Subtle paper wear on the lettering, kept separate from the game captures.
function ink(){
  const c=document.createElement('canvas'),r=randomSequence(758);
  c.width=460;c.height=380;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
  ctx.globalCompositeOperation='destination-out';
  for(let i=0;i<14500;i++){
    const x=r()*460,y=r()*380;
    ctx.fillStyle='rgba(0,0,0,'+(.03+r()**3*.68)+')';
    ctx.fillRect(x,y,.4+r()**5*1.7,.3+r()**6*1.7);
  }
  for(let i=0;i<135;i++){
    const x=r()*460,y=r()*380,w=2+r()*13;
    for(let j=0;j<20;j++){
      const dx=r()*w,dy=dx*-.35+r()*3;
      ctx.fillStyle='rgba(0,0,0,'+(.06+r()*.55)+')';
      ctx.fillRect(x+dx,y+dy,.25+r()*1.7,.3+r()*1.65);
    }
  }
  document.documentElement.style.setProperty('--distress','url('+c.toDataURL()+')');
}
ink();
function embers(){
  const c=byId('sparks'),r=randomSequence(1977);
  const w=c.offsetWidth,h=c.offsetHeight,res=Math.min(1.75,devicePixelRatio);
  c.width=w*res;c.height=h*res;
  const g=c.getContext('2d');g.scale(res,res);
  const phone=w<701;
  for(let i=0;i<(phone?96:198);i++){
    const t=r(),x=w*(phone?r():(t<.67?.3+.28*r():.84+.16*r()));
    const y=h*(.1+.75*Math.sqrt(r()));
    const sz=(.3+Math.pow(r(),4)*1.6)*(phone?.82:1);
    g.save();g.translate(x,y);g.rotate(-.8-r()*.7);
    g.globalAlpha=(.2+r()*.75)*(phone?.6:1);
    g.fillStyle=r()<.45?'#ff7b32':'#ffc165';g.shadowBlur=6*sz;g.shadowColor='#ff530f';
    g.beginPath();g.ellipse(0,0,sz*(1+r()**3*3),sz*.45,0,0,Math.PI*2);g.fill();g.restore();
  }
}
new ResizeObserver(embers).observe(byId('sparks'));

