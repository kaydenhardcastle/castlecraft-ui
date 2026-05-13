import Checkbox from '../components/Checkbox/Checkbox';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const usageCode = `import Checkbox from './components/Checkbox/Checkbox'

// States
<Checkbox label="Unchecked" />
<Checkbox label="Checked" defaultChecked />
<Checkbox label="Disabled" disabled />
<Checkbox label="Disabled checked" disabled defaultChecked />

// Group
<Checkbox label="Design" defaultChecked />
<Checkbox label="Engineering" defaultChecked />
<Checkbox label="Marketing" />`;

const componentCode = `interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export default function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label className={['checkbox', className].filter(Boolean).join(' ')}>
      <input type="checkbox" {...props} />
      <span className="checkbox__box" />
      {label && <span className="checkbox__label">{label}</span>}
    </label>
  )
}`;

const cssCode = `.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;

  input { position: absolute; opacity: 0; width: 0; height: 0; }

  &__box {
    width: 18px;
    height: 18px;
    border: 1.5px solid var(--border);
    border-radius: 4px;
    background: var(--bg);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.15s, border-color 0.15s;

    &::after {
      content: '';
      width: 5px;
      height: 9px;
      border: 2px solid #fff;
      border-top: none;
      border-left: none;
      transform: rotate(45deg) scale(0) translateY(-1px);
      transition: transform 0.15s;
    }
  }

  input:checked + .checkbox__box {
    background: var(--accent);
    border-color: var(--accent);
    &::after { transform: rotate(45deg) scale(1) translateY(-1px); }
  }

  input:focus-visible + .checkbox__box { outline: 2px solid var(--accent); outline-offset: 2px; }
  input:disabled + .checkbox__box { opacity: 0.45; cursor: not-allowed; }
  input:disabled ~ .checkbox__label { opacity: 0.45; }

  &__label { font-size: 15px; color: var(--text-h); line-height: 140%; }
}`;

export default function CheckboxPage() {
  return (
    <ComponentPage
      title="Checkbox"
      description="A custom-styled checkbox built on a hidden input. Animated check mark, keyboard accessible, supports disabled state."
    >
      <ComponentSection title="States">
        <PreviewRow>
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled checked" disabled defaultChecked />
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Group">
        <PreviewRow>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Checkbox label="Design" defaultChecked />
            <Checkbox label="Engineering" defaultChecked />
            <Checkbox label="Marketing" />
            <Checkbox label="Operations" />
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
