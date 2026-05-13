import Radio from '../components/Radio/Radio';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const usageCode = `import Radio from './components/Radio/Radio'

// States
<Radio label="Unselected" name="demo" />
<Radio label="Selected" name="demo" defaultChecked />
<Radio label="Disabled" name="demo" disabled />

// Group — use the same name to link them
<Radio label="Starter" name="plan" defaultChecked />
<Radio label="Pro" name="plan" />
<Radio label="Enterprise" name="plan" />`;

const componentCode = `interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export default function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label className={['radio', className].filter(Boolean).join(' ')}>
      <input type="radio" {...props} />
      <span className="radio__dot" />
      {label && <span className="radio__label">{label}</span>}
    </label>
  )
}`;

const cssCode = `.radio {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;

  input { position: absolute; opacity: 0; width: 0; height: 0; }

  &__dot {
    width: 18px;
    height: 18px;
    border: 1.5px solid var(--border);
    border-radius: 50%;
    background: var(--bg);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: border-color 0.15s;

    &::after {
      content: '';
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
      transform: scale(0);
      transition: transform 0.15s;
    }
  }

  input:checked + .radio__dot {
    border-color: var(--accent);
    &::after { transform: scale(1); }
  }

  input:focus-visible + .radio__dot { outline: 2px solid var(--accent); outline-offset: 2px; }
  input:disabled + .radio__dot { opacity: 0.45; cursor: not-allowed; }
  input:disabled ~ .radio__label { opacity: 0.45; }

  &__label { font-size: 15px; color: var(--text-h); line-height: 140%; }
}`;

export default function RadioPage() {
  return (
    <ComponentPage
      title="Radio"
      description="A custom-styled radio input. Group radios by sharing a name attribute — only one can be selected at a time."
    >
      <ComponentSection title="States">
        <PreviewRow>
          <Radio label="Unselected" name="states" />
          <Radio label="Selected" name="states" defaultChecked />
          <Radio label="Disabled" name="disabled-demo" disabled />
          <Radio label="Disabled selected" name="disabled-demo" disabled defaultChecked />
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Group">
        <PreviewRow>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Radio label="Starter — Free forever" name="plan" defaultChecked />
            <Radio label="Pro — $12 / month" name="plan" />
            <Radio label="Enterprise — Custom pricing" name="plan" />
          </div>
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
