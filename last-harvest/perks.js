(function harvestPlanner(){
  'use strict';
  const page=document.getElementById('builder'), single=page.hasAttribute('data-standalone');
  const q=sel=>page.querySelector(sel), all=sel=>[...page.querySelectorAll(sel)];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const prose=s=>esc(s).replace(/(\d) (м|%|с)(?=[ .,]|$)/g,'$1\u00a0$2');
  const trees=['bolter','fist'];
  const {pick}=siteLanguage;
  const englishTrees=localiseTrees(harvestTrees);
  let data, models, labels, tiers, states;
  function setLanguage(){
    data=pick(englishTrees,harvestTrees);
    const previous=models;
    models=data.map((tree,i)=>{
      const next=perkSelection(tree);
      if(previous)next.load({bolterPath:previous[i].path('bolter'),fistPath:previous[i].path('fist')});
      return next;
    });
    labels=pick({bolter:'Bolters',fist:'Power fists',ranged:'Ranged',melee:'Melee',both:'Hybrid'},{bolter:'Болтеры',fist:'Силовые кулаки',ranged:'Стрельба',melee:'Ближний бой',both:'Смешанный бой'});
    tiers=pick({COMMON:'Standard',MASTERCRAFTED:'Master-crafted',ARTIFICER:'Artificer',RELIC:'Relic'},{COMMON:'Стандарт',MASTERCRAFTED:'Мастер',ARTIFICER:'Крафт',RELIC:'Реликт'});
    states=pick({taken:'Selected',locked:'Locked',closed:'Blocked',open:'Available'},{taken:'Выбран',locked:'Не открыт',closed:'Закрыт выбором',open:'Доступен'});
  }
  const presets=['shooter','fortress','raid','ram'];
  const icons={
    shooter:'<circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="2"/><path d="M1 7h15m0 0h15M3 11h6m14 0h6M5 15h3m16 0h3M16 3v7m0 12v7"/>',
    fortress:'<path d="M5 5l11-3 11 3v11q0 7-11 13Q5 23 5 16zM9 10v5h14v-5M12 15v7m8-7v7m-4-12v5"/>',
    raid:'<path d="M20 2 9 18h6l-3 12 12-17h-7zM12 6H2l3 4h4m12 12h5l3 4H18"/>',
    ram:'<path d="m11 10 5 3 5-3 4 6-4 9-5 4-5-4-4-9zm-1 0L6 5 1 4l1 7 6 8m14-9 4-5 5-1-1 7-6 8M11 16l3 2m4 0 3-2m-7 5h4"/>',
    bolt:'<path d="M5 24V10l4-7 4 7v14zM5 28h8m5-4V10l4-7 4 7v14zm0 4h8M5 12h8m5 0h8"/>',
    knuckle:'<path d="M8 28 3 16l2-4 3 1V7a3 3 0 0 1 6 0V5a3 3 0 0 1 6 0v2a3 3 0 0 1 6 0v2q5-2 4 4l-2 9-4 6zM8 13l6 1 1 4-6 1m5-12v5m6-5v7m6-5v6M7 24h19"/>',
    reset:'<path d="M7 9a11 11 0 1 1-2 11M6 3v8h8"/>',
    close:'<path d="M6 6l20 20M26 6 6 26"/>',
    check:'<path d="m5 17 7 7L27 8" stroke-width="4"/>',
    lock:'<rect x="7" y="13" width="18" height="14" rx="1"/><path d="M11 13V9a5 5 0 0 1 10 0v4m-5 5v4"/>',
    key:'<path d="m16 1 14 15-14 15L2 16zM16 9l6 7-6 7-6-7z"/>',
    question:'<circle cx="16" cy="16" r="13"/><path d="M11 12a5 5 0 1 1 7 4.5q-2 .5-2 3M16 23v1"/>',
    warning:'<path d="M16 3 1 29h30zM16 12v7m0 4v1"/>',
    plus:'<path d="M16 5v22M5 16h22"/>'
  };
  const icon=k=>`<svg viewBox="0 0 32 32" class="p-icon" aria-hidden="true">${icons[k]}</svg>`;
  const phone=matchMedia('(max-width:740px)');
  const narrow=matchMedia('(max-width:1139px)');
  let variant, model, focused, drawn=false, raf=0;
  function renderShell(){
    setLanguage();
    page.innerHTML=`
      <div class="p-top"><div class="p-wrapper p-heading">
        <img class="p-emblem" alt="${pick('Scythes of the Emperor','Косы Императора')}" src="crest.svg?v=2">
        <div class="p-titles"><span>Last Harvest</span><h1 id="builder-title" tabindex="-1" autofocus>${pick('Perk trees','Деревья перков')}</h1></div>
        <div class="business-contact"></div>
        <div class="p-actions">
          <label class="p-options"><select aria-label="${pick('Perk layout','Схема перков')}" id="scheme"><option value="0">${pick('Current trees','Текущая схема')}</option><optgroup label="${pick('Archive','Архив')}">${data.slice(1).map((v,i)=>`<option value="${i+1}">${esc(v.name)}</option>`).join('')}</optgroup></select></label>
          <button type="button" class="p-help" aria-label="${pick('How to choose perks','Как выбрать перки')}" aria-expanded="false" aria-controls="help-text">${icon('question')}<span>${pick('How to play','Как выбрать')}</span></button>
          <a class="get-mod" href="#download" data-download></a>
          ${siteLanguage.controls()}
          <button type="button" class="p-back" aria-label="${pick('Back to slides','К презентации')}" title="${pick('Back to slides','К презентации')} (Esc)"><span>${pick('Back to slides','К презентации')}</span>${icon('close')}</button>
        </div>
      </div></div>
      <div class="p-wrapper p-content">
        <div id="archive-note" hidden></div>
        <div id="help-text" hidden></div>
        <div class="p-presets" aria-label="${pick('Preset builds','Готовые сборки')}" role="group"></div>
        <div class="p-summary" aria-live="polite"></div>
        <div class="p-layout">
          <div class="p-maps">
            <div class="p-legend">${['ranged','melee','both'].map(k=>`<span><i class="kind ${k}"></i>${labels[k]}</span>`).join('')}<span class="p-example">${icon('check')}${pick('Selected','Выбран')}</span><span>${icon('lock')}${pick('Locked','Не открыт')}</span><span>${icon('close')}${pick('Blocked','Закрыт')}</span></div>
            <div id="perk-maps"></div>
          </div>
          <aside class="p-aside" aria-label="${pick('Perk description','Описание перка')}">
            <button type="button" class="p-dismiss" aria-label="${pick('Hide description','Скрыть описание')}">${icon('close')}</button>
            <div id="perk-card"></div>
          </aside>
        </div>
      </div>`;
    businessContact.bind(page);
    harvestRelease.bind(page);
    q('#scheme').onchange=e=>renderVariant(+e.target.value);
    q('.p-help').onclick=()=>{
      const el=q('#help-text');el.hidden=!el.hidden;
      q('.p-help').setAttribute('aria-expanded',String(!el.hidden));
      page.scrollTop=0;hideDetail();
    };
    q('.p-back').onclick=back;
  }
  function mount(){
    renderShell();
    page.addEventListener('pointermove',e=>{
      const b=e.target.closest('.p-node');
      if(!b||e.pointerType==='touch'||e.buttons||phone.matches)return;
      if(narrow.matches&&b.getBoundingClientRect().bottom>window.innerHeight*.63)return;
      describe(b.dataset.t,b.dataset.id,false);
    });
    page.addEventListener('focusin',e=>{
      const b=e.target.closest('.p-node');
      if(b?.matches(':focus-visible'))describe(b.dataset.t,b.dataset.id,false);
    });
    page.addEventListener('click',e=>{
      const btn=e.target.closest('button');
      if(!btn)return;
      const {build,clear,t,id}=btn.dataset;
      if(build!=null){
        const preset=variant.builds[+build];
        model.load(preset);paint();
        describe('bolter',preset.bolterKey,true);hideDetail();
      }else if(clear){
        model.reset(clear);paint();
        describe(clear,variant[clear][0].id,true);hideDetail();
      }else if(t&&id){
        model.click(t,id);paint();describe(t,id,true);
        if(narrow.matches)ensureVisible(btn);
      }else if(btn.classList.contains('p-dismiss'))hideDetail();
      else if(btn.classList.contains('p-expand')){
        const isOpen=q('.p-aside').classList.toggle('expanded');
        btn.textContent=isOpen?pick('Show less','Свернуть'):pick('Details','Подробнее');btn.setAttribute('aria-expanded',String(isOpen));
      }
    });
    drawn=true;
    const initial=single?harvestTrees.findIndex(v=>v.key===location.hash.slice(1)):0;
    renderVariant(Math.max(0,initial));
    document.fonts.ready.then(schedule);
    window.addEventListener('resize',schedule);
  }
  document.addEventListener('site-language',()=>{
    if(!drawn)return;
    const index=+q('#scheme').value, top=page.scrollTop;
    const help=!q('#help-text').hidden, detail=q('.p-aside').classList.contains('visible');
    const expanded=q('.p-aside').classList.contains('expanded');
    const reading=q('.p-node.reading')?.dataset;
    const refocus=page.contains(document.activeElement);
    renderShell();
    renderVariant(index);
    if(help)q('.p-help').click();
    if(reading)describe(reading.t,reading.id,true);
    if(!detail)hideDetail();
    else if(expanded)q('.p-expand').click();
    if(refocus)q('[data-lang][aria-pressed=true]').focus({preventScroll:true});
    page.scrollTop=top;
  });
  function ensureVisible(btn){
    const bounds=btn.getBoundingClientRect(),dock=q('.p-aside').getBoundingClientRect();
    const dy=bounds.bottom-dock.top+12;
    if(dy>0)page.scrollBy(0,dy);
  }
  function renderVariant(i){
    variant=data[i];model=models[i];focused=null;
    const live=i===0;
    page.dataset.scheme=variant.key;
    q('#scheme').value=i;
    const notice=q('#archive-note');notice.hidden=live;
    notice.innerHTML=live?'':`<strong>${pick('Archive','Архив')} · ${esc(variant.name)}</strong> ${pick('This early design uses different rules from the current mod.','Это ранний вариант. В установленном моде действуют другие правила.')} <button data-live>${pick('Return to current trees','Вернуть текущую схему')}</button>`;
    if(!live)q('[data-live]').onclick=()=>renderVariant(0);
    if(single&&location.hash!==(i?'#'+variant.key:'')){
      try{history.replaceState(null,'',i?'#'+variant.key:location.pathname+location.search)}catch{}
    }
    q('#help-text').innerHTML=`<div><h2>${pick('Plan your build','Как собрать комплект')}</h2><p>${pick('Start with a preset or choose “Clear all” for either weapon. Hover over a perk to read its effect. Click to select or remove it. On a phone, tap a perk and open “Details”.','Начните с готовой сборки или нажмите «Снять всё» у нужного оружия. Наведите курсор на перк, чтобы прочитать описание. Нажмите, чтобы взять или снять его. На телефоне нажмите на перк, затем откройте «Подробнее».')}</p>
    <p>${pick('Removing a prerequisite also removes any perks that depend on it. Choices here do not affect your in-game loadout.','Если снять предыдущий перк, зависимые от него перки тоже снимутся. Подбор на сайте не меняет снаряжение в игре.')}</p></div>
    <div><h2>${pick('How forks work','Как работают развилки')}</h2><p>${live?pick('One branch favours shooting and the other favours melee. At the third step, cross to the other branch or take a side perk. You can pick only one of the two key perks at the end of each tree.','Одна ветка усиливает стрельбу, другая — ближний бой. На третьем шаге можно перейти на другую ветку или взять боковой перк. В конце каждого дерева доступен только один из двух ключевых перков.'):esc(variant.idea)+' '+esc(variant.sacrifice)}</p><p>${live?pick('The bolters carry 150 rounds, about 19 seconds of continuous fire, with no reload. The jump pack holds two charges and the fists hold up to four. A blast knocks enemies back 7 metres. A charged attack sends a wave 20 metres. Heavy attacks charge 30% faster than usual.','У болтеров 150 патронов без перезарядки. Этого хватает примерно на 19 секунд огня. У ранца два заряда, у кулаков до четырёх. Взрыв отбрасывает врагов на 7 м, а волна заряженного удара бьёт на 20 м. Тяжёлые удары заряжаются на 30 % быстрее обычного.'):esc(variant.weak)}</p></div>`;
    q('.p-presets').innerHTML=variant.builds.map((b,k)=>`<button data-build="${k}" type="button">${icon(presets[k])}<span><b>${esc(b.name)}</b><small>${esc(model.node('bolter',b.bolterKey).name)} + ${esc(model.node('fist',b.fistKey).name)}</small></span></button>`).join('');
    observer.disconnect();
    q('#perk-maps').innerHTML=trees.map(treeHTML).join('');
    all('.p-grid').forEach(el=>observer.observe(el));
    paint();describe('bolter',model.keyOf('bolter')||variant.bolter[0].id,true);
    hideDetail();page.scrollTop=0;
  }
  function treeHTML(t){
    const nodes=variant[t], cols=Math.max(...nodes.map(n=>n.col));
    const rows=['side_top','top','bottom','side_bottom'].filter(r=>nodes.some(n=>n.row===r));
    const sides=new Set(nodes.filter(n=>n.row.startsWith('side_')).map(n=>n.col));
    const levels=new Map();
    for(const n of nodes){
      if(!levels.has(n.tier))levels.set(n.tier,[n.col,n.col]);
      levels.get(n.tier)[1]=n.col;
    }
    const asks=variant[t+'Asks']||{};
    return `<section class="p-board" aria-labelledby="heading-${t}">
      <div class="p-board-head">${icon(t==='fist'?'knuckle':'bolt')}<h2 id="heading-${t}">${labels[t]}</h2><span class="p-count" id="count-${t}"></span><button type="button" data-clear="${t}">${icon('reset')}${pick('Clear all','Снять всё')}</button></div>
      <div class="p-grid" data-weapon="${t}" style="--cols:${cols}">
      <svg class="p-lines" aria-hidden="true"></svg>
      ${[...levels].map(([key,[a,b]])=>`<div class="p-tier" style="grid-column:${a}/${b+1}">${tiers[key]}</div>`).join('')}
      ${Object.entries(asks).map(([col,text])=>`<div class="p-question" style="grid-column:${col}">${esc(text)}</div>`).join('')}
      ${nodes.map(n=>{
        const side=n.row.startsWith('side_'), upper=n.row.endsWith('top');
        const mobileRow=n.col+[...sides].filter(c=>c<n.col).length+(side?1:0);
        const row=rows.indexOf(n.row)+2+(Object.keys(asks).length?1:0);
        return `<button type="button" class="p-node ${n.size} ${side?'side':''}" data-id="${n.id}" data-t="${t}" style="--c:${n.col};--r:${row};--mc:${upper?1:2};--mr:${mobileRow}" aria-label="${esc(n.name)}">
          <i class="kind ${n.kind}" aria-hidden="true"></i><span>${esc(n.name)}</span><i class="mark" aria-hidden="true"></i>
          ${n.deal||n.price?`<i class="cost" aria-label="${pick('Trade-off','Есть цена')}">${icon('warning')}</i>`:''}
        </button>`;
      }).join('')}
      </div></section>`;
  }
  function paint(){
    all('.p-node').forEach(b=>{
      const {t,id}=b.dataset,n=model.node(t,id),s=model.state(t,n);
      b.dataset.s=s;b.setAttribute('aria-pressed',String(s==='taken'));
      b.setAttribute('aria-description',`${labels[n.kind]}. ${states[s]}. ${n.effect}`);
      b.querySelector('.mark').innerHTML=icon({taken:'check',locked:'lock',closed:'close',open:'plus'}[s]);
    });
    for(const t of trees){
      q('#count-'+t).textContent=`${model.path(t).length} ${pick('of','из')} ${variant[t].length}`;
      q(`[data-clear="${t}"]`).disabled=!model.path(t).length;
    }
    all('[data-build]').forEach((b,i)=>b.setAttribute('aria-pressed',String(model.matches(variant.builds[i]))));
    const build=variant.builds.find(x=>x.bolterKey===model.keyOf('bolter')&&x.fistKey===model.keyOf('fist'));
    q('.p-summary').innerHTML=build?`<strong>${esc(build.name)}</strong> ${prose(build.play)}`:`<strong>${pick('Custom build','Своя сборка')}</strong> ${pick('Select one key perk at the end of each tree to see how they work together.','Выберите по одному ключевому перку в конце каждого дерева, чтобы узнать, как они сочетаются.')}`;
    schedule();
  }
  function hideDetail(){q('.p-aside').classList.remove('visible','expanded');page.classList.remove('with-detail')}
  function describe(t,id,force){
    if(!force&&focused===t+id&&(!narrow.matches||q('.p-aside').classList.contains('visible')))return;
    focused=t+id;
    const n=model.node(t,id),s=model.state(t,n),can=model.canTake(t,id);
    const parents=model.parents(t,id).filter(p=>!n.blocks.includes(p.id));
    const blockers=n.blocks.filter(k=>model.path(t).includes(k));
    const names=(ids,sep=', ')=>ids.map(k=>pick('“','«')+esc(model.node(t,k).name)+pick('”','»')).join(sep);
    const cost=n.price?`<p class="p-cost">${icon('warning')}<span>${prose(n.price[0].toUpperCase()+n.price.slice(1))}</span></p>`:'';
    const extra=[];
    if(s==='closed')extra.push(pick('Blocked by ','Закрыт перком ')+names(blockers)+'.');
    else if(n.blocks.length)extra.push(pick('Blocks ','Закрывает ')+names(n.blocks)+'.');
    if(!can&&s!=='taken'&&parents.length)extra.push(pick('First select ','Сначала выберите ')+names(parents.map(x=>x.id),pick(' or ',' или '))+'.');
    if(s==='closed'&&can)extra.push(pick('Click to switch branches.','Нажмите, чтобы сменить ветку.'));
    all('.p-node').forEach(el=>el.classList.toggle('reading',el.dataset.id===id&&el.dataset.t===t));
    const en=n.en&&siteLanguage.current==='ru'?`<details class="p-en"><summary>Текст в игре</summary><p lang="en"><b>${esc(n.en.name)}</b> · ${esc(n.en.effect)} ${esc(n.en.price||'')}</p></details>`:'';
    const card=q('#perk-card');
    card.innerHTML=`<div class="p-portrait ${t}"><span>${labels[t]}</span></div>
      <div class="p-copy">
        <div class="p-meta"><span><i class="kind ${n.kind}"></i>${labels[n.kind]}</span><b data-state="${s}">${states[s]}</b></div>
        <h2>${esc(n.name)}</h2>
        <div class="p-level">${tiers[n.tier]}${n.size==='key'?' · '+pick('Key perk','Ключевой перк'):n.size==='fork'?' · '+pick('Fork','Развилка'):''}</div>
        <p class="p-effect">${prose(n.effect)}</p>
        <div class="p-require">${extra.map(x=>`<p>${x}</p>`).join('')}</div>
        <div class="p-extra">${cost}<div class="p-why"><h3>${pick('In combat','В бою')}</h3><p>${prose(n.why)}</p></div>${en}</div>
        <button class="p-expand" aria-expanded="false">${pick('Details','Подробнее')}</button>
      </div>`;
    const aside=q('.p-aside');
    aside.classList.remove('expanded');aside.classList.add('visible');
    page.classList.add('with-detail');aside.scrollTop=0;
  }
  function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(drawLines)}
  function drawLines(){
    if(!page.open)return;
    for(const grid of all('.p-grid')){
      const t=grid.dataset.weapon, box=grid.getBoundingClientRect(),pos={},seen=new Set(),paths=[];
      grid.querySelectorAll('.p-node').forEach(btn=>{
        const b=btn.getBoundingClientRect();
        pos[btn.dataset.id]={l:b.left-box.left,r:b.right-box.left,y:b.top-box.top+b.height/2,x:b.left-box.left+b.width/2,t:b.top-box.top,b:b.bottom-box.top,on:btn.dataset.s==='taken'};
      });
      for(const n of variant[t])for(const id of n.unlocks){
        const dest=model.node(t,id),key=[n.id,id].sort().join('/');
        if(seen.has(key))continue;
        seen.add(key);
        const a=pos[n.id],b=pos[id],on=a.on&&b.on;
        let d;
        const across=(u,v)=>u.x<v.x?`M${u.r} ${u.y}H${v.l}`:`M${u.l} ${u.y}H${v.r}`;
        const down=(u,v)=>u.y<v.y?`M${u.x} ${u.b}V${v.t}`:`M${u.x} ${u.t}V${v.b}`;
        if(!phone.matches)d=n.col===dest.col?down(a,b):across(a,b);
        else if(n.col===dest.col)d=n.row.startsWith('side')||dest.row.startsWith('side')?down(a,b):across(a,b);
        else if(b.t-a.b>48){
          const x=a.x<box.width/2?2:box.width-2;
          const from=a.x<box.width/2?a.l:a.r,to=b.x<box.width/2?b.l:b.r;
          d=`M${from} ${a.y}H${x}V${b.y}H${to}`;
        }else d=down(a,b);
        paths.push(`<path d="${d}" class="${on?'lit':''}"/>`);
      }
      grid.querySelector('svg').innerHTML=paths.join('');
    }
  }
  const observer=new ResizeObserver(schedule);
  function open(){
    if(!drawn)mount();
    if(!page.open)page.showModal();
    if(narrow.matches)hideDetail();
    page.scrollTop=0;schedule();
  }
  function back(){
    if(single){location.href='index.html'+location.search+'#perks';return}
    if(history.state?.perksFromDeck)history.back();
    else{
      try{history.replaceState(null,'','#perks')}catch{}
      page.close();
    }
  }
  function sync(){
    if(single||location.hash==='#builder')open();
    else if(page.open)page.close();
  }
  page.addEventListener('cancel',e=>{
    e.preventDefault();
    if(narrow.matches&&q('.p-aside').classList.contains('visible'))hideDetail();
    else if(!q('#help-text').hidden)q('.p-help').click();
    else back();
  });
  const button=document.getElementById('browse');
  if(button)button.onclick=()=>{
    try{history.pushState({perksFromDeck:true},'','#builder')}catch{}
    open();
  };
  // A language change updates the query as well as the hash on history traversal.
  window.addEventListener('popstate',sync);
  window.addEventListener('hashchange',sync);sync();
})();
