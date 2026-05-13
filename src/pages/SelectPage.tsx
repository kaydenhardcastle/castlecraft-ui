import Select from '../components/Select/Select';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const sizes = ['sm', 'md', 'lg'] as const;

const usageCode = `import Select from './components/Select/Select'

// Sizes
<Select size="sm">
  <option>Option A</option>
</Select>

// With label and helper text
<Select label="Country" helperText="Select your country of residence.">
  <option>United States</option>
  <option>United Kingdom</option>
  <option>Canada</option>
</Select>

// Error state
<Select label="Plan" error="Please select a plan.">
  <option value="">Choose a plan</option>
  <option>Starter</option>
  <option>Pro</option>
</Select>

// Disabled
<Select disabled>
  <option>Disabled</option>
</Select>`;

const componentCode = `interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  helperText?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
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
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div
      className={['select-field', \`select-field--\${size}\`, error && 'select-field--error', className]
        .filter(Boolean)
        .join(' ')}
    >
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="select-field__wrapper">
        <select id={inputId} {...props}>{children}</select>
      </div>
      {(error || helperText) && (
        <span className="select-field__hint">{error ?? helperText}</span>
      )}
    </div>
  )
}`;

const cssCode = `.select-field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  label { font-size: 14px; font-weight: 500; color: var(--text-h); letter-spacing: 0.01em; }

  &__wrapper {
    position: relative;

    &::after {
      content: '';
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 5px solid var(--text);
      pointer-events: none;
    }
  }

  select {
    appearance: none;
    width: 100%;
    border: 1.5px solid var(--border);
    border-radius: 6px;
    background: var(--bg);
    color: var(--text-h);
    font-family: var(--sans);
    cursor: pointer;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
    box-sizing: border-box;

    &:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-bg); }
    &:disabled { opacity: 0.5; cursor: not-allowed; background: var(--social-bg); }
  }

  &--sm select { font-size: 13px; padding: 6px 32px 6px 10px; }
  &--md select { font-size: 15px; padding: 9px 36px 9px 12px; }
  &--lg select { font-size: 16px; padding: 12px 40px 12px 14px; }

  &--error select {
    border-color: #ef4444;
    &:focus { box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15); }
  }

  &__hint { font-size: 13px; color: var(--text); line-height: 140%; }
  &--error &__hint { color: #ef4444; }
}`;

export default function SelectPage() {
  return (
    <ComponentPage
      title="Select"
      description="A styled dropdown with a custom arrow indicator. Supports label, helper text, error, and three sizes."
    >
      <ComponentSection title="Sizes">
        <PreviewRow grid>
          {sizes.map((s) => (
            <Select key={s} size={s}>
              <option>{s.toUpperCase()} size</option>
              <option>Option B</option>
              <option>Option C</option>
            </Select>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="States">
        <PreviewRow grid>
          <Select>
            <option>Default</option>
            <option>Option B</option>
          </Select>
          <Select disabled>
            <option>Disabled</option>
          </Select>
          <Select
            label="Plan"
            error="Please select a plan."
          >
            <option value="">Choose a plan</option>
            <option>Starter</option>
            <option>Pro</option>
          </Select>
          <Select
            label="Country"
            helperText="Select your country of residence."
          >
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Canada</option>
          </Select>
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
