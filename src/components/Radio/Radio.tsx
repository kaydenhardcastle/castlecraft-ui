import './Radio.scss';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label className={['radio', className].filter(Boolean).join(' ')}>
      <input type="radio" {...props} />
      <span className="radio__dot" />
      {label && <span className="radio__label">{label}</span>}
    </label>
  );
}
