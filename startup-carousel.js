document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.startup-carousel');
    if (!carousel) return;
    const track = carousel.querySelector('.startup-slides');
    const slides = [...track.querySelectorAll('.startup-slide')];
    const panels = [...document.querySelectorAll('[data-startup-info]')];
    let activeIndex = -1;
    const buttons = [...document.querySelectorAll('.startup-controls [data-slide]')];
    buttons.forEach((button, index) => button.addEventListener('click', () => {
        track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }));
    const update = () => {
        const index = Math.abs(track.scrollLeft - slides[0].offsetLeft + track.offsetLeft) < Math.abs(track.scrollLeft - slides[1].offsetLeft + track.offsetLeft) ? 0 : 1;
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
        if (index !== activeIndex) {
            activeIndex = index;
            panels.forEach((panel, i) => { panel.hidden = i !== index; });
        }
    };
    track.addEventListener('scroll', update, { passive: true });
    update();
});
