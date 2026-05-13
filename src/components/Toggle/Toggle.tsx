import './Toggle.scss';

interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Toggle({ label, size = 'md', className, ...props }: ToggleProps) {
  return (
    <label className={['toggle', `toggle--${size}`, className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" {...props} />
      <span className="toggle__track">
        <span className="toggle__thumb" />
      </span>
      {label && <span className="toggle__label">{label}</span>}
    </label>
  );
}
