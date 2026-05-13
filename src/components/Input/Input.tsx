import { useId } from 'react';
import './Input.scss';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Input({
  label,
  helperText,
  error,
  size = 'md',
  className,
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div
      className={['input-field', `input-field--${size}`, error && 'input-field--error', className]
        .filter(Boolean)
        .join(' ')}
    >
      {label && <label htmlFor={inputId}>{label}</label>}
      <input id={inputId} {...props} />
      {(error || helperText) && (
        <span className="input-field__hint">{error ?? helperText}</span>
      )}
    </div>
  );
}
