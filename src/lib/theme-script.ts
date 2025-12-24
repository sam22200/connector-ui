export const ThemeScript = () => `
  (function() {
    const theme = localStorage.getItem('connector-ui-theme') || 'dark';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const finalTheme = theme === 'system' ? systemTheme : theme;
    document.documentElement.classList.add(finalTheme);
  })();
`;
