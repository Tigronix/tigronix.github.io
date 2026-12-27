(() => {
  'use strict';
  const repo = 'Tigronix/tigronix.github.io';
  const file = 'LastHarvest.zip';
  const panel = document.getElementById('download');
  const link = document.getElementById('mod-zip');
  const status = document.getElementById('release-status');
  const fallback = document.getElementById('release-list');
  const { pick } = siteLanguage;
  let archive;

  function render() {
    const state = panel.dataset.state;
    const failed = state === 'error';
    fallback.hidden = !failed;
    status.hidden = failed;
    link.setAttribute('aria-describedby', failed ? fallback.id : status.id);
    if (archive) {
      const size = new Intl.NumberFormat(siteLanguage.current, {maximumFractionDigits: 1})
        .format(archive.bytes / 1048576);
      status.textContent = archive.tag + ' · ' + size + pick(' MiB', ' МиБ');
      link.href = archive.url;
      link.removeAttribute('aria-disabled');
    } else {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
      status.textContent = state === 'pending' ? pick('Checking releases…', 'Проверяем релизы…')
        : pick('In development', 'В разработке');
    }
  }

  // This Pages repository also hosts other projects. Match the exact ZIP,
  // skip previews, and pin the URL to the version shown beside the button.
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
  document.addEventListener('site-language', render);
  render();
  check();
})();
