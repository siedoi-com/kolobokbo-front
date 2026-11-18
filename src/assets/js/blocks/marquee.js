const PX_PER_SEC = 50;
const MIN_DURATION_SEC = 8;
const MAX_CLONES = 30;

function fillRunningLine(line, track, original) {
    while (track.children.length > 1) {
        track.lastElementChild.remove();
    }

    const containerWidth = line.offsetWidth;
    const itemWidth = original.offsetWidth;

    if (!containerWidth || !itemWidth) return;

    let totalWidth = itemWidth;
    let clones = 0;

    while (totalWidth < containerWidth * 2 && clones < MAX_CLONES) {
        track.appendChild(original.cloneNode(true));
        totalWidth += itemWidth;
        clones += 1;
    }

    track.style.setProperty('--marquee-width', `${itemWidth}px`);
    track.style.setProperty(
        '--marquee-duration',
        `${Math.max(itemWidth / PX_PER_SEC, MIN_DURATION_SEC)}s`
    );
}

function initRunningLine(line) {
    const track = line.querySelector('.running-line__inner');
    const original = track?.querySelector(':scope > span');

    if (!track || !original) return;

    const fill = () => fillRunningLine(line, track, original);

    fill();

    if (document.fonts?.ready) {
        document.fonts.ready.then(fill).catch(() => {});
    }

    if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(fill);
        observer.observe(line);
    } else {
        window.addEventListener('resize', fill);
    }
}

document.querySelectorAll('.running-line').forEach(initRunningLine);
