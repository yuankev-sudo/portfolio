(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let preference;
    try { preference = localStorage.getItem('portfolio-theme'); } catch (_) {}

    function applyTheme(theme) {
        root.dataset.theme = theme;
        const button = document.querySelector('.theme-toggle');
        if (!button) return;
        const dark = theme === 'dark';
        button.setAttribute('aria-pressed', String(dark));
        button.title = `Switch to ${dark ? 'light' : 'dark'} mode`;
        button.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
    }

    function resolveTheme() {
        return preference === 'light' || preference === 'dark'
            ? preference : systemTheme.matches ? 'dark' : 'light';
    }

    // Set the palette before styles load to avoid a flash of the wrong theme.
    applyTheme(resolveTheme());
    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(resolveTheme());
        document.querySelector('.theme-toggle')?.addEventListener('click', () => {
            preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
            applyTheme(preference);
            try { localStorage.setItem('portfolio-theme', preference); } catch (_) {}
        });
    });
    systemTheme.addEventListener('change', () => applyTheme(resolveTheme()));
    window.addEventListener('storage', (event) => {
        if (event.key === 'portfolio-theme' || event.key === null) {
            preference = event.newValue;
            applyTheme(resolveTheme());
        }
    });
})();
