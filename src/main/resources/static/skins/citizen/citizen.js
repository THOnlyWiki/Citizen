(() => {
    if (!document.body.classList.contains('skin-citizen')) return;
    const root = document.documentElement;
    const dropdowns = [...document.querySelectorAll('.citizen-dropdown-details')];
    const close = (except) => dropdowns.forEach(detail => { if (detail !== except) detail.open = false; });
    dropdowns.forEach(detail => {
        detail.addEventListener('toggle', () => {
            const summary = detail.querySelector('summary');
            summary?.setAttribute('aria-expanded', String(detail.open));
            if (!detail.open) return;
            close(detail);
            if (detail.id === 'citizen-search-details') requestAnimationFrame(() => {
                if (detail.open) document.getElementById('searchInput')?.focus();
            });
        });
    });
    document.addEventListener('pointerdown', event => {
        if (!event.target.closest('.citizen-dropdown') || event.target.matches('.citizen-dropdown-details')) close();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            const opened = dropdowns.find(detail => detail.open);
            close();
            opened?.querySelector('summary')?.focus();
        }
        if (event.key === '/' && !event.ctrlKey && !event.metaKey &&
            !event.target.closest('input, textarea, select, [contenteditable="true"], .cm-editor')) {
            event.preventDefault();
            document.getElementById('citizen-search-details').open = true;
        }
    });
    /* Cards are siblings of details, so the closed card must also leave the tab order. */
    dropdowns.forEach(detail => {
        const card = detail.nextElementSibling;
        if (!card?.classList.contains('citizen-menu__card')) return;
        const update = () => {
            const desktopToc = detail.closest('#citizen-toc') && matchMedia('(min-width: 1120px)').matches;
            card.inert = !detail.open && !desktopToc;
        };
        detail.addEventListener('toggle', update);
        matchMedia('(min-width: 1120px)').addEventListener('change', update);
        update();
    });
    document.querySelectorAll('input[name^="citizen-"]').forEach(input => {
        const key = input.name.replace('citizen-', '');
        input.checked = input.value === window.citizenAppearance?.values[key];
        input.addEventListener('change', () => {
            if (input.checked) window.citizenAppearance?.set(key, input.value);
        });
    });
    const performance = document.getElementById('citizen-performance');
    if (performance) {
        performance.checked = window.citizenAppearance?.values.performance === '1';
        performance.addEventListener('change', () => window.citizenAppearance?.set('performance', performance.checked ? '1' : '0'));
    }
    document.getElementById('citizen-print')?.addEventListener('click', event => {
        event.preventDefault(); close(); window.print();
    });
    const content = document.getElementById('bodyContent');
    if (document.body.dataset.versionPage === 'true') {
        content.classList.add('citizen-version');
        const intro = content.querySelector('section > p');
        if (intro) {
            const heading = document.createElement('h2');
            heading.textContent = document.body.dataset.versionAbout;
            intro.before(heading);
            intro.classList.add('citizen-version-about');
        }
        content.querySelector('table')?.classList.add('citizen-software');
    }
    const headings = [...content.querySelectorAll('h2, h3, h4, h5, h6')].filter(heading =>
        heading.textContent.trim() && !heading.closest('dialog, .mw-parser-dialog, #toc, .toc, form, .cdx-dialog, #site-management, .wiki-comments, .infobox'));
    const toc = document.getElementById('citizen-toc');
    const tocList = document.getElementById('citizen-toc-list');
    const sections = [];
    const links = new Map();
    headings.forEach((heading, index) => {
        if (!heading.id) {
            let id = 'citizen-section-' + index;
            while (document.getElementById(id)) id += '-1';
            heading.id = id;
        }
        const item = document.createElement('li');
        const level = Number(heading.tagName.slice(1));
        item.className = 'citizen-toc-list-item citizen-toc-level-' + (level - 1);
        const link = document.createElement('a');
        link.className = 'citizen-toc-link citizen-page-aside__link';
        link.href = '#' + encodeURIComponent(heading.id);
        link.textContent = heading.textContent.replace(/\[编辑\]|\[edit\]/g, '').trim();
        link.addEventListener('click', () => close());
        item.append(link);
        while (sections.length && sections.at(-1).level >= level) sections.pop();
        let parentList = tocList;
        if (sections.length) {
            const parent = sections.at(-1).item;
            parentList = parent.querySelector(':scope > ul');
            if (!parentList) {
                parentList = document.createElement('ul');
                parentList.className = 'citizen-toc-list';
                parent.append(parentList);
            }
        }
        parentList?.append(item);
        sections.push({level, item});
        links.set(heading, item);
    });
    if (toc && !headings.length) toc.hidden = true;
    if (headings.length) {
        document.body.classList.add('citizen-has-toc');
        let ticking = false;
        const update = () => {
            ticking = false;
            let active = headings[0];
            for (const heading of headings) {
                if (heading.getBoundingClientRect().top <= 120) active = heading;
                else break;
            }
            links.forEach((item, heading) => {
                const selected = heading === active;
                item.classList.toggle('citizen-toc-list-item--active', selected);
                if (selected) item.firstElementChild.setAttribute('aria-current', 'location');
                else item.firstElementChild.removeAttribute('aria-current');
            });
            root.classList.toggle('citizen-below-page-title', window.scrollY > 100);
        };
        addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, {passive: true});
        update();
    }
    /* Keep wide wiki tables inside the article on narrow screens. */
    const wrapTables = container => container.querySelectorAll('table.wikitable, table.diff').forEach(table => {
        if (table.matches('.citizen-software, .infobox') || getComputedStyle(table).float !== 'none' ||
            table.closest('[contenteditable="true"]') || table.parentElement.classList.contains('citizen-table-scroll')) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'citizen-table-scroll';
        wrapper.tabIndex = 0;
        wrapper.setAttribute('role', 'region');
        wrapper.setAttribute('aria-label', table.caption?.textContent || document.title);
        table.before(wrapper); wrapper.append(table);
    });
    wrapTables(content);
    /* Both editor previews replace their content after the page has loaded. */
    content.querySelectorAll('#wiki-preview-content, .wk-live-preview-content').forEach(preview => {
        new MutationObserver(() => wrapTables(preview)).observe(preview, {childList: true, subtree: true});
    });
    requestAnimationFrame(() => root.classList.add('citizen-animations-ready'));
})();
