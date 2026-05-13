import { useState, useEffect } from 'react';
import './ThemePicker.scss';

const presets = [
  { label: 'Blue', value: '#3b82f6' },
  { label: 'Emerald', value: '#10b981' },
  { label: 'Rose', value: '#f43f5e' },
  { label: 'Amber', value: '#f59e0b' },
  { label: 'Purple', value: '#aa3bff' },
];

function applyAccent(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const root = document.documentElement;
  root.style.setProperty('--accent', hex);
  root.style.setProperty('--accent-bg', `rgba(${r}, ${g}, ${b}, 0.1)`);
  root.style.setProperty('--accent-border', `rgba(${r}, ${g}, ${b}, 0.5)`);
}

function applyTheme(dark: boolean) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
}

export default function ThemePicker() {
  const [active, setActive] = useState(presets[0].value);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedAccent = localStorage.getItem('accent-color');
    if (savedAccent) {
      setActive(savedAccent);
      applyAccent(savedAccent);
    }

    const savedTheme = localStorage.getItem('color-scheme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    setIsDark(dark);
    applyTheme(dark);
  }, []);

  const select = (color: string) => {
    setActive(color);
    applyAccent(color);
    localStorage.setItem('accent-color', color);
  };

  const toggleMode = (dark: boolean) => {
    setIsDark(dark);
    applyTheme(dark);
    localStorage.setItem('color-scheme', dark ? 'dark' : 'light');
  };

  const isPreset = presets.some((p) => p.value === active);

  return (
    <div className="theme-picker">
      <span className="theme-picker__label">Appearance</span>
      <div className="theme-picker__mode">
        <button
          className={['theme-picker__mode-btn', !isDark ? 'theme-picker__mode-btn--active' : '']
            .filter(Boolean)
            .join(' ')}
          onClick={() => toggleMode(false)}
          title="Light mode"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          Light
        </button>
        <button
          className={['theme-picker__mode-btn', isDark ? 'theme-picker__mode-btn--active' : '']
            .filter(Boolean)
            .join(' ')}
          onClick={() => toggleMode(true)}
          title="Dark mode"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          Dark
        </button>
      </div>

      <span className="theme-picker__label">Accent</span>
      <div className="theme-picker__swatches">
        {presets.map(({ value, label }) => (
          <button
            key={value}
            className={[
              'theme-picker__swatch',
              active === value ? 'theme-picker__swatch--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ background: value }}
            title={label}
            onClick={() => select(value)}
          />
        ))}

        <label
          className={['theme-picker__custom', !isPreset ? 'theme-picker__custom--active' : '']
            .filter(Boolean)
            .join(' ')}
          style={{ background: !isPreset ? active : undefined }}
          title="Custom color"
        >
          {isPreset && <span className="theme-picker__custom-icon" />}
          <input type="color" value={active} onChange={(e) => select(e.target.value)} />
        </label>
      </div>
    </div>
  );
}
