import Button from '../components/Button/Button';
import Spinner from '../components/Spinner/Spinner';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const sizes = ['sm', 'md', 'lg'] as const;

const usageCode = `import Spinner from './components/Spinner/Spinner'

// Sizes
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />

// Inline with text
<span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
  <Spinner size="sm" />
  Loading...
</span>

// Inside a button
<Button disabled>
  <Spinner size="sm" />
  Saving...
</Button>`;

const componentCode = `interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <svg
      className={['spinner', \`spinner--\${size}\`, className].filter(Boolean).join(' ')}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Loading"
    >
      <circle
        cx="12" cy="12" r="10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="47 16"
      />
    </svg>
  )
}`;

const cssCode = `@keyframes spinner-spin {
  to { transform: rotate(360deg); }
}

.spinner {
  color: var(--accent);
  animation: spinner-spin 0.75s linear infinite;
  transform-origin: center;
  flex-shrink: 0;

  &--sm { width: 16px; height: 16px; }
  &--md { width: 24px; height: 24px; }
  &--lg { width: 40px; height: 40px; }
}`;

export default function SpinnerPage() {
  return (
    <ComponentPage
      title="Spinner"
      description="A rotating SVG arc that inherits color from the accent token. Three sizes, no JavaScript — pure CSS animation."
    >
      <ComponentSection title="Sizes">
        <PreviewRow alignCenter>
          {sizes.map((s) => (
            <Spinner key={s} size={s} />
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="In Context">
        <PreviewRow alignCenter>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px', color: 'var(--text)' }}>
            <Spinner size="sm" />
            Loading data…
          </span>
          <Button disabled>
            <Spinner size="sm" />
            Saving…
          </Button>
          <Button variant="secondary" disabled>
            <Spinner size="sm" />
            Processing…
          </Button>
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
