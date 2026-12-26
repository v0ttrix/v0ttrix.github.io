// Shared navigation for every page, including project details.
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.menu-btn')?.remove();
    const links = [
        ['Home', '/'],
        ['Startup', '/pages/my-business.html'],
        ['Experience', '/pages/experience.html'], ['Projects', '/pages/projects.html'],
        ['Education', '/pages/certifications.html'],
        ['About', '/pages/about.html']
    ];
    const path = window.location.pathname;
    const currentPath = path === '/index.html' ? '/' :
        /^\/pages\/(projects\/|phone-apps[./])/.test(path) ? '/pages/projects.html' : path;
    document.body.insertAdjacentHTML('afterbegin', `
        <a class="skip-link" href="#main">Skip to content</a>
        <header class="site-header" dir="ltr"><div class="container nav-inner">
            <a class="wordmark" href="/" aria-label="Jaden Mardini, home">jm<span>.</span></a>
            <button class="dial-trigger" type="button" aria-label="Open navigation" aria-controls="rotary-nav" aria-expanded="false" aria-haspopup="dialog"><i></i></button>
            <div class="header-actions">
                <details class="language-menu" dir="ltr"><summary class="language-switch" aria-label="Choose language"><span aria-hidden="true">A &#8644; &#23383;</span><span class="language-caret" aria-hidden="true">&#9662;</span></summary><div class="language-options"><div id="language-switch" role="group" aria-label="Choose language"><button type="button" class="language-option" data-no-translate data-language="en" lang="en">English</button><button type="button" class="language-option" data-no-translate data-language="ar" lang="ar">&#1575;&#1604;&#1593;&#1585;&#1576;&#1610;&#1577;</button><button type="button" class="language-option" data-no-translate data-language="fr" lang="fr">Fran&#231;ais</button><button type="button" class="language-option" data-no-translate data-language="zh-CN" lang="zh-CN">&#31616;&#20307;&#20013;&#25991;</button><button type="button" class="language-option" data-no-translate data-language="ru" lang="ru">&#1056;&#1091;&#1089;&#1089;&#1082;&#1080;&#1081;</button><button type="button" class="language-option" data-no-translate data-language="de" lang="de">Deutsch</button><button type="button" class="language-option" data-no-translate data-language="nl" lang="nl">Nederlands</button><button type="button" class="language-option" data-no-translate data-language="es" lang="es">Espa&#241;ol</button><button type="button" class="language-option" data-no-translate data-language="it" lang="it">Italiano</button><button type="button" class="language-option" data-no-translate data-language="pt" lang="pt">Portugu&#234;s</button></div><small data-no-translate dir="auto">Choose your language.</small></div></details>
            </div>
        </div></header>`);
    if (!document.getElementById('main')) {
        const content = document.querySelector('section, .contact-page');
        if (content) { content.id ||= 'main'; document.querySelector('.skip-link').href = `#${content.id}`; }
    }
    const languageMenu = document.querySelector('.language-menu');
    document.addEventListener('click', event => { if (!languageMenu.contains(event.target)) languageMenu.open = false; });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && languageMenu.open) { event.preventDefault(); languageMenu.open = false; languageMenu.querySelector('summary').focus(); } });
    const trigger = document.querySelector('.dial-trigger');
    const sections = links;
    const dialog = document.createElement('dialog');
    dialog.id = 'rotary-nav';
    dialog.dir = 'ltr';
    dialog.setAttribute('aria-label', 'Main navigation');
    dialog.innerHTML = `
      <div class="dial-bar">
        <a class="wordmark" href="/" aria-label="Home">jm<span>.</span></a>
        <button class="dial-trigger" aria-label="Close navigation" autofocus><i></i></button>
      </div>
      <div class="dial-side">
        <div class="dial-row">
          <button class="dial-sound" aria-label="Sound effects" aria-pressed="true">SFX</button>
        </div>
        <div class="dial-stage">
          <svg aria-hidden="true" viewBox="0 0 390 560" preserveAspectRatio="none">
            <circle cx="430" cy="280" r="242" stroke="#8758f288"/>
            <circle cx="430" cy="280" r="215"/>
            <g transform="translate(430 280)">
              <circle r="188" stroke-dasharray="12 8"/>
              ${Array.from({length:90}, (_,i) =>
                `<path transform="rotate(${4*i})" d="M-242 0h${i%3 ? 5 : 13}" stroke="${i%3 ? '#675572' : '#a17cff'}"/>`).join('')}
            </g>
          </svg>
          <button type="button" class="dial-confirm" aria-label="Open selected page"><span class="dial-notch" aria-hidden="true"></span></button>
          ${sections.map(([name], i) => `<button class="dial-item"><span dir="auto">${name}</span><small>[0${i+1}]</small></button>`).join('')}
        </div>
      </div>`;
    document.body.append(dialog);
    const stage = dialog.querySelector('.dial-stage');
    const items = [...stage.querySelectorAll('.dial-item')];
    const ring = stage.querySelector('svg g');
    const sound = dialog.querySelector('.dial-sound');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const wrap = n => ((n % items.length) + items.length) % items.length;
    const stepAngle = 24;
    const distanceTo = i => wrap(i - offset + 2.5) - 2.5;
    let offset, target, selected, gesture, audio;
    // Keep the original page and its scroll position intact while browsing the dial.
    const previews = document.createElement('div');
    previews.className = 'dial-previews';
    previews.inert = true;
    dialog.prepend(previews);
    const cache = new Map();
    let visible, requested;
    // Signal the first rendered layout without waiting for every media asset.
    const host = window.frameElement;
    if (host?.parentElement?.classList.contains('dial-previews')) {
        requestAnimationFrame(() => host.dispatchEvent(new Event('preview-ready')));
    }
    const isCurrent = url => url === path || (url === '/' && path === '/index.html');
    function clearPreviews() {
        previews.replaceChildren();
        cache.clear();
        visible = requested = null;
    }
    function reveal(page) {
        if (page === visible) return;
        if (visible) visible.style.opacity = '0';
        visible = page;
        if (page) page.style.opacity = '1';
    }
    function loadPreview(index) {
        const [name, url] = sections[index];
        if (isCurrent(url)) return null;
        if (cache.has(url)) return cache.get(url);
        const page = document.createElement('iframe');
        page.tabIndex = -1;
        page.title = name;
        page.setAttribute('allow', "autoplay 'none'");
        function ready() {
            page.dataset.ready = 'true';
            if (requested === url && cache.get(url) === page && dialog.open) reveal(page);
        }
        page.addEventListener('preview-ready', ready, {once: true});
        page.onload = ready;
        page.src = url;
        cache.set(url, page);
        previews.append(page);
        return page;
    }
    function preview(url) {
        requested = url;
        const page = loadPreview(selected);
        if (!page || page.dataset.ready) reveal(page);
    }

    function preparePreviews() {
        if (navigator.connection?.saveData) return;
        // Prepare both neighbours first, then keep each destination for this menu session.
        for (let n = 1; n < sections.length; n++) {
            const distance = Math.ceil(n / 2);
            loadPreview(wrap(selected + (n % 2 ? distance : -distance)));
        }
    }

    function clickSound() {
        if (sound.getAttribute('aria-pressed') !== 'true') return;
        navigator.vibrate?.(8);
        if (!audio) return;
        const osc = audio.createOscillator(), gain = audio.createGain();
        const t = audio.currentTime;
        osc.frequency.setValueAtTime(920, t);
        osc.frequency.exponentialRampToValueAtTime(240, t + .02);
        gain.gain.setValueAtTime(.05, t);
        gain.gain.exponentialRampToValueAtTime(.001, t + .02);
        osc.connect(gain).connect(audio.destination);
        osc.start(t);
        osc.stop(t + .025);
    }
    function render(animateRing = false) {
        // On the left edge of the circle, negative rotation moves the ticks down.
        // Tween discrete inputs only. Dragging already supplies intermediate angles.
        ring.style.transition = animateRing && !reduced.matches
            ? 'transform 180ms cubic-bezier(.2,.65,.35,1)' : 'none';
        ring.style.transform = `translate(430px, 280px) rotate(${-stepAngle * offset}deg)`;
        const next = wrap(Math.round(offset));
        if (selected !== next) {
            if (selected != null) clickSound();
            selected = next;

            preview(sections[next][1]);
        }
        items.forEach((item, i) => {
            const d = distanceTo(i);
            const angle = d * Math.PI * stepAngle / 180;
            item.style.top = (50 + 38.4 * Math.sin(angle)) + '%';
            item.style.right = (6 + 31 * Math.cos(angle)) + '%';
            item.style.transform = 'translateY(-50%) scale(' + (1 - .14 * Math.abs(d)) + ')';
            item.style.opacity = Math.min(1 - .16 * Math.abs(d), (3 - Math.abs(d - .5)) * 2);
            item.setAttribute('aria-pressed', String(i === selected));
        });
    }
    function snap(to) {
        offset = target = to;
        render(true);
    }
    const tucked = { transform: 'translateX(18%) scale(.08)', opacity: 0 };
    const expanded = { transform: 'none', opacity: 1 };
    let opening, closing, fade;
    function dismiss(destination) {
        if (closing) return;
        requested = destination;
        const finish = () => {
            if (!destination) return dialog.close();
            // Keep the preview painted until the new document takes over.
            if (destination === '/' && visible?.getAttribute('src') === '/') {
                const slide = visible.contentDocument?.querySelector('#hero-project')?.dataset.slide;
                if (slide) {
                    try { sessionStorage.setItem('dial-home-slide', slide); } catch {}
                }
            }
            location.assign(destination);
        };
        if (reduced.matches) return finish();
        fade?.cancel();
        dialog.classList.add('dial-closing');
        if (!destination) previews.animate([{opacity: 1}, {opacity: 0}], {duration: 240, fill: 'forwards'});
        closing = stage.animate([expanded, tucked], {
            duration: 240, easing: 'cubic-bezier(.55,0,.85,.45)', fill: 'forwards'
        });
        closing.onfinish = finish;
    }
    dialog.oncancel = e => {
        e.preventDefault();
        dismiss();
    };
    function alignDialHeader() {
        if (!dialog.open) return;
        const button = trigger.getBoundingClientRect();
        const header = trigger.closest('.site-header').getBoundingClientRect();
        dialog.style.setProperty('--trigger-x', button.left + 'px');
        dialog.style.setProperty('--trigger-y', button.top + 'px');
        dialog.style.setProperty('--header-edge', header.bottom + 'px');
    }
    window.addEventListener('resize', alignDialHeader);
    trigger.onclick = () => {
        languageMenu.open = false;
        selected = null;
        offset = target = Math.max(0, sections.findIndex(([,url]) => url === currentPath));
        dialog.showModal();
        render();
        preparePreviews();
        alignDialHeader();
        if (!reduced.matches) {
            fade = dialog.animate([{ opacity: 0 }, { opacity: 1 }], {
                duration: 390, easing: 'ease-out'
            });
            opening = stage.animate([tucked, expanded], {
                duration: 390, easing: 'cubic-bezier(.2,1.24,.36,1)'
            });
        }
        trigger.setAttribute('aria-expanded', 'true');
        if (window.AudioContext) {
            audio ??= new AudioContext();
            audio.resume().catch(() => {});
        }
    };
    function confirmSelection() {
        const destination = sections[wrap(Math.round(target))][1];
        dismiss(destination === path || (destination === '/' && path === '/index.html') ? null : destination);
    }
    dialog.querySelector('.dial-trigger').onclick = confirmSelection;
    stage.querySelector('.dial-confirm').onclick = confirmSelection;
    dialog.onclick = e => {
        if (e.target.closest('button, a, .language-menu')) return;
        if (stage.contains(e.target) && gesture?.moved) return;
        confirmSelection();
    };
    dialog.onclose = () => {
        dialog.classList.remove('dial-closing');
        previews.getAnimations().forEach(animation => animation.cancel());
        fade?.cancel();
        opening?.cancel();
        closing?.cancel();
        closing = null;
        languageMenu.open = false;
        clearPreviews();
        gesture = null;
        trigger.setAttribute('aria-expanded', 'false');
    };
    dialog.querySelector('.dial-row').prepend(languageMenu);
    document.addEventListener('portfolio-language-change', () => {
        if (!dialog.open) return;
        clearPreviews();
        preview(sections[selected][1]);
        preparePreviews();
    });
    // Closing on pagehide exposes the original page during the navigation snapshot.
    window.addEventListener('pageshow', event => {
        if (event.persisted && dialog.open) dialog.close();
    });
    sound.onclick = () => {
        const on = sound.getAttribute('aria-pressed') !== 'true';
        sound.setAttribute('aria-pressed', String(on));
        sound.textContent = on ? 'SFX' : 'Muted';
        if (on) clickSound();
    };
    items.forEach((item, i) => {
        item.onclick = e => {
            if (closing || (e.detail && gesture?.moved)) return;
            if (i === selected && i === wrap(Math.round(target))) confirmSelection();
            else snap(Math.round(offset + distanceTo(i)));
        };
    });
    dialog.onkeydown = e => {
        if (closing || languageMenu.open) return;
        if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
        e.preventDefault();
        snap(Math.round(target) + (e.key === 'ArrowDown' ? 1 : -1));
        items[wrap(Math.round(target))].focus({preventScroll: true});
    };
    let wheelDelta = 0;
    dialog.addEventListener('wheel', e => {
        if (closing || languageMenu.contains(e.target) || e.ctrlKey) return;
        e.preventDefault();
        if (Math.sign(e.deltaY) !== Math.sign(wheelDelta)) wheelDelta = 0;
        wheelDelta += e.deltaMode ? e.deltaY * 40 : e.deltaY;
        if (Math.abs(wheelDelta) < 45) return;
        snap(Math.round(target) + Math.sign(wheelDelta));
        wheelDelta = 0;
    }, {passive:false});
    stage.onpointerdown = e => {
        if (e.target.closest('.dial-confirm') || !e.isPrimary || e.button !== 0) return;
        gesture = {id:e.pointerId, y:e.clientY, offset, moved:false};
    };
    stage.onpointermove = e => {
        if (gesture?.id !== e.pointerId) return;
        const dy = gesture.y - e.clientY;
        if (!gesture.moved && Math.abs(dy) < 5) return;
        gesture.moved = true;
        stage.setPointerCapture(e.pointerId);
        offset = gesture.offset + dy / Math.min(85, stage.clientHeight / 5);
        render();
    };
    stage.onpointerup = stage.onpointercancel = e => {
        if (gesture?.id !== e.pointerId) return;
        gesture.id = null;
        if (gesture.moved) snap(Math.round(offset));
    };
});

// Legal links belong in portfolio footers, outside the world canvas.
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.js-game')) return;
    let footer = document.querySelector('footer');
    if (!footer) {
        footer = document.createElement('footer');
        document.body.append(footer);
    }
    if (footer.querySelector('.footer-legal')) return;
    const links = document.createElement('nav');
    links.className = 'footer-legal';
    links.setAttribute('aria-label', 'Legal');
    links.innerHTML = '<a href="/pages/privacy-policy.html">Privacy Policy</a><a href="/pages/terms-of-service.html">Terms of Service</a>';
    footer.append(links);
});
