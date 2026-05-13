import { useState } from 'react';
import Alert from '../components/Alert/Alert';
import Button from '../components/Button/Button';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const variants = ['success', 'warning', 'error', 'info'] as const;

const messages: Record<typeof variants[number], { title: string; body: string }> = {
  success: { title: 'Changes saved', body: 'Your profile has been updated successfully.' },
  warning: { title: 'Subscription expiring', body: 'Your plan renews in 3 days. Update your billing info.' },
  error: { title: 'Payment failed', body: 'We couldn\'t charge your card. Please update your payment method.' },
  info: { title: 'Scheduled maintenance', body: 'The service will be unavailable on Sunday from 2–4 AM UTC.' },
};

const usageCode = `import Alert from './components/Alert/Alert'

// Variants
<Alert variant="success" title="Changes saved">
  Your profile has been updated successfully.
</Alert>

// Dismissible
function Example() {
  const [open, setOpen] = useState(true)

  return open ? (
    <Alert variant="info" title="Heads up" onDismiss={() => setOpen(false)}>
      This alert can be dismissed.
    </Alert>
  ) : null
}`;

const componentCode = `type AlertVariant = 'success' | 'warning' | 'error' | 'info'

interface AlertProps {
  variant?: AlertVariant
  title?: string
  onDismiss?: () => void
  children: React.ReactNode
  className?: string
}

export default function Alert({ variant = 'info', title, onDismiss, children, className }: AlertProps) {
  return (
    <div className={['alert', \`alert--\${variant}\`, className].filter(Boolean).join(' ')}>
      <span className="alert__icon">{icons[variant]}</span>
      <div className="alert__content">
        {title && <div className="alert__title">{title}</div>}
        <div className="alert__body">{children}</div>
      </div>
      {onDismiss && (
        <button className="alert__dismiss" onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  )
}`;

const cssCode = `.alert {
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid;
  align-items: flex-start;

  &__icon { flex-shrink: 0; width: 16px; height: 16px; margin-top: 2px; }
  &__content { flex: 1; min-width: 0; }
  &__title { font-weight: 500; font-size: 14px; line-height: 140%; margin-bottom: 2px; }
  &__body { font-size: 14px; line-height: 150%; }

  &__dismiss {
    flex-shrink: 0; width: 24px; height: 24px; border: none; background: transparent;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    border-radius: 4px; color: currentColor; opacity: 0.6; padding: 0; transition: opacity 0.15s;
    &:hover { opacity: 1; }
  }

  &--success { background: rgba(34, 197, 94, 0.08); border-color: rgba(34, 197, 94, 0.25); color: #15803d; }
  &--warning { background: rgba(234, 179, 8, 0.08); border-color: rgba(234, 179, 8, 0.25); color: #92400e; }
  &--error { background: rgba(239, 68, 68, 0.08); border-color: rgba(239, 68, 68, 0.25); color: #b91c1c; }
  &--info { background: rgba(59, 130, 246, 0.08); border-color: rgba(59, 130, 246, 0.25); color: #1d4ed8; }
}`;

export default function AlertPage() {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const dismiss = (v: string) => setDismissed((s) => new Set(s).add(v));
  const reset = () => setDismissed(new Set());

  return (
    <ComponentPage
      title="Alert"
      description="A full-width feedback strip with icon, optional title, and optional dismiss button. Four severity variants."
    >
      <ComponentSection title="Variants">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {variants.map((v) => (
            <Alert key={v} variant={v} title={messages[v].title}>
              {messages[v].body}
            </Alert>
          ))}
        </div>
      </ComponentSection>

      <ComponentSection title="Dismissible">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {variants.filter((v) => !dismissed.has(v)).map((v) => (
            <Alert key={v} variant={v} title={messages[v].title} onDismiss={() => dismiss(v)}>
              {messages[v].body}
            </Alert>
          ))}
          {dismissed.size > 0 && (
            <Button variant="ghost" size="sm" onClick={reset} style={{ alignSelf: 'flex-start' }}>
              Reset alerts
            </Button>
          )}
        </div>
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
