export const themes = {
  light: {
    name: 'light',
    label: '亮色',
    icon: '☀️',
    preview: {
      bg: '#f8fafc',
      surface: '#ffffff',
      primary: '#6366f1',
      text: '#1e293b'
    }
  },
  dark: {
    name: 'dark',
    label: '暗色',
    icon: '🌙',
    preview: {
      bg: '#0f172a',
      surface: '#1e293b',
      primary: '#818cf8',
      text: '#f1f5f9'
    }
  },
  colorful: {
    name: 'colorful',
    label: '多彩',
    icon: '🎨',
    preview: {
      bg: '#fdf2f8',
      surface: '#ffffff',
      primary: '#ec4899',
      text: '#831843'
    }
  }
}

export const themeList = Object.values(themes)