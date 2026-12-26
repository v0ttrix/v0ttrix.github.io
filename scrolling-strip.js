const track = document.querySelector('.affiliation-track, .stats-track');
const strip = track.parentElement;
const items = [...track.children];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let offset = 0;
let step = 0;
let previousFrame;
let inView = false;
new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
}).observe(strip);
let gesture;
let suppressClick = false;

function render() {
    const length = step * items.length;
    offset = ((offset % length) + length) % length;
    items.forEach((item, index) => {
        const left = (index * step - offset + step + length) % length - step;
        item.style.translate = `${left - index * step}px`;
    });
}

new ResizeObserver(() => {
    const width = items[0].getBoundingClientRect().width;
    if (!width) return;
    offset = step ? offset / step * width : 0;
    step = width;
    render();
}).observe(strip);

function advance(now) {
    const elapsed = Math.min(now - (previousFrame ?? now), 50);
    previousFrame = now;
    if (inView && step && !reduced.matches && !gesture && !track.matches(':has(:focus-visible)')) {
        offset += elapsed * .038;
        render();
    }
    requestAnimationFrame(advance);
}
requestAnimationFrame(advance);

strip.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    gesture = {id: event.pointerId, x: event.clientX, y: event.clientY, offset, dragging: false};
});
window.addEventListener('pointermove', event => {
    if (!step || gesture?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.dragging) {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { gesture = null; return; }
        if (Math.abs(dx) < 8) return;
        gesture.dragging = true;
        strip.setPointerCapture(event.pointerId);
    }
    offset = gesture.offset - dx;
    render();
});
function release(event) {
    if (gesture?.id !== event.pointerId) return;
    suppressClick = gesture.dragging;
    gesture = null;
}
window.addEventListener('pointerup', release);
window.addEventListener('pointercancel', release);
strip.addEventListener('lostpointercapture', event => {
    // Touch starts captured by the link. Its capture loss bubbles when the strip takes over.
    if (event.target === strip) release(event);
});
strip.addEventListener('click', event => {
    if (suppressClick && event.detail) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
    }
}, true);
track.addEventListener('focusin', event => {
    const item = event.target.closest('a');
    if (!item || !step || !event.target.matches(':focus-visible')) return;
    const bounds = item.getBoundingClientRect();
    const viewport = strip.getBoundingClientRect();
    if (bounds.left < viewport.left || bounds.right > viewport.right) {
        offset = items.indexOf(item) * step;
        render();
    }
});
