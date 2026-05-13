import { NavLink } from 'react-router-dom';
import ThemePicker from '../ThemePicker/ThemePicker';
import './SideNav.scss';

interface NavGroup {
  label: string | null;
  links: { to: string; label: string }[];
}

export const navGroups: NavGroup[] = [
  {
    label: null,
    links: [{ to: '/', label: 'Home' }],
  },
  {
    label: 'Components',
    links: [
      { to: '/button', label: 'Button' },
      { to: '/card', label: 'Card' },
      { to: '/tabs', label: 'Tabs' },
    ],
  },
  {
    label: 'Forms',
    links: [
      { to: '/input', label: 'Input' },
      { to: '/textarea', label: 'Textarea' },
      { to: '/select', label: 'Select' },
      { to: '/toggle', label: 'Toggle' },
      { to: '/checkbox', label: 'Checkbox' },
      { to: '/radio', label: 'Radio' },
      { to: '/date-picker', label: 'Date Picker' },
    ],
  },
  {
    label: 'Feedback',
    links: [
      { to: '/badge', label: 'Badge' },
      { to: '/alert', label: 'Alert' },
      { to: '/toast', label: 'Toast' },
      { to: '/spinner', label: 'Spinner' },
    ],
  },
  {
    label: 'Overlay',
    links: [
      { to: '/modal', label: 'Modal' },
      { to: '/tooltip', label: 'Tooltip' },
    ],
  },
];

export default function SideNav() {
  return (
    <nav className="side-nav">
      <div className="side-nav__brand">
        <div className="side-nav__brand-mark" />
        <span>CCS UI</span>
      </div>
      <ul className="side-nav__list">
        {navGroups.map(({ label, links }) => (
          <li key={label ?? '__home'} className="side-nav__group">
            {label && <span className="side-nav__group-label">{label}</span>}
            <ul>
              {links.map(({ to, label: linkLabel }) => (
                <li key={to}>
                  <NavLink to={to} end={to === '/'}>
                    {linkLabel}
                  </NavLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="side-nav__footer">
        <ThemePicker />
      </div>
    </nav>
  );
}
