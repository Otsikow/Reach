/**
 * Theme Configuration
 * Dual-theme design system aligned to Reach brand light/dark palettes
 */

export const THEME_MODES = {
  DARK: 'dark',
  LIGHT: 'light',
} as const;

export type ThemeMode = typeof THEME_MODES[keyof typeof THEME_MODES];

/**
 * Dark Mode
 * - Charcoal foundations with warm gold highlights
 * - Soft inner shadows and luminous focus rings
 * - Designed for premium readability in low light
 */
export const DARK_THEME = {
  name: 'Obsidian',
  mode: THEME_MODES.DARK,
  colors: {
    // Main backgrounds
    bgMain: '#0F0F0F',
    bgPanel: '#1A1A1A',
    bgSurface: '#151515',

    // Primary colors
    primary: '#F4C46C',
    primaryLight: '#FFDDA0',
    primaryDark: '#E8A742',

    // Accent colors
    accentGold: '#F4C46C',
    accentGoldDeep: '#E8A742',

    // Text colors
    textMain: '#FFFFFF',
    textMuted: '#CFCFCF',
    textSoft: '#8F8F8F',

    // Border colors
    border: '#2A2A2A',
    borderStrong: '#3A3A3A',

    // Chart colors
    chartSun: '#F4C46C',
    chartAmber: '#E8A742',
    chartSand: '#CFCFCF',
    chartCharcoal: '#1A1A1A',
    chartIvory: '#FDFBF7',

    // Buttons
    buttonPrimary: '#F4C46C',
    buttonPrimaryText: '#000000',
    buttonSecondary: 'transparent',
    buttonSecondaryText: '#F4C46C',

    // Glow effects
    glowColor: 'rgba(244, 196, 108, 0.25)',
    glowStrong: 'rgba(244, 196, 108, 0.35)',

    // Status colors
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  tailwind: {
    bg: 'bg-[#0F0F0F]',
    panel: 'bg-[#1A1A1A]',
    surface: 'bg-[#151515]',
    card: 'bg-[#151515] border border-[#2A2A2A] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]',
    cardHover: 'hover:border-[#F4C46C]/40 hover:shadow-[0_0_25px_rgba(244,196,108,0.15)]',
    text: 'text-white',
    textSecondary: 'text-[#CFCFCF]',
    textMuted: 'text-[#8F8F8F]',
    buttonPrimary: 'bg-[#F4C46C] text-black hover:bg-[#E8A742]',
    buttonSecondary: 'bg-transparent text-[#F4C46C] border border-[#F4C46C] hover:bg-[#F4C46C]/10',
    accentGold: 'bg-[#E8A742] text-black',
    glow: 'shadow-[0_0_25px_rgba(244,196,108,0.25)]',
    glowStrong: 'shadow-[0_0_45px_rgba(244,196,108,0.35)]',
    gradient: 'bg-gradient-to-r from-[#C87C2C] via-[#E8A742] to-[#F4C46C]',
  },
} as const;

/**
 * Light Mode
 * - Ivory canvases with warm neutrals and gold accents
 * - Subtle drop shadows, tactile surfaces
 * - Optimised for crisp contrast in bright settings
 */
export const LIGHT_THEME = {
  name: 'Aurora',
  mode: THEME_MODES.LIGHT,
  colors: {
    // Main backgrounds
    bgMain: '#FDFBF7',
    bgSidebar: '#F7F5F0',
    bgCard: '#FFFFFF',

    // Primary colors
    primary: '#DFA34A',
    primaryDark: '#C87C2C',
    primaryLight: '#F6D8A6',

    // Accent colors
    accentGold: '#DFA34A',
    accentGoldDeep: '#C87C2C',

    // Text colors
    textMain: '#1A1A1A',
    textBody: '#6E6E6E',
    textMuted: '#9F9A8F',

    // Border colors
    borderLight: '#F1EBE2',
    border: '#E8E2D9',

    // Chart colors
    chartSun: '#DFA34A',
    chartAmber: '#C87C2C',
    chartClay: '#6E6E6E',
    chartCream: '#F7F5F0',
    chartInk: '#1A1A1A',

    // Buttons
    buttonPrimary: '#DFA34A',
    buttonPrimaryText: '#FFFFFF',
    buttonSecondary: '#FFFFFF',
    buttonSecondaryText: '#1A1A1A',

    // Shadows
    shadowSoft: 'rgba(26, 26, 26, 0.05)',
    shadowMedium: 'rgba(26, 26, 26, 0.08)',
    shadowStrong: 'rgba(26, 26, 26, 0.12)',

    // Status colors
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  tailwind: {
    bg: 'bg-[#FDFBF7]',
    sidebar: 'bg-[#F7F5F0]',
    card: 'bg-white border border-[#E8E2D9] shadow-[0_18px_45px_rgba(12,8,0,0.08)]',
    cardHover: 'hover:shadow-[0_26px_60px_rgba(12,8,0,0.12)] hover:border-[#DFA34A]/40',
    text: 'text-[#1A1A1A]',
    textSecondary: 'text-[#6E6E6E]',
    textMuted: 'text-[#9F9A8F]',
    buttonPrimary: 'bg-[#DFA34A] text-white hover:bg-[#C87C2C]',
    buttonSecondary: 'bg-white text-[#1A1A1A] border border-[#DFA34A] hover:bg-[#DFA34A]/10',
    accentGold: 'bg-[#DFA34A] text-white',
    glow: 'shadow-[0_10px_30px_rgba(223,163,74,0.25)]',
    glowStrong: 'shadow-[0_22px_60px_rgba(223,163,74,0.35)]',
    gradient: 'bg-gradient-to-r from-[#F6D8A6] via-[#DFA34A] to-[#C87C2C]',
  },
} as const;

export const THEMES = {
  [THEME_MODES.DARK]: DARK_THEME,
  [THEME_MODES.LIGHT]: LIGHT_THEME,
} as const;

/**
 * Component-specific theme mappings
 */
export const getThemeClasses = (mode: ThemeMode) => {
  const theme = THEMES[mode];

  return {
    // Layout
    page: theme.tailwind.bg,
    container: 'container mx-auto px-4',

    // Cards
    card: `${theme.tailwind.card} rounded-xl transition-all duration-300`,
    cardInteractive: `${theme.tailwind.card} ${theme.tailwind.cardHover} rounded-xl transition-all duration-300 cursor-pointer`,

    // Typography
    h1: `${theme.tailwind.text} text-4xl sm:text-5xl md:text-6xl font-extrabold`,
    h2: `${theme.tailwind.text} text-3xl sm:text-4xl md:text-5xl font-bold`,
    h3: `${theme.tailwind.text} text-2xl sm:text-3xl font-semibold`,
    h4: `${theme.tailwind.text} text-xl sm:text-2xl font-semibold`,
    body: `${theme.tailwind.textSecondary} text-base`,
    small: `${theme.tailwind.textMuted} text-sm`,

    // Buttons
    buttonPrimary: `${theme.tailwind.buttonPrimary} px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${theme.tailwind.glow}`,
    buttonSecondary: `${theme.tailwind.buttonSecondary} px-6 py-3 rounded-lg font-semibold transition-all duration-200`,

    // Special effects
    glow: theme.tailwind.glow,
    glowStrong: theme.tailwind.glowStrong,
    gradient: theme.tailwind.gradient,
  };
};

/**
 * Navigation theme styles
 */
export const getNavTheme = (mode: ThemeMode) => {
  if (mode === THEME_MODES.DARK) {
    return {
      bg: 'bg-[#1A1A1A]/80 backdrop-blur-xl border-b border-[#2A2A2A]',
      text: 'text-white',
      textHover: 'hover:text-[#F4C46C]',
      logo: 'bg-gradient-to-r from-[#C87C2C] via-[#E8A742] to-[#F4C46C] bg-clip-text text-transparent',
    };
  }

  return {
    bg: 'bg-white/80 backdrop-blur-xl border-b border-[#E8E2D9]',
    text: 'text-[#1A1A1A]',
    textHover: 'hover:text-[#C87C2C]',
    logo: 'bg-gradient-to-r from-[#DFA34A] to-[#C87C2C] bg-clip-text text-transparent',
  };
};

/**
 * Stats card theme styles
 */
export const getStatsCardTheme = (mode: ThemeMode, accentColor?: string) => {
  if (mode === THEME_MODES.DARK) {
    const glowColor = accentColor || 'rgba(244, 196, 108, 0.25)';
    return {
      bg: 'bg-[#151515] border border-[#2A2A2A] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]',
      text: 'text-white',
      value: `text-3xl font-bold ${accentColor ? `text-[${accentColor}]` : 'text-[#F4C46C]'}`,
      label: 'text-[#CFCFCF] text-sm',
      glow: `shadow-[0_0_22px_${glowColor}]`,
    };
  }

  return {
    bg: 'bg-white border border-[#E8E2D9] shadow-[0_18px_45px_rgba(12,8,0,0.08)]',
    text: 'text-[#1A1A1A]',
    value: `text-3xl font-bold ${accentColor ? `text-[${accentColor}]` : 'text-[#DFA34A]'}`,
    label: 'text-[#6E6E6E] text-sm',
    glow: 'shadow-[0_18px_45px_rgba(223,163,74,0.2)]',
  };
};
