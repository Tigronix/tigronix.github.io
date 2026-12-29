'use strict';
const harvestRelease = (() => {
  const { pick } = siteLanguage;
  const repo = 'Tigronix/tigronix.github.io';
  const file = 'last_harvest.pak';
  const steam = 'https://steamcommunity.com/sharedfiles/filedetails/?id=3864658857';
  const nexus = 'https://www.nexusmods.com/warhammer40000spacemarine2/mods/681?tab=files';
  // Keep the verified file available even if the public GitHub API is rate-limited.
  let version = harvestHistory[0].version;
  const fileURL = () => 'https://github.com/' + repo + '/releases/download/last-harvest-v' + version + '/' + file;
  const svg = path => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
  const download = svg('M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6');
  const external = svg('M5 19 19 5M6 5h13v13');
  let active;
  function close() {
    if (!active) return;
    active.querySelector('.download-options').hidden = true;
    active.querySelector('button').setAttribute('aria-expanded','false');
    active = null;
  }
  function position() {
    if (!active) return;
    const menu = active.querySelector('.download-options');
    const box = active.getBoundingClientRect();
    const bounds = active.closest('dialog')?.getBoundingClientRect();
    const left = Math.max(0, bounds?.left || 0) + 8;
    const right = Math.min(innerWidth, bounds?.right || innerWidth) - 8;
    const bottom = Math.min(innerHeight, bounds?.bottom || innerHeight);
    menu.style.maxWidth = (right - left) + 'px';
    menu.style.left = Math.max(left, Math.min(box.right, right) - menu.offsetWidth) - box.left - 1 + 'px';
    menu.style.maxHeight = Math.max(60, bottom - box.bottom - 14) + 'px';
  }
  function open(control) {
    close();
    active = control;
    control.querySelector('.download-options').hidden = false;
    control.querySelector('button').setAttribute('aria-expanded','true');
    position();
  }
  function bind(root) {
    for (const control of root.querySelectorAll('.get-mod')) {
      const id = 'sources-' + (control.closest('dialog')?.id || 'deck');
      const more = pick('Other download options','Другие способы скачивания');
      const label = pick('Download','Скачать');
      control.innerHTML = `
        <a data-download href="${steam}" target="_blank" rel="noopener" title="Steam Workshop" aria-label="${label} · Steam Workshop">${download}<span>${label}</span></a>
        <button type="button" class="download-toggle" aria-label="${more}" title="${more}" aria-controls="${id}" aria-expanded="false">${svg('m6 9 6 6 6-6')}</button>
        <div class="download-options" id="${id}" hidden>
          <a href="${nexus}" target="_blank" rel="noopener"><span>Nexus Mods<small>${pick('ZIP with installation guides','ZIP с инструкциями')}</small></span>${external}</a>
          <a class="download-pak" href="${fileURL()}"><span>GitHub<small>${pick('Direct download','Скачать напрямую')} · PAK · <b>${version}</b></small></span>${download}</a>
        </div>`;
      control.querySelector('button').onclick = () => active === control ? close() : open(control);
      control.onkeydown = event => {
        if (event.key === 'Escape' && active === control) {
          event.preventDefault();
          close();
          control.querySelector('button').focus();
        } else if (['ArrowDown','ArrowUp'].includes(event.key) && !event.target.closest('[data-download]')) {
          event.preventDefault();
          if (active !== control) open(control);
          const items = [...control.querySelectorAll('.download-options a')];
          const next = event.key === 'ArrowDown' ? 1 : -1;
          const i = items.indexOf(event.target);
          items[i < 0 ? (next > 0 ? 0 : items.length-1) : (i+next+items.length)%items.length].focus();
        }
      };
    }
  }

  // This repo is shared. Only follow newer, published Last Harvest releases with a complete PAK.
  async function check() {
    try {
      const response = await fetch('https://api.github.com/repos/' + repo + '/releases?per_page=30', {
        signal: AbortSignal.timeout(6500), credentials: 'omit', referrerPolicy: 'no-referrer'
      });
      if (!response.ok) return;
      for (const release of await response.json()) {
        const match = /^last-harvest-v(\d+\.\d+\.\d+)$/.exec(release.tag_name);
        if (!match || release.draft || release.prerelease || !release.published_at) continue;
        if (!release.assets?.some(a => a.name === file && a.state === 'uploaded' && a.size > 0)) continue;
        if (match[1].localeCompare(version, 'en', {numeric:true}) > 0) version = match[1];
      }
      for (const link of document.querySelectorAll('.download-pak')) {
        link.href = fileURL();
        link.querySelector('b').textContent = version;
      }
    } catch { /* The pinned release works without API access. */ }
  }

  document.addEventListener('click', event => {
    if (active && !active.querySelector('button').contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (active && !active.contains(event.target)) close();
  });
  document.addEventListener('close', close, true);
  document.addEventListener('site-language', () => { close(); bind(document); });
  window.addEventListener('resize', position);
  window.addEventListener('hashchange', close);
  bind(document);
  check();
  // Old links to #download still reveal all three choices.
  function deepLink() {
    if (location.hash !== '#download') return;
    const control = document.querySelector('header .get-mod');
    if (control) open(control);
  }
  window.addEventListener('hashchange', deepLink);
  deepLink();
  return { bind };
})();
