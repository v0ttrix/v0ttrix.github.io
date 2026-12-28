// Shared navigation for every page, including project details.
// A touchscreen laptop can switch between touch and mouse on consecutive presses.
document.addEventListener('pointerdown', event => {
    const mouse = event.pointerType === 'mouse';
    document.documentElement.toggleAttribute('data-mouse', mouse);
    document.documentElement.toggleAttribute('data-touch', !mouse);
}, true);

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
    // A preview needs the header for layout, but never opens its own dial.
    const host = window.frameElement;
    if (host?.parentElement?.classList.contains('dial-previews')) {
        document.body.classList.add('dial-preview-page');
        document.querySelector('.header-actions').replaceChildren();
        requestAnimationFrame(() => host.dispatchEvent(new Event('preview-ready')));
        return;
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
    dialog.insertAdjacentHTML('beforeend', `
        <div class="dial-rail">
            <input type="range" min="0" max="${sections.length - 1}" step="1" aria-label="Navigation section">
            <div class="dial-rail-track" aria-hidden="true">
                ${sections.map(() => '<span></span>').join('')}
                <output class="dial-rail-number"></output>
            </div>
        </div>`);
    document.body.append(dialog);
    const rail = dialog.querySelector('.dial-rail');
    const railInput = rail.querySelector('input');
    const railNumber = rail.querySelector('output');
    const stage = dialog.querySelector('.dial-stage');
    const items = [...stage.querySelectorAll('.dial-item')];
    const ring = stage.querySelector('svg g');
    const sound = dialog.querySelector('.dial-sound');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const wrap = n => ((n % items.length) + items.length) % items.length;
    const stepAngle = 14;
    const distanceTo = i => wrap(i - offset + 2.5) - 2.5;
    let offset, target, selected, gesture, audio;
    // Keep the original page and its scroll position intact while browsing the dial.
    const previews = document.createElement('div');
    previews.className = 'dial-previews';
    previews.inert = true;
    dialog.prepend(previews);
    const cache = new Map();
    let visible, requested;
    let preloadTimer;
    const initialIndex = Math.max(0, sections.findIndex(([, url]) => url === currentPath));
    const deferPreviews = CSS.supports('-moz-appearance', 'none') ||
        (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    const touch = matchMedia('(pointer: coarse)');
    const isCurrent = url => url === path || (url === '/' && path === '/index.html');
    function clearPreviews() {
        clearTimeout(preloadTimer);
        previews.replaceChildren();
        cache.clear();
        visible = requested = null;
    }
    function reveal(page) {
        if (page === visible) return;
        if (visible) {
            visible.classList.remove('is-visible');
            visible.dispatchEvent(new Event('preview-visibility'));
        }
        visible = page;
        if (page) {
            page.classList.add('is-visible');
            page.dispatchEvent(new Event('preview-visibility'));
        }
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
            if (page.dataset.ready || cache.get(url) !== page) return;
            page.dataset.ready = 'true';
            if (requested === url && dialog.open) reveal(page);
            preparePreviews();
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
        clearTimeout(preloadTimer);
        if (deferPreviews || navigator.connection?.saveData || cache.size >= sections.length - 1) return;
        if (!dialog.open && (!touch.matches || document.hidden || document.readyState !== 'complete')) return;
        // Speculative pages share the dial's main thread. Start one at a time.
        preloadTimer = setTimeout(() => {
            if (document.hidden || closing || [...cache.values()].some(page => !page.dataset.ready)) return;
            for (let n = 1; n < sections.length; n++) {
                const distance = Math.ceil(n / 2);
                const index = wrap((selected ?? initialIndex) + (n % 2 ? distance : -distance));
                const url = sections[index][1];
                if (isCurrent(url) || cache.has(url)) continue;
                loadPreview(index);
                break;
            }
        }, 80);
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
    let stageWidth, stageHeight;
    function measureStage() {
        stageWidth = stage.clientWidth;
        stageHeight = stage.clientHeight;
    }
    function render(settled = true) {
        ring.style.transform = `translate(430px, 280px) rotate(${-stepAngle * offset}deg)`;
        const next = wrap(Math.round(offset));
        rail.style.setProperty('--rail-progress', `${next / (sections.length - 1) * 100}%`);
        if (selected !== next) {
            railInput.value = next;
            railInput.setAttribute('aria-valuetext', sections[next][0]);
            railNumber.textContent = `0${next + 1}`;
            if (selected != null) clickSound();
            selected = next;

            if (!deferPreviews) preview(sections[next][1]);
        }
        // Skip painting intermediate full-page previews during a spin on Firefox or iOS.
        if (deferPreviews && settled && requested !== sections[next][1]) preview(sections[next][1]);
        items.forEach((item, i) => {
            const d = distanceTo(i);
            const angle = d * Math.PI * stepAngle / 180;
            const x = stageWidth * .31 * (1 - Math.cos(angle));
            const y = stageHeight * .384 * Math.sin(angle);
            item.style.translate = `${x}px ${y}px`;
            // The selected label reaches full size at the center of the dial.
            const distance = Math.abs(d);
            const scale = 1 - Math.min(distance, 1) * .47
                - Math.max(0, distance - 1) * (d < 0 ? .08 : .06);
            item.style.transform = `translateY(-50%) scale(${scale})`;
            item.style.opacity = Math.min(1 - .16 * Math.abs(d), (3 - Math.abs(d - .5)) * 2);
            const pressed = String(i === selected);
            if (item.getAttribute('aria-pressed') !== pressed) item.setAttribute('aria-pressed', pressed);
        });
    }
    let rollFrame;
    function snap(to) {
        cancelAnimationFrame(rollFrame);
        target = to;
        if (deferPreviews) requested = null;
        if (reduced.matches) {
            offset = target;
            render();
            return;
        }
        const from = offset;
        const start = performance.now();
        function roll(now) {
            const progress = Math.min(1, (now - start) / 200);
            offset = from + (to - from) * (1 - (1 - progress) ** 3);
            render(progress === 1);
            if (progress < 1) rollFrame = requestAnimationFrame(roll);
        }
        rollFrame = requestAnimationFrame(roll);
    }
    const tucked = { transform: 'scale(.08)', opacity: 0 };
    const expanded = { transform: 'none', opacity: 1 };
    let opening, closing;
    function dismiss(destination) {
        if (dialog.classList.contains('dial-closing')) return;
        const destinationPreview = destination && cache.get(destination);
        // Commit to one frame. A late iframe load must not swap the page during closing.
        requested = null;
        if (destinationPreview?.dataset.ready) reveal(destinationPreview);
        cancelAnimationFrame(rollFrame);
        dialog.classList.toggle('dial-navigating', Boolean(destination));
        dialog.classList.add('dial-closing');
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
        // A fast release can beat the preview load. Always tuck the dial first.
        if (reduced.matches) return finish();
        const current = getComputedStyle(stage);
        const from = {transform: current.transform, opacity: current.opacity};
        opening?.cancel();
        if (visible && visible !== destinationPreview) {
            previews.animate([{opacity: 1}, {opacity: 0}], {duration: 240, fill: 'forwards'});
        }
        closing = stage.animate([from, tucked], {
            duration: 240, easing: 'ease-in-out', fill: 'forwards'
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
    new ResizeObserver(() => {
        if (dialog.open && !closing) {
            measureStage();
            render();
        }
    }).observe(stage);
    trigger.onclick = () => {
        languageMenu.open = false;
        selected = null;
        offset = target = initialIndex;
        dialog.showModal();
        alignDialHeader();
        dialog.dispatchEvent(new Event('dial-open'));
        measureStage();
        render();
        preparePreviews();
        if (!reduced.matches) {
            opening = stage.animate([tucked, expanded], {
                duration: 300, easing: 'ease-out'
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
    let railPointer = null;
    railInput.onpointerdown = e => {
        if (e.isPrimary && e.button === 0) railPointer = e.pointerId;
    };
    railInput.oninput = () => {
        if (closing || dialog.classList.contains('dial-closing')) return;
        cancelAnimationFrame(rollFrame);
        offset = target = railInput.valueAsNumber;
        render();
    };
    window.addEventListener('pointerup', e => {
        if (e.pointerId !== railPointer) return;
        railPointer = null;
        if (dialog.open) confirmSelection();
    });
    window.addEventListener('pointercancel', e => {
        if (e.pointerId === railPointer) railPointer = null;
    });
    dialog.onclick = e => {
        if (e.target.closest('button, a, .language-menu, .dial-rail')) return;
        if (gesture?.moved) return;
        confirmSelection();
    };
    dialog.onclose = () => {
        railPointer = null;
        dialog.classList.remove('dial-closing', 'dial-navigating');
        previews.getAnimations().forEach(animation => animation.cancel());
        cancelAnimationFrame(rollFrame);
        opening?.cancel();
        closing?.cancel();
        closing = null;
        languageMenu.open = false;
        if (touch.matches) {
            reveal(null);
            requested = null;
        } else clearPreviews();
        gesture = null;
        trigger.setAttribute('aria-expanded', 'false');
    };
    dialog.querySelector('.dial-row').prepend(languageMenu);
    document.addEventListener('portfolio-language-change', () => {
        clearPreviews();
        if (!dialog.open || dialog.classList.contains('dial-closing')) return;
        preview(sections[selected][1]);
        preparePreviews();
    });
    // Closing on pagehide exposes the original page during the navigation snapshot.
    window.addEventListener('pageshow', event => {
        if (event.persisted && dialog.open) dialog.close();
        if (touch.matches) preparePreviews();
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
        if (e.target === railInput) {
            if (e.key === 'Enter') confirmSelection();
            return;
        }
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
    dialog.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0 || closing) return;
        gesture = null;
        if (e.target.closest('.dial-trigger, .dial-confirm, .dial-sound, .language-menu, .dial-rail, a')) return;
        if (e.pointerType === 'mouse' && !stage.contains(e.target)) return;
        gesture = {
            id: e.pointerId, x: e.clientX, y: e.clientY, moved: false,
            threshold: e.pointerType === 'mouse' ? 5 : 10
        };
    };
    dialog.onpointermove = e => {
        if (gesture?.id !== e.pointerId) return;
        const dx = e.clientX - gesture.x;
        const dy = gesture.y - e.clientY;
        if (!gesture.moved) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < gesture.threshold) return;
            // Lock the axis so diagonal finger drift cannot reverse the wheel.
            gesture.horizontal = Math.abs(dx) > Math.abs(dy);
            gesture.start = offset;
            gesture.moved = true;
            if (deferPreviews) requested = null;
            cancelAnimationFrame(rollFrame);
            dialog.setPointerCapture(e.pointerId);
        }
        const horizontalDistance = e.pointerType === 'touch' ? -dx : dx;
        const distance = gesture.horizontal ? horizontalDistance : dy;
        const stride = Math.max(56, Math.min(85, stageHeight / 5));
        offset = gesture.start + distance / stride;
        target = Math.round(offset);
        render(false);
    };
    function finishGesture(e) {
        if (gesture?.id !== e.pointerId) return;
        gesture.id = null;
        if (!gesture.moved || dialog.classList.contains('dial-closing')) return;
        // Only a deliberate release commits the highlighted page.
        if (e.type === 'pointerup') confirmSelection();
        else snap(Math.round(offset));
    }
    dialog.onpointerup = dialog.onpointercancel = finishGesture;
    dialog.onlostpointercapture = e => {
        if (e.target === dialog) finishGesture(e);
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
