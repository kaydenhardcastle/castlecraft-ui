import Button from '../components/Button/Button';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const variants = ['primary', 'secondary', 'outline', 'ghost'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const usageCode = `import Button from './components/Button/Button'

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`;

const cssCode = `.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 8px;
  font-family: var(--sans);
  font-weight: 500;
  cursor: pointer;
  transition:
    opacity 0.2s,
    background 0.2s,
    color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
  white-space: nowrap;
  letter-spacing: 0.01em;

  &--sm {
    font-size: 13px;
    padding: 6px 14px;
    border-radius: 5px;
    border: 1.5px solid transparent;
  }

  &--md {
    font-size: 15px;
    padding: 9px 20px;
    border: 2px solid transparent;
  }

  &--lg {
    font-size: 16px;
    padding: 12px 28px;
    border-radius: 5px;
    border: 2px solid transparent;
  }

  &--primary {
    background: var(--accent);
    color: #fff;

    &:hover { opacity: 0.85; }
  }

  &--secondary {
    background: var(--accent-bg);
    color: var(--accent);

    &:hover { border-color: var(--accent-border); }
  }

  &--outline {
    background: transparent;
    color: var(--text-h);
    border-color: var(--border);

    &:hover {
      border-color: var(--accent);
      color: var(--accent);
    }
  }

  &--ghost {
    background: transparent;
    color: var(--text);

    &:hover {
      background: var(--accent-bg);
      color: var(--accent);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
}`;

const componentCode = `interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={['button', \`button--\${variant}\`, \`button--\${size}\`, className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}`;

export default function ButtonPage() {
  return (
    <ComponentPage
      title="Button"
      description="A flexible, accessible button with four variants and three sizes. Fully keyboard navigable and disabled-state aware."
    >
      <ComponentSection title="Variants">
        <PreviewRow>
          {variants.map((v) => (
            <Button key={v} variant={v}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </Button>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Sizes">
        <PreviewRow alignCenter>
          {sizes.map((s) => (
            <Button key={s} size={s}>
              {s.toUpperCase()}
            </Button>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="States">
        <PreviewRow>
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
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
