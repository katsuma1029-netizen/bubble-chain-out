(() => {
  const buttons = document.querySelectorAll('[data-language]');
  if (!buttons.length) {
    // A policy page has a fixed language; keep subsequent Home/Contact visits consistent.
    const pageLanguage = document.documentElement.lang;
    if (pageLanguage === 'ja' || pageLanguage === 'en') {
      try { localStorage.setItem('bco-site-language', pageLanguage); } catch (_) { /* Optional preference only. */ }
    }
    return;
  }
  let saved = null;
  try { saved = localStorage.getItem('bco-site-language'); } catch (_) { /* Local files may block storage. */ }
  const initial = saved === 'ja' || saved === 'en' ? saved : (navigator.language || '').toLowerCase().startsWith('ja') ? 'ja' : 'en';
  function setLanguage(language, persist) {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ja]').forEach(node => { node.hidden = language !== 'ja'; });
    document.querySelectorAll('[data-en]').forEach(node => { node.hidden = language !== 'en'; });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    document.querySelectorAll('[data-policy-link]').forEach(link => { link.href = language === 'ja' ? 'privacy-ja.html' : 'privacy-en.html'; });
    document.querySelectorAll('[data-terms-link]').forEach(link => { link.href = language === 'ja' ? 'terms-ja.html' : 'terms-en.html'; });
    if (persist) { try { localStorage.setItem('bco-site-language', language); } catch (_) { /* Optional preference only. */ } }
  }
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language, true)));
  setLanguage(initial, false);
})();
