/* Apply saved appearance before the page paints. This provider also runs on other skins. */
(() => {
    const root = document.documentElement;
    if (!root.classList.contains('citizen-header-position-left')) return;
    const options = {
        theme: ['os', 'day', 'night'],
        font: ['small', 'standard', 'large', 'xlarge'],
        width: ['standard', 'wide', 'full'],
        performance: ['0', '1']
    };
    const prefixes = {
        theme: 'skin-theme-clientpref-',
        font: 'citizen-feature-custom-font-size-clientpref-',
        width: 'citizen-feature-custom-width-clientpref-',
        performance: 'citizen-feature-performance-mode-clientpref-'
    };
    const values = {};
    const apply = (key, value) => {
        if (!options[key]?.includes(value)) return;
        for (const item of options[key]) root.classList.remove(prefixes[key] + item);
        root.classList.add(prefixes[key] + value);
        values[key] = value;
        if (key === 'theme') {
            const dark = value === 'night' || (value === 'os' && matchMedia('(prefers-color-scheme: dark)').matches);
            root.dataset.theme = dark ? 'dark' : 'light';
            root.style.colorScheme = dark ? 'dark' : 'light';
        }
    };
    for (const key of Object.keys(options)) {
        let saved;
        try { saved = localStorage.getItem('citizen.' + key); } catch (_) { /* Storage may be disabled. */ }
        apply(key, options[key].includes(saved) ? saved : ({theme: 'os', font: 'standard', width: 'standard', performance: '0'})[key]);
    }
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (values.theme === 'os') apply('theme', 'os');
    });
    window.citizenAppearance = {values, set(key, value) {
        apply(key, value);
        if (!options[key]?.includes(value)) return;
        try { localStorage.setItem('citizen.' + key, value); } catch (_) { /* Keep the current-page choice. */ }
    }};
})();
