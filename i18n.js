// Translate visible text locally. English originals stay available for switching back.
(() => {
    const dictionary = window.PORTFOLIO_AR || {};
    const textSources = new WeakMap();
    const attributeSources = new WeakMap();
    const ignored = 'script, style, pre, code, svg, kbd, samp, noscript, [data-no-translate]';
    const attributes = ['alt', 'title', 'aria-label', 'placeholder'];
    const normalize = value => value.replace(/\s+/g, ' ').trim();
    const supported = ['en', 'ar', 'fr', 'zh-CN', 'ru', 'de', 'nl', 'es', 'it', 'pt'];
    const assetRoot = new URL('.', document.currentScript.src);
    const loadedLanguages = new Map();
    function loadLanguage(code) {
        if (code === 'en' || code === 'ar') return Promise.resolve();
        if (!loadedLanguages.has(code)) loadedLanguages.set(code, new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = new URL('locale-' + code + '.js?v=about-contracts-1', assetRoot).href;
            script.onload = resolve;
            script.onerror = () => { loadedLanguages.delete(code); script.remove(); reject(new Error('Language could not be loaded')); };
            document.head.append(script);
        }));
        return loadedLanguages.get(code);
    }
    let language = 'en';
    let preferred = 'en';
    try {
        const saved = localStorage.getItem('portfolio-language');
        if (supported.includes(saved)) preferred = saved;
    } catch {}

    function translate(source) {
        if (language === 'en') return source;
        const key = normalize(source);
        const entries = language === 'ar' ? dictionary : window.PORTFOLIO_LOCALES[language];
        if (Object.hasOwn(entries, source)) return entries[source];
        if (Object.hasOwn(entries, key)) return entries[key];
        const title = key.match(/^(.+) - (Abd Ulrahman Mardini|Jaden Mardini)$/);
        if (title) return translate(title[1]) + ' - ' + (language === 'ar' ? 'عبد الرحمن مارديني' : title[2]);
        if (key === 'Munitores Technology | My Startup') return 'Munitores Technology | ' + translate('My Startup');
        const label = key.match(/^(Used in|Enlarge image|Open full-size image): (.+)$/);
        if (label) return translate(label[1]) + ': ' + translate(label[2]);
        const skill = key.split(': view ');
        if (skill.length === 2) return translate(skill[0]) + ' — ' + translate('View project') + ': ' + translate(skill[1]);
        return source;
    }

    window.portfolioTranslate = translate;

    function translateText(node) {
        if (!node.parentElement || node.parentElement.closest(ignored) || !node.nodeValue.trim()) return;
        let record = textSources.get(node);
        if (!record || node.nodeValue !== record.rendered) {
            record = { source: node.nodeValue, rendered: node.nodeValue };
            textSources.set(node, record);
        }
        const source = record.source;
        let result = source;
        if (language !== 'en') {
            const key = normalize(source);
            const translated = key === 'References' && node.parentElement.classList.contains('meta-tag')
                ? ({ ar: 'المراجع', 'zh-CN': '引用', ru: 'Ссылки', de: 'Referenzen', fr: 'Références', es: 'Referencias', pt: 'Referências', it: 'Riferimenti', nl: 'Referenties' })[language]
                : translate(key);
            result = source.match(/^\s*/)[0] + translated + source.match(/\s*$/)[0];
        }
        if (node.nodeValue !== result) node.nodeValue = result;
        record.rendered = result;
    }

    function translateAttributes(element) {
        if (element.closest(ignored)) return;
        let records = attributeSources.get(element);
        if (!records) { records = {}; attributeSources.set(element, records); }
        attributes.forEach(name => {
            const value = element.getAttribute(name);
            if (!value) return;
            let record = records[name];
            if (!record || value !== record.rendered) record = records[name] = { source: value, rendered: value };
            const next = language === 'en' ? record.source : translate(record.source);
            if (value !== next) element.setAttribute(name, next);
            record.rendered = next;
        });
    }

    let observer;
    let scheduled = false;
    const originalTitle = document.title;
    function applyLanguage() {
        observer?.disconnect();
        const changed = document.documentElement.lang !== language;
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        if (changed || language !== 'en') {
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) translateText(walker.currentNode);
            document.body.querySelectorAll('[alt], [title], [aria-label], [placeholder]').forEach(translateAttributes);
        }
        document.title = language === 'en' ? originalTitle : translate(originalTitle);
        const select = document.getElementById('language-switch');
        select?.querySelectorAll('[data-language]').forEach(option => {
            option.setAttribute('aria-pressed', String(option.dataset.language === language));
        });
        if (changed) document.dispatchEvent(new Event('portfolio-language-change'));
        observer?.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
    }

    async function initialize() {
        const select = document.getElementById('language-switch');
        const status = document.querySelector('.language-options small');
        let selection = 0;
        select?.addEventListener('click', async event => {
            const option = event.target.closest('[data-language]');
            if (!option || !select.contains(option)) return;
            const selected = option.dataset.language;
            if (!supported.includes(selected)) return;
            const request = ++selection;
            select.querySelectorAll('button').forEach(button => button.disabled = true);
            if (status) status.textContent = translate('Loading language...');
            try {
                await loadLanguage(selected);
                if (request !== selection) return;
                language = selected;
                try { localStorage.setItem('portfolio-language', language); } catch {}
                applyLanguage();
                document.querySelector('.language-menu').open = false;
                if (status) status.textContent = translate('Choose your language.');
            } catch {
                applyLanguage();
                if (status) status.textContent = translate('Could not load this language. Please try again.');
            } finally { select.querySelectorAll('button').forEach(button => button.disabled = false); }
        });
        try {
            await loadLanguage(preferred);
            if (!selection) language = preferred;
        } catch { /* Keep the English page usable if the locale is unavailable. */ }
        if (status && !selection) status.textContent = translate('Choose your language.');
        observer = new MutationObserver(records => {
            if (scheduled || records.every(({target}) =>
                (target.parentElement && target.nodeType === Node.TEXT_NODE ? target.parentElement : target)
                    .closest?.(ignored))) return;
            scheduled = true;
            queueMicrotask(() => { scheduled = false; applyLanguage(); });
        });
        applyLanguage();
    }
    window.addEventListener('pageshow', async event => {
        if (!event.persisted) return;
        try {
            const saved = localStorage.getItem('portfolio-language');
            if (!supported.includes(saved) || saved === language) return;
            await loadLanguage(saved);
            if (saved !== localStorage.getItem('portfolio-language')) return;
            language = saved;
            applyLanguage();
            const status = document.querySelector('.language-options small');
            if (status) status.textContent = translate('Choose your language.');
        } catch { /* Keep the restored page usable if storage or the locale is unavailable. */ }
    });
    if (document.readyState === 'complete') initialize();
    else document.addEventListener('DOMContentLoaded', initialize, { once: true });
})();
