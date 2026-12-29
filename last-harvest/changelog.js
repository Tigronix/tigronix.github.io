(() => {
  const {pick} = siteLanguage;
  const dialog = document.querySelector('#changelog');
  const list = document.querySelector('#log-list');
  const close = document.querySelector('#log-close');
  const triggers = document.querySelectorAll('.log-link');
  const node = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = text;
    return el;
  };

  function render() {
    const lang = siteLanguage.current;
    const latest = harvestHistory[0];
    document.querySelectorAll('[data-version]').forEach(el => el.textContent = latest.version);
    document.querySelector('#latest-notes').replaceChildren(
      node('h3', pick('What changed in ', 'Что изменилось в ') + latest.version, 'patch-title'),
      ...latest[lang].notes.map(text => node('p', text, 'patch-item'))
    );
    close.setAttribute('aria-label', pick('Close changelog', 'Закрыть историю изменений'));
    const format = new Intl.DateTimeFormat(pick('en-GB','ru-RU'), {
      day:'numeric', month:'long', year:'numeric', timeZone:'UTC'
    });
    list.replaceChildren(...harvestHistory.map(release => {
      const section = document.createElement('section');
      const meta = document.createElement('div');
      const date = node('time', format.format(new Date(release.date)));
      date.dateTime = release.date;
      meta.append(node('b', release.version), date);
      const points = document.createElement('ul');
      points.append(...release[lang].notes.map(text => node('li', text)));
      section.append(meta, node('h3',release[lang].title), points);
      return section;
    }));
  }
  function show() {
    if (!dialog.open) dialog.showModal();
    list.scrollTop = 0;
    list.focus({preventScroll:true});
  }
  function sync() {
    if (location.hash === '#changelog') show();
    else if (dialog.open) dialog.close();
  }
  function dismiss() {
    if (history.state?.fromHarvest) history.back();
    else {
      if (location.hash === '#changelog') history.replaceState(null,'','#overview');
      dialog.close();
    }
  }
  triggers.forEach(button => button.addEventListener('click', () => {
    button.focus({preventScroll:true});
    if (!document.querySelector('#more').open) history.pushState({fromHarvest:true},'','#changelog');
    show();
  }));
  close.onclick = dismiss;
  dialog.oncancel = event => {event.preventDefault(); dismiss()};
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismiss();
  };
  document.addEventListener('site-language',render);
  window.addEventListener('hashchange',sync);
  render();
  sync();
})();
