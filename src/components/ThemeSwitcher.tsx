import React from 'react';
import { Contrast, Moon, Sun } from 'lucide-react';
import { ThemeMode, useTheme } from '../context/ThemeContext';

const THEME_OPTIONS: {
  id: ThemeMode;
  label: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'clair', label: 'Clair', title: 'Thème clair', icon: Sun },
  { id: 'gris', label: 'Gris', title: 'Thème gris doux (anti-reflet)', icon: Contrast },
  { id: 'sombre', label: 'Sombre', title: 'Thème sombre', icon: Moon },
];

interface ThemeSwitcherProps {
  compact?: boolean;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ compact = false }) => {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Choisir le thème d’affichage"
      data-testid="theme-switcher"
      className="theme-switcher-shell inline-flex items-center rounded-xl border p-1 gap-0.5 shrink-0"
    >
      {THEME_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            aria-pressed={active}
            title={opt.title}
            data-theme-option={opt.id}
            className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
            } ${active ? 'theme-switcher-btn-active' : 'theme-switcher-btn-idle'}`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
