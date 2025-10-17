export function useTheme() {
  return {
    colors: {
      text: '#111827',
      primary: '#2563eb',
      secondary: '#10b981',
      tertiary: '#a78bfa',
      black: '#000',
      white: '#fff',
      gray: '#6b7280',
      danger: '#ef4444',
      warning: '#f59e0b',
      success: '#22c55e',
      info: '#0ea5e9',
    },
    sizes: { text: 16, h1: 32, h2: 24, h3: 20, h4: 18, h5: 16, p: 16 },
    lines: { text: 22, h1: 40, h2: 32, h3: 28, h4: 24, h5: 22, p: 22 },
    weights: { text: '400', h1: '700', h2: '700', h3: '600', h4: '600', h5: '600', p: '400', bold: '700', semibold: '600' } as any,
    fonts: { text: 'System', h1: 'System', h2: 'System', h3: 'System', h4: 'System', h5: 'System', p: 'System', bold: 'System', semibold: 'System' },
  };
}
