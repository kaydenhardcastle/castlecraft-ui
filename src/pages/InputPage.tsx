import Input from '../components/Input/Input';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const sizes = ['sm', 'md', 'lg'] as const;

const usageCode = `import Input from './components/Input/Input'

// Sizes
<Input size="sm" placeholder="Small" />
<Input size="md" placeholder="Medium" />
<Input size="lg" placeholder="Large" />

// With label and helper text
<Input label="Email" helperText="We'll never share your email." placeholder="you@example.com" />

// Error state
<Input label="Username" error="Username is already taken." defaultValue="kayden" />

// Disabled
<Input placeholder="Disabled" disabled />`;

const componentCode = `interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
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
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div
      className={['input-field', \`input-field--\${size}\`, error && 'input-field--error', className]
        .filter(Boolean)
        .join(' ')}
    >
      {label && <label htmlFor={inputId}>{label}</label>}
      <input id={inputId} {...props} />
      {(error || helperText) && (
        <span className="input-field__hint">{error ?? helperText}</span>
      )}
    </div>
  )
}`;

const cssCode = `.input-field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-h);
    letter-spacing: 0.01em;
  }

  input {
    border: 1.5px solid var(--border);
    border-radius: 6px;
    background: var(--bg);
    color: var(--text-h);
    font-family: var(--sans);
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
    width: 100%;
    box-sizing: border-box;

    &::placeholder { color: var(--text); opacity: 0.55; }
    &:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-bg); }
    &:disabled { opacity: 0.5; cursor: not-allowed; background: var(--social-bg); }
  }

  &--sm input { font-size: 13px; padding: 6px 10px; }
  &--md input { font-size: 15px; padding: 9px 12px; }
  &--lg input { font-size: 16px; padding: 12px 14px; }

  &--error input {
    border-color: #ef4444;
    &:focus { box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15); }
  }

  &__hint { font-size: 13px; color: var(--text); line-height: 140%; }
  &--error &__hint { color: #ef4444; }
}`;

export default function InputPage() {
  return (
    <ComponentPage
      title="Input"
      description="A text input with label, helper text, error, and three sizes. Extends all native input attributes."
    >
      <ComponentSection title="Sizes">
        <PreviewRow grid>
          {sizes.map((s) => (
            <Input key={s} size={s} placeholder={`${s.toUpperCase()} size`} />
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="States">
        <PreviewRow grid>
          <Input placeholder="Default" />
          <Input placeholder="With value" defaultValue="Hello world" />
          <Input placeholder="Disabled" disabled />
          <Input placeholder="Error state" error="This field is required." />
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Labeled">
        <PreviewRow grid>
          <Input
            label="Email address"
            placeholder="you@example.com"
            helperText="We'll never share your email."
            type="email"
          />
          <Input
            label="Username"
            defaultValue="kayden123"
            error="Username is already taken."
          />
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Usage">
        <CodeBlock code={usageCode} language="tsx" />
      </ComponentSection>

      <ComponentSection title="Component">
        <CodeBlock code={componentCode} language="tsx" />
      </ComponentSection>

      <ComponentSection title="CSS">
        <CodeBlock code={cssCode} language="scss" />
      </ComponentSection>
    </ComponentPage>
  );
}
