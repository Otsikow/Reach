/**
 * Theme Configuration
 * Dual-theme design system: Dark (Privée) + Light (Bank Dashboard)
 */

export const THEME_MODES = {
  DARK: 'dark',
  LIGHT: 'light',
} as const;

export type ThemeMode = typeof THEME_MODES[keyof typeof THEME_MODES];

/**
 * Dark Mode (Privée Style)
 * - Deep dark backgrounds with subtle gradients
 * - Soft neon glows around cards, forms, and CTAs
 * - Glassmorphism panels with frosted blur
 * - Bold, oversized titles (white)
 * - Luxury, futuristic, premium, cinematic
 */
export const DARK_THEME = {
  name: 'Privée',
  mode: THEME_MODES.DARK,
  colors: {
    // Main backgrounds
    bgMain: '#0F0F0F',
    bgPanel: '#1C1C1C',
    bgSurface: '#2A2A2A',

    // Primary colors
    primary: '#2ECC71',
    primaryLight: '#A6F3C8',
    primaryDark: '#1FAA59',

    // Accent colors
    accentLime: '#DCEE4F',
    accentYellow: '#F4D03F',

    // Text colors
    textMain: '#FFFFFF',
    textMuted: '#DADADA',
    textSoft: '#A0A0A0',

    // Border colors
    border: '#3A3A3A',
    borderStrong: '#4A4A4A',

    // Chart colors
    chartMint: '#2ECC71',
    chartMintLight: '#A6F3C8',
    chartLime: '#DCEE4F',
    chartYellow: '#F4D03F',
    chartGrey: '#4A4A4A',

    // Buttons
    buttonPrimary: '#2ECC71',
    buttonPrimaryText: '#FFFFFF',
    buttonSecondary: '#2A2A2A',
    buttonSecondaryText: '#FFFFFF',

    // Glow effects
    glowColor: 'rgba(46, 204, 113, 0.4)',
    glowStrong: 'rgba(46, 204, 113, 0.6)',

    // Status colors
    success: '#2ECC71',
    warning: '#F4D03F',
    error: '#EF4444',
    info: '#3B82F6',
  },
  tailwind: {
    bg: 'bg-[#0F0F0F]',
    panel: 'bg-[#1C1C1C]',
    surface: 'bg-[#2A2A2A]',
    card: 'bg-[#2A2A2A] border border-[#3A3A3A]',
    cardHover: 'hover:bg-[#2A2A2A] hover:border-[#2ECC71]/40',
    text: 'text-white',
    textSecondary: 'text-[#DADADA]',
    textMuted: 'text-[#A0A0A0]',
    buttonPrimary: 'bg-[#2ECC71] text-white hover:bg-[#1FAA59]',
    buttonSecondary: 'bg-[#2A2A2A] text-white hover:bg-[#3A3A3A]',
    accentYellow: 'bg-[#F4D03F] text-[#0F0F0F]',
    accentLime: 'bg-[#DCEE4F] text-[#0F0F0F]',
    glow: 'shadow-[0_0_20px_rgba(46,204,113,0.4)]',
    glowStrong: 'shadow-[0_0_40px_rgba(46,204,113,0.6)]',
    gradient: 'bg-gradient-to-r from-[#2ECC71] via-[#DCEE4F] to-[#F4D03F]',
  },
} as const;

/**
 * Light Mode (Fintech Dashboard Style)
 * - Clean, minimalist, highly modern interface
 * - Light background: soft mint/teal tones
 * - Smooth, rounded cards with airy spacing and soft shadows
 * - Accent colors: mint green, yellow
 * - Trustworthy, organized, professional, fintech-grade
 */
export const LIGHT_THEME = {
  name: 'Professional',
  mode: THEME_MODES.LIGHT,
  colors: {
    // Main backgrounds
    bgMain: '#F5FAFA',
    bgSidebar: '#E4F0EF',
    bgCard: '#FFFFFF',

    // Primary colors
    primary: '#2ECC71',
    primaryDark: '#1FAA59',
    primaryLight: '#A6F3C8',

    // Accent colors
    accentYellow: '#F4D03F',
    accentYellowLight: '#FFF6AF',

    // Text colors
    textMain: '#0A0A0A',
    textBody: '#202020',
    textMuted: '#6C6C6C',

    // Border colors
    borderLight: '#F2F2F2',
    border: '#E8E8E8',

    // Chart colors
    chartMint: '#2ECC71',
    chartLime: '#DCEE4F',
    chartYellow: '#F4D03F',
    chartMintLight: '#A6F3C8',
    chartBlack: '#000000',

    // Buttons
    buttonPrimary: '#2ECC71',
    buttonPrimaryText: '#FFFFFF',
    buttonSecondary: '#E4F0EF',
    buttonSecondaryText: '#202020',

    // Shadows
    shadowSoft: 'rgba(0, 0, 0, 0.05)',
    shadowMedium: 'rgba(0, 0, 0, 0.1)',
    shadowStrong: 'rgba(0, 0, 0, 0.15)',

    // Status colors
    success: '#2ECC71',
    warning: '#F4D03F',
    error: '#EF4444',
    info: '#3B82F6',
  },
  tailwind: {
    bg: 'bg-[#F5FAFA]',
    sidebar: 'bg-[#E4F0EF]',
    card: 'bg-white border border-[#E8E8E8] shadow-sm',
    cardHover: 'hover:shadow-md hover:border-[#2ECC71]/20',
    text: 'text-[#0A0A0A]',
    textSecondary: 'text-[#202020]',
    textMuted: 'text-[#6C6C6C]',
    buttonPrimary: 'bg-[#2ECC71] text-white hover:bg-[#1FAA59]',
    buttonSecondary: 'bg-[#E4F0EF] text-[#202020] hover:bg-[#2ECC71]/10',
    accentYellow: 'bg-[#F4D03F] text-[#0A0A0A]',
    glow: 'shadow-md',
    glowStrong: 'shadow-lg',
    gradient: 'bg-gradient-to-r from-[#2ECC71] via-[#A6F3C8] to-[#F4D03F]',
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
      bg: 'bg-[#1C1C1C]/80 backdrop-blur-xl border-b border-[#3A3A3A]',
      text: 'text-white',
      textHover: 'hover:text-[#2ECC71]',
      logo: 'bg-gradient-to-r from-[#2ECC71] via-[#DCEE4F] to-[#F4D03F] bg-clip-text text-transparent',
    };
  }

  return {
    bg: 'bg-white/80 backdrop-blur-xl border-b border-[#E8E8E8]',
    text: 'text-[#0A0A0A]',
    textHover: 'hover:text-[#2ECC71]',
    logo: 'bg-gradient-to-r from-[#2ECC71] to-[#1FAA59] bg-clip-text text-transparent',
  };
};

/**
 * Stats card theme styles
 */
export const getStatsCardTheme = (mode: ThemeMode, accentColor?: string) => {
  if (mode === THEME_MODES.DARK) {
    const glowColor = accentColor || 'rgba(46, 204, 113, 0.3)';
    return {
      bg: 'bg-[#2A2A2A] border border-[#3A3A3A]',
      text: 'text-white',
      value: `text-3xl font-bold ${accentColor ? `text-[${accentColor}]` : 'text-[#2ECC71]'}`,
      label: 'text-[#A0A0A0] text-sm',
      glow: `shadow-[0_0_20px_${glowColor}]`,
    };
  }

  return {
    bg: 'bg-white border border-[#E8E8E8] shadow-sm',
    text: 'text-[#0A0A0A]',
    value: `text-3xl font-bold ${accentColor ? `text-[${accentColor}]` : 'text-[#2ECC71]'}`,
    label: 'text-[#6C6C6C] text-sm',
    glow: 'shadow-md',
  };
};
