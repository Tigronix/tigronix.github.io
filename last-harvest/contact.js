'use strict';
const businessContact = (() => {
  const address = 'tigronixbusiness@gmail.com';
  const { pick } = siteLanguage;
  const copyIcon = '<rect x="8" y="8" width="12" height="13" rx="1"/><path d="M5 16H3V3h12v2"/>';
  const checkIcon = '<path d="m3 12 6 6L21 5"/>';
  const emailIcon = '<rect x="2" y="4.5" width="20" height="15" rx="1.5"/><path d="m3 6 9 7 9-7"/>';
  function bind(root) {
    for (const contact of root.querySelectorAll('.business-contact')) {
      const label = pick('Business enquiries','Для связи и сотрудничества');
      const copyText = pick('Copy email address','Скопировать адрес');
      const write = pick('Write to Tigronix','Написать Tigronix');
      contact.innerHTML = `
        <button type="button" class="copy-email" title="${copyText}" aria-label="${copyText} · ${address}">
          <span class="contact-label" role="status">${label}</span>
          <span class="contact-address">${address}</span>
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${copyIcon}</svg>
        </button>
        <a class="write-email" href="mailto:${address}" title="${write}" aria-label="${write}">
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${emailIcon}</svg>
        </a>`;
      const button = contact.querySelector('.copy-email');
      const caption = button.querySelector('.contact-label');
      const icon = button.querySelector('svg');
      let reset;
      button.onclick = async () => {
        let copied = false;
        try {
          await navigator.clipboard.writeText(address);
          copied = true;
        } catch {
          const range = document.createRange();
          range.selectNodeContents(button.querySelector('.contact-address'));
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          try { copied = document.execCommand('copy'); } catch { /* Leave the email selected. */ }
          if (copied) selection.removeAllRanges();
        }
        icon.innerHTML = copied ? checkIcon : copyIcon;
        caption.textContent = copied ? pick('Email copied','Адрес скопирован') : pick('Select and copy','Выделите и скопируйте');
        clearTimeout(reset);
        reset = setTimeout(() => {caption.textContent = label;icon.innerHTML = copyIcon}, 2400);
      };
    }
  }
  bind(document);
  document.addEventListener('site-language', () => bind(document));
  return { bind };
})();
