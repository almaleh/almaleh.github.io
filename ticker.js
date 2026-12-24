const preview = document.querySelector('#preview');
const steps = document.querySelector('#steps');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const format = new Intl.NumberFormat('en-US');
let total = 1248;
let shown = total;
let frame;

preview.hidden = false;
preview.querySelector('button').addEventListener('click', () => {
    cancelAnimationFrame(frame);
    steps.parentElement.setAttribute('aria-busy', 'true');
    const start = performance.now();
    const from = shown;
    total += 500;

    function update(now) {
        const progress = reducedMotion.matches ? 1 : Math.min(1, Math.max(0, now - start) / 800);
        shown = Math.round(total - (total - from) * (1 - progress) ** 3);
        steps.textContent = format.format(shown);
        if (progress < 1) {
            frame = requestAnimationFrame(update);
        } else {
            steps.parentElement.setAttribute('aria-busy', 'false');
        }
    }

    update(start);
});
