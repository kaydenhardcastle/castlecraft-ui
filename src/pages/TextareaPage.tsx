import Textarea from '../components/Textarea/Textarea';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const usageCode = `import Textarea from './components/Textarea/Textarea'

// Default
<Textarea placeholder="Write something..." />

// With label and helper text
<Textarea
  label="Bio"
  helperText="Max 300 characters."
  placeholder="Tell us about yourself..."
  rows={3}
/>

// Error state
<Textarea label="Message" error="Message cannot be empty." />

// Disabled
<Textarea placeholder="Disabled" disabled />`;

const componentCode = `interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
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
  const generatedId = useId()
  const inputId = id ?? generatedId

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
  )
}`;

const cssCode = `.textarea-field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-h);
    letter-spacing: 0.01em;
  }

  textarea {
    border: 1.5px solid var(--border);
    border-radius: 6px;
    background: var(--bg);
    color: var(--text-h);
    font-family: var(--sans);
    font-size: 15px;
    padding: 9px 12px;
    resize: vertical;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
    width: 100%;
    box-sizing: border-box;
    line-height: 155%;

    &::placeholder { color: var(--text); opacity: 0.55; }
    &:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-bg); }
    &:disabled { opacity: 0.5; cursor: not-allowed; background: var(--social-bg); resize: none; }
  }

  &--error textarea {
    border-color: #ef4444;
    &:focus { box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15); }
  }

  &__hint { font-size: 13px; color: var(--text); line-height: 140%; }
  &--error &__hint { color: #ef4444; }
}`;

export default function TextareaPage() {
  return (
    <ComponentPage
      title="Textarea"
      description="A multiline text input with label, helper text, and error state. Vertically resizable by default."
    >
      <ComponentSection title="States">
        <PreviewRow grid>
          <Textarea placeholder="Default" />
          <Textarea placeholder="Disabled" disabled />
          <Textarea label="Message" error="Message cannot be empty." />
          <Textarea
            label="Bio"
            helperText="Tell us about yourself."
            placeholder="I'm a designer who..."
            rows={3}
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
