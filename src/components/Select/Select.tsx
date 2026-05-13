import { useId } from 'react';
import './Select.scss';

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Select({
  label,
  helperText,
  error,
  size = 'md',
  className,
  id,
  children,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div
      className={['select-field', `select-field--${size}`, error && 'select-field--error', className]
        .filter(Boolean)
        .join(' ')}
    >
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="select-field__wrapper">
        <select id={inputId} {...props}>
          {children}
        </select>
      </div>
      {(error || helperText) && (
        <span className="select-field__hint">{error ?? helperText}</span>
      )}
    </div>
  );
}
