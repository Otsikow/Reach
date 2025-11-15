import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { THEME_MODES } from '@/lib/theme-config';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === THEME_MODES.DARK;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="relative"
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Sun className="size-5 text-amber-400" />
      ) : (
        <Moon className="size-5 text-slate-700" />
      )}
    </Button>
  );
}
