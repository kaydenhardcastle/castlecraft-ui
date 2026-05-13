import Toggle from '../components/Toggle/Toggle';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const sizes = ['sm', 'md', 'lg'] as const;

const usageCode = `import Toggle from './components/Toggle/Toggle'

// Sizes
<Toggle size="sm" label="Small" />
<Toggle size="md" label="Medium" />
<Toggle size="lg" label="Large" />

// States
<Toggle label="Off by default" />
<Toggle label="On by default" defaultChecked />
<Toggle label="Disabled" disabled />
<Toggle label="Disabled on" disabled defaultChecked />`;

const componentCode = `interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function Toggle({ label, size = 'md', className, ...props }: ToggleProps) {
  return (
    <label className={['toggle', \`toggle--\${size}\`, className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" {...props} />
      <span className="toggle__track">
        <span className="toggle__thumb" />
      </span>
      {label && <span className="toggle__label">{label}</span>}
    </label>
  )
}`;

const cssCode = `.toggle {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;

  input { position: absolute; opacity: 0; width: 0; height: 0; }

  &__track {
    position: relative;
    background: var(--border);
    border-radius: 999px;
    flex-shrink: 0;
    transition: background 0.2s;
  }

  &__thumb {
    position: absolute;
    top: 50%;
    left: 3px;
    transform: translateY(-50%);
    background: #fff;
    border-radius: 50%;
    transition: left 0.15s;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }

  input:checked + .toggle__track { background: var(--accent); }
  input:focus-visible + .toggle__track { outline: 2px solid var(--accent); outline-offset: 2px; }
  input:disabled + .toggle__track { opacity: 0.45; cursor: not-allowed; }

  &__label { font-size: 15px; color: var(--text-h); }

  &--sm {
    .toggle__track { width: 32px; height: 18px; }
    .toggle__thumb { width: 12px; height: 12px; }
    input:checked + .toggle__track .toggle__thumb { left: 17px; }
  }

  &--md {
    .toggle__track { width: 40px; height: 22px; }
    .toggle__thumb { width: 16px; height: 16px; }
    input:checked + .toggle__track .toggle__thumb { left: 21px; }
  }

  &--lg {
    .toggle__track { width: 48px; height: 26px; }
    .toggle__thumb { width: 20px; height: 20px; }
    input:checked + .toggle__track .toggle__thumb { left: 25px; }
  }
}`;

export default function TogglePage() {
  return (
    <ComponentPage
      title="Toggle"
      description="A switch input built on a hidden checkbox. Fully keyboard and screen-reader accessible via role='switch'."
    >
      <ComponentSection title="Sizes">
        <PreviewRow>
          {sizes.map((s) => (
            <Toggle key={s} size={s} label={s.charAt(0).toUpperCase() + s.slice(1)} defaultChecked />
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="States">
        <PreviewRow>
          <Toggle label="Off" />
          <Toggle label="On" defaultChecked />
          <Toggle label="Disabled" disabled />
          <Toggle label="Disabled on" disabled defaultChecked />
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
