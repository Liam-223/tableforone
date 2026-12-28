(() => {
  const app = window.TableForOne ??= {};

  function initTheme() {
    const themeRoot = document.documentElement;
    const themeButton = document.getElementById('theme-toggle');
    const systemTheme = matchMedia('(prefers-color-scheme: light)');

    function setTheme(theme) {
      themeRoot.dataset.theme = theme;
      const dark = theme === 'dark';
      themeButton.innerHTML = (dark ? 'Light' : 'Dark') + ' <span aria-hidden="true">◐</span>';
      themeButton.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' mode');
      document.querySelector('meta[name="theme-color"]').content = getComputedStyle(themeRoot).getPropertyValue('--bg').trim();
    }

    let savedTheme;
    try { savedTheme = localStorage.getItem('tablefor.one.theme.v2'); } catch {}
    setTheme(savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : (systemTheme.matches ? 'light' : 'dark'));

    themeButton.addEventListener('click', () => {
      const theme = themeRoot.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(theme);
      try { localStorage.setItem('tablefor.one.theme.v2', theme); } catch {}
    });

    systemTheme.addEventListener('change', event => {
      let storedTheme;
      try { storedTheme = localStorage.getItem('tablefor.one.theme.v2'); } catch {}
      if (storedTheme === 'light' || storedTheme === 'dark') return;
      setTheme(event.matches ? 'light' : 'dark');
    });
  }

  app.initTheme = initTheme;
})();
