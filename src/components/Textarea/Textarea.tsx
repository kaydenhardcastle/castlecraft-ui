import { useId } from 'react';
import './Textarea.scss';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export default function Textarea({
  label,
  helperText,
  error,
  className,
  id,
  rows = 4,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div
      className={['textarea-field', error && 'textarea-field--error', className]
        .filter(Boolean)
        .join(' ')}
    >
      {label && <label htmlFor={inputId}>{label}</label>}
      <textarea id={inputId} rows={rows} {...props} />
      {(error || helperText) && (
        <span className="textarea-field__hint">{error ?? helperText}</span>
      )}
    </div>
  );
}
