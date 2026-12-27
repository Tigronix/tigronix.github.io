'use strict';
const harvestRelease = (() => {
  const repo = 'Tigronix/tigronix.github.io';
  const file = 'last_harvest.pak';
  const { pick } = siteLanguage;
  const icon = '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6"/></svg>';
  const panel = document.createElement('dialog');
  panel.id = 'download';
  panel.dataset.state = 'pending';
  panel.setAttribute('aria-labelledby','download-title');
  panel.innerHTML = `
    <div class="bar"><h2 id="download-title">Last Harvest</h2>
      <button type="button" class="dismiss-download" autofocus><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m5 5 14 14m0-14L5 19"/></svg></button>
    </div>
    <div class="business-contact"></div>
    <div class="modal-body">
      <div id="release-status" role="status"></div>
      <p class="release-info"></p>
      <a class="get-mod" id="mod-file" hidden></a>
      <button class="retry-release" hidden></button>
    </div>`;
  document.body.append(panel);
  businessContact.bind(panel);
  const close = panel.querySelector('.dismiss-download');
  const retry = panel.querySelector('.retry-release');
  const status = panel.querySelector('#release-status');
  const info = panel.querySelector('.release-info');
  const direct = panel.querySelector('#mod-file');
  let archive;

  function sizeLabel() {
    const size = new Intl.NumberFormat(siteLanguage.current, {maximumFractionDigits: 1})
      .format(archive.bytes / 1048576);
    return archive.tag + ' · ' + size + pick(' MiB', ' МиБ');
  }

  function bind(root) {
    for (const link of root.querySelectorAll('[data-download]')) {
      link.innerHTML = icon + '<span>' + pick('Download','Скачать') + '</span>';
      link.href = archive ? archive.url : '#download';
      link.title = archive ? file + ' · ' + sizeLabel() : status.textContent;
      if (archive) link.removeAttribute('aria-haspopup');
      else link.setAttribute('aria-haspopup','dialog');
    }
  }

  function render() {
    const state = panel.dataset.state;
    const pending = state === 'pending', failed = state === 'error';
    close.setAttribute('aria-label',pick('Close','Закрыть'));
    retry.hidden = !failed;
    retry.textContent = pick('Try again','Повторить');
    direct.hidden = !archive;
    if (archive) {
      status.textContent = sizeLabel();
      direct.href = archive.url;
      direct.innerHTML = icon + '<span>' + pick('Download','Скачать') + ' · PAK</span>';
      info.textContent = pick('Solo Operations without bots. Back up your save before installing.','Одиночные операции без ботов. Перед установкой сделайте копию сохранения.');
    } else {
      status.textContent = pending ? pick('Checking releases…','Проверяем релизы…')
        : failed ? pick('Release check failed','Не удалось проверить релизы')
        : pick('Not yet released','Мод ещё не опубликован');
      info.hidden = pending;
      info.textContent = failed
        ? pick('Check your connection and try again.','Проверьте подключение и повторите попытку.')
        : pick('The download will be available here when Last Harvest is released. You can already explore the perk trees and plan your build.',
               'После выхода Last Harvest здесь появится файл для скачивания. А пока можно посмотреть деревья перков и собрать свой набор.');
    }
    if (archive) info.hidden = false;
    bind(document);
  }

  // This repository is shared. Only expose a completed Last Harvest asset
  // from a public stable release, never a draft, preview or source bundle.
  function findArchive(releases) {
    for (const release of releases) {
      if (release.draft || release.prerelease || !release.published_at) continue;
      const asset = release.assets.find(item =>
        item.name === file && item.state === 'uploaded' && item.size > 0);
      if (!asset) continue;
      const tag = release.tag_name;
      const url = 'https://github.com/' + repo + '/releases/download/' +
        encodeURIComponent(tag) + '/' + file;
      return { tag, bytes: asset.size, url };
    }
  }

  async function check() {
    panel.dataset.state = 'pending';
    render();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);
    try {
      const response = await fetch('https://api.github.com/repos/' + repo + '/releases?per_page=30', {
        signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer'
      });
      if (!response.ok) throw new Error('GitHub ' + response.status);
      archive = findArchive(await response.json());
      panel.dataset.state = archive ? 'ready' : 'development';
    } catch {
      panel.dataset.state = 'error';
    } finally {
      clearTimeout(timeout);
      render();
    }
  }
  function show() {
    if (!panel.open) panel.showModal();
  }
  function sync() {
    if (location.hash === '#download') show();
    else if (panel.open) panel.close();
  }
  document.addEventListener('click', event => {
    if (archive || !event.target.closest('[data-download]')) return;
    event.preventDefault();
    show();
  });
  retry.onclick = check;
  close.onclick = () => panel.close();
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    if (location.hash === '#download') history.replaceState(null,'',location.pathname+location.search);
  });
  document.addEventListener('site-language', render);
  window.addEventListener('hashchange',sync);
  check();
  if (!document.querySelector('[data-standalone]')) sync();
  return {bind};
})();
