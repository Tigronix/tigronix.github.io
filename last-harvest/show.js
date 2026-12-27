'use strict';
const byId=id=>document.getElementById(id);
const chapters=[...document.querySelectorAll('.chapter')];
const slides=[...document.querySelectorAll('article')];
const dialog=byId('more'),swap=byId('swap'),art=byId('art');
const views=[
  ['assault','front','pack'],
  ['bolters','fire','aim'],
  ['crowd','strike','wave'],
  ['flight','charge','aim'],
  ['duel','front','pack']
];
const altEN={
  assault:'Assault Marine in black and yellow armour with twin power fists and bolters',
  front:'Front view of the twin power fists and all four barrels',
  pack:'Jump pack and black cloak seen from behind',
  bolters:'Close-up of the double-barrelled bolters on both gauntlets',
  fire:'Bolter fire against Tyranids',
  aim:'Over-the-shoulder view of the Assault Marine firing in mid-air',
  crowd:'A strike in a swarm of Tyranids in the training hall',
  strike:'Assault Marine striking a Tyranid Warrior in melee',
  wave:'A Power Wave bursting through the swarm',
  flight:'Assault Marine hovering in front of a Tyranid',
  charge:'Assault Marine flying low between Tyranids',
  duel:'Assault Marine within striking distance of a Tyranid'
};
const altRU={
  assault:'Штурмовик в чёрно-жёлтой броне с двумя силовыми кулаками и болтерами',
  front:'Парные силовые кулаки и все четыре ствола, вид спереди',
  pack:'Прыжковый ранец и чёрный плащ со спины',
  bolters:'Крепления двуствольных болтеров на обеих перчатках крупным планом',
  fire:'Огонь из болтеров по тиранидам',
  aim:'Стрельба в парении из-за плеча штурмовика',
  crowd:'Удар в толпе тиранидов в зале симулятора',
  strike:'Штурмовик атакует воина тиранидов вблизи',
  wave:'Вспышка силового удара среди тиранидов',
  flight:'Штурмовик зависает перед тиранидом на тяге прыжкового ранца',
  charge:'Штурмовик пролетает над полом между тиранидами',
  duel:'Штурмовик на дистанции удара от тиранида'
};
const {pick}=siteLanguage;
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
function showFrame(n){
  frame=n;
  const alt=pick(altEN,altRU);
  const list=views[page], label=list[n], combat=!['assault','front','bolters','pack'].includes(label);
  art.classList.toggle('combat',combat);
  if(!art.firstElementChild?.classList.contains(label)){
    const shot=new Image();
    shot.className='shot '+label+(combat?' battle':'');
    shot.src='art/'+label+(label==='bolters'?'.png':'.jpg');
    art.replaceChildren(shot);
    if(!reduce.matches)shot.animate([{opacity:.1},{opacity:1}],{duration:270,easing:'ease-out'});
  }
  art.firstElementChild.alt=alt[label];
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

