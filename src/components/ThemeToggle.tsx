import { Monitor, Moon, Sun } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { useTheme, type ThemeMode } from '../theme/ThemeContext';
import './chrome.css';

interface ThemeOption {
  id: ThemeMode;
  icon: typeof Monitor;
}

const THEME_OPTIONS: readonly ThemeOption[] = [
  { id: 'system', icon: Monitor },
  { id: 'light', icon: Sun },
  { id: 'dark', icon: Moon },
];

export function ThemeToggle() {
  const { mode, setMode } = useTheme();
  const { t } = useI18n();

  const getLabel = (optionId: ThemeMode): string => {
    switch (optionId) {
      case 'system':
        return t.a11y.themeSystem;
      case 'light':
        return t.a11y.themeLight;
      case 'dark':
        return t.a11y.themeDark;
    }
  };

  return (
    <div
      className="vcpd-theme-toggle"
      role="group"
      aria-label={t.a11y.themeSwitcher}
    >
      {THEME_OPTIONS.map((option) => {
        const Icon = option.icon;
        const label = getLabel(option.id);
        const isActive = mode === option.id;

        return (
          <button
            key={option.id}
            type="button"
            className={
              isActive
                ? 'vcpd-theme-btn vcpd-theme-btn-active'
                : 'vcpd-theme-btn'
            }
            onClick={() => setMode(option.id)}
            aria-label={label}
            aria-pressed={isActive}
            title={label}
          >
            <Icon size={16} strokeWidth={1.85} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
