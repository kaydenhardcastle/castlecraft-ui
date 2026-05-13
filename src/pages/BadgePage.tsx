import Badge from '../components/Badge/Badge';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const variants = ['default', 'success', 'warning', 'error', 'info'] as const;

const usageCode = `import Badge from './components/Badge/Badge'

// Variants
<Badge variant="default">Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="info">Info</Badge>

// With dot indicator
<Badge variant="success" dot>Online</Badge>
<Badge variant="error" dot>Offline</Badge>`;

const componentCode = `interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  dot?: boolean
}

export default function Badge({
  variant = 'default',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={['badge', \`badge--\${variant}\`, className].filter(Boolean).join(' ')}
      {...props}
    >
      {dot && <span className="badge__dot" />}
      {children}
    </span>
  )
}`;

const cssCode = `.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 999px;
  white-space: nowrap;
  border: 1px solid transparent;
  letter-spacing: 0.01em;

  &__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;
  }

  &--default { background: var(--social-bg); color: var(--text-h); border-color: var(--border); }

  &--success {
    background: rgba(34, 197, 94, 0.1);
    color: #16a34a;
    border-color: rgba(34, 197, 94, 0.25);
  }

  &--warning {
    background: rgba(234, 179, 8, 0.1);
    color: #b45309;
    border-color: rgba(234, 179, 8, 0.25);
  }

  &--error {
    background: rgba(239, 68, 68, 0.1);
    color: #dc2626;
    border-color: rgba(239, 68, 68, 0.25);
  }

  &--info {
    background: rgba(59, 130, 246, 0.1);
    color: #2563eb;
    border-color: rgba(59, 130, 246, 0.25);
  }
}`;

export default function BadgePage() {
  return (
    <ComponentPage
      title="Badge"
      description="A small inline label for status, category, or count. Five severity variants and an optional dot indicator."
    >
      <ComponentSection title="Variants">
        <PreviewRow alignCenter>
          {variants.map((v) => (
            <Badge key={v} variant={v}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </Badge>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Dot Indicator">
        <PreviewRow alignCenter>
          {variants.map((v) => (
            <Badge key={v} variant={v} dot>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </Badge>
          ))}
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
