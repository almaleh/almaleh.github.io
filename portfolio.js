(() => {
    const root = document.documentElement;
    const theme = document.querySelector('#theme');
    const systemDark = matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
    function updateTheme() {
        const dark = isDark();
        theme.classList.toggle('dark', dark);
        theme.title = dark ? 'Switch to day' : 'Switch to night';
        theme.setAttribute('aria-label', theme.title);
    }
    theme.hidden = false;
    theme.onclick = () => {
        root.dataset.theme = isDark() ? 'light' : 'dark';
        updateTheme();
        try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    };
    systemDark.addEventListener('change', updateTheme);
    updateTheme();

    const dialog = document.querySelector('dialog');
    const original = document.querySelector('#original');
    const paging = dialog.querySelector('.paging');
    const title = document.querySelector('#gallery-title');
    let sources, descriptions, current;

    function showImage(index) {
        current = (index + sources.length) % sources.length;
        original.href = original.firstElementChild.src = sources[current];
        original.firstElementChild.alt = descriptions[current] || 'Fireworks editor with a ring of fire preview';
        document.querySelector('#page').textContent = (current + 1) + ' of ' + sources.length;
    }

    for (const link of document.querySelectorAll('.gallery')) {
        link.addEventListener('click', event => {
            if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            const article = link.closest('article');
            title.textContent = article.querySelector('h3').textContent;
            descriptions = Array.from(article.querySelectorAll('.gallery img'), image => image.alt);
            sources = [link.href, link.dataset.second].filter(Boolean);
            paging.hidden = sources.length === 1;
            showImage(event.target === link.children[1] ? 1 : 0);
            dialog.showModal();
        });
    }
    document.querySelector('#prev').onclick = () => showImage(current - 1);
    document.querySelector('#next').onclick = () => showImage(current + 1);
    dialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') showImage(current - 1);
        if (event.key === 'ArrowRight') showImage(current + 1);
    });
    dialog.onclick = event => {
        if (event.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    };

    let swipeStart;
    original.addEventListener('touchstart', event => {
        swipeStart = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive: true});
    original.addEventListener('touchend', event => {
        if (!swipeStart || sources.length < 2) return;
        const dx = event.changedTouches[0].clientX - swipeStart.clientX;
        const dy = event.changedTouches[0].clientY - swipeStart.clientY;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 2)) {
            event.preventDefault();
            showImage(current + (dx < 0 ? 1 : -1));
        }
    });
})();
