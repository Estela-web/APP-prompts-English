
// Simple i18n loader for ES/EN using JSON files under /public/locales
document.addEventListener('DOMContentLoaded', () => {
  const LS_KEY = 'lang';
  const getPreferred = () => localStorage.getItem(LS_KEY) || (navigator.language || 'es').slice(0,2);
  const langSelect = document.getElementById('lang-switcher') as HTMLSelectElement | null;
  const text = (sel: string) => document.querySelector(sel) as HTMLElement | null;

  const setOptionTexts = (selectId: string, items: string[]) => {
    const sel = document.getElementById(selectId) as HTMLSelectElement | null;
    if (!sel || !Array.isArray(items)) return;
    const options = Array.from(sel.options);
    options.forEach((opt, idx) => {
      if (items[idx]) opt.textContent = items[idx];
    });
  };

  const setLanguage = async (lang: string) => {
    const safeLang = ['es','en'].includes(lang) ? lang : 'en';
    try {
      const res = await fetch(`/locales/${safeLang}.json`, { cache: 'no-store' });
      const t = await res.json();

      document.documentElement.lang = safeLang;
      if (t.document_title) document.title = t.document_title;

      // Header
      const h1 = text('header h1');
      if (h1) h1.textContent = t.app_title;
      const sub = text('header p');
      if (sub) sub.textContent = t.app_subtitle;

      // Labels
      const label = (forId: string) => document.querySelector(`label[for="${forId}"]`) as HTMLLabelElement | null;
      const setText = (el: Element | null, val: string) => { if (el && typeof val === 'string') (el as HTMLElement).textContent = val; };

      setText(label('area_de_negocio'), t.label_area);
      setText(label('reto'), t.label_reto);
      setText(label('tipo_de_pyme'), t.label_tipo_pyme);
      setText(label('tecnica_prompting'), t.label_tecnica);
      setText(label('tono'), t.label_tono);

      // Placeholders
      const reto = document.getElementById('reto') as HTMLInputElement | null;
      if (reto && t.placeholder_reto) reto.placeholder = t.placeholder_reto;
      const tipo = document.getElementById('tipo_de_pyme') as HTMLInputElement | null;
      if (tipo && t.placeholder_tipo_pyme) tipo.placeholder = t.placeholder_tipo_pyme;

      // Select option texts
      setOptionTexts('area_de_negocio', t.area_options);
      setOptionTexts('tecnica_prompting', t.tecnica_options);
      setOptionTexts('tono', t.tono_options);

      // Buttons
      const genText = document.querySelector('#generate-button .button-text') as HTMLElement | null;
      if (genText) genText.textContent = t.generate_button;

      // Result header
      const resTitle = text('.result-header h2');
      if (resTitle) resTitle.textContent = t.result_title;

      // Copy button
      const copyBtn = document.getElementById('copy-button') as HTMLButtonElement | null;
      if (copyBtn) {
        copyBtn.title = t.copy_title || '';
        const span = copyBtn.querySelector('span');
        if (span) span.textContent = t.copy_button;
      }

      // Default helper text
      const pre = document.getElementById('prompt-output') as HTMLElement | null;
      if (pre && t.prompt_default_text) pre.textContent = t.prompt_default_text;

      // Update selector
      if (langSelect) langSelect.value = safeLang;

      // Persist
      localStorage.setItem(LS_KEY, safeLang);
    } catch (e) {
      console.error('i18n load error', e);
    }
  };

  // Event
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      const lang = (e.target as HTMLSelectElement).value;
      setLanguage(lang);
    });
  }

  // Init
  setLanguage(getPreferred());
});
