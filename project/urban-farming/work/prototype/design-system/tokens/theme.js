// Builds the MUI theme from the CSS tokens, so tokens.css stays the only source of values.
// shortcut: values are read once per theme change from computed styles; a token that is not a plain value (calc) is passed through unchanged.
const token = name => getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim();
const px = name => Number(token(name)) || 0;
function buildTheme() {
  const c = n => ({ main: token(n + '-main'), light: token(n + '-light'), dark: token(n + '-dark'), contrastText: token(n + '-contrast-text') });
  return MaterialUI.createTheme({
    palette: {
      mode: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
      primary: c('primary'), secondary: c('secondary'), error: c('error'), warning: c('warning'), success: c('success'), info: c('info'),
      text: { primary: token('text-primary'), secondary: token('text-secondary'), disabled: token('text-disabled') },
      background: { default: token('background-default'), paper: token('background-paper') },
      divider: token('components-divider'),
    },
    shape: { borderRadius: px('radius-1') },
    spacing: 8,
    components: {
      // 44 px targets (WCAG 2.1 AA) and a bottom bar that fits 320 px
      MuiButtonBase: { styleOverrides: { root: { minHeight: 'var(--target-min)', minWidth: 'var(--target-min)' } } },
      MuiBottomNavigationAction: { styleOverrides: { root: { minWidth: 0, padding: 0 } } },
      MuiOutlinedInput: { styleOverrides: { root: { minHeight: 'var(--target-min)' }, inputSizeSmall: { height: 'var(--target-min)', boxSizing: 'border-box' } } },
      MuiCheckbox: { styleOverrides: { root: { padding: 'var(--space-1)', '& svg': { fontSize: '2rem' } } } },
      MuiRadio: { styleOverrides: { root: { padding: 'var(--space-1)', '& svg': { fontSize: '2rem' } } } },
      MuiButton: { styleOverrides: { root: { borderRadius: '2rem', boxShadow: 'none', '&:hover': { boxShadow: 'none' } }, sizeLarge: { height: '3.5rem', fontSize: '0.9375rem' } } },
    },
    typography: { fontFamily: token('font-family'), button: { textTransform: 'none', fontWeight: 700 } },
  });
}
// Wraps children in the theme and rebuilds it when data-theme changes.
const ThemeRoot = ({ children }) => {
  const [theme, setTheme] = React.useState(buildTheme);
  React.useEffect(() => {
    const o = new MutationObserver(() => setTheme(buildTheme()));
    o.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => o.disconnect();
  }, []);
  return h(MaterialUI.ThemeProvider, { theme }, children);
};
