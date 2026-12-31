'use strict';
const siteLanguage = (() => {
  const read = () => new URLSearchParams(location.search).get('lang')?.toLowerCase() === 'ru' ? 'ru' : 'en';
  let current = read();
  const pick = (en, ru) => current === 'ru' ? ru : en;
  const controls = () => `<div class="languages" role="group" aria-label="${pick('Language','Язык')}">
    <button lang="en" data-lang="en" aria-label="English" title="English" aria-pressed="${current === 'en'}">EN</button>
    <span aria-hidden="true">/</span>
    <button lang="ru" data-lang="ru" aria-label="Русский" title="Русский" aria-pressed="${current === 'ru'}">RU</button>
  </div>`;
  function updateMetadata() {
    document.documentElement.lang = current;
    document.title = document.querySelector('#builder[data-standalone]')
      ? pick('Perk Trees — Last Harvest', 'Деревья перков — Last Harvest')
      : pick('Last Harvest — Space Marine 2 Mod','Last Harvest — мод для Space Marine 2');
    document.querySelector('meta[name=description]').content = pick(
      'Last Harvest is a mod for the Assault class in Space Marine 2. Explore twin power fists, wrist-mounted bolters, hovering, new attacks and 28 perks.',
      'Last Harvest — мод для штурмовика в Space Marine 2. Два силовых кулака со встроенными болтерами, парение, новые удары и 28 перков штурмовика.'
    );
  }
  function updateURL() {
    const url = new URL(location.href);
    url.searchParams.set('lang',current);
    try {
      history.replaceState(history.state,'',url);
    } catch {
      // Some browsers restrict changing the query string of file URLs.
      location.replace(url.href);
    }
  }
  updateMetadata();
  document.addEventListener('click', event => {
    const choice = event.target.closest('button[data-lang]');
    if (!choice) return;
    if (choice.dataset.lang !== current) {
      current = choice.dataset.lang;
      updateMetadata();
      document.dispatchEvent(new Event('site-language'));
    }
    updateURL();
  });
  // Returning from the planner should retain the language picked there.
  window.addEventListener('popstate', () => {
    if (read() !== current) updateURL();
  });
  return { pick, controls, get current(){return current} };
})();
