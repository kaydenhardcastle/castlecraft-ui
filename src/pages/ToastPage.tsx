import { useEffect, useState } from 'react';
import Button from '../components/Button/Button';
import Toast from '../components/Toast/Toast';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

type ToastVariant = 'success' | 'warning' | 'error' | 'info';

const variants = ['success', 'warning', 'error', 'info'] as const;

const toastContent: Record<ToastVariant, { title: string; body: string }> = {
  success: { title: 'Changes saved', body: 'Your profile has been updated.' },
  warning: { title: 'Almost at limit', body: 'You\'ve used 90% of your storage.' },
  error: { title: 'Upload failed', body: 'The file could not be uploaded. Try again.' },
  info: { title: 'Update available', body: 'A new version is ready to install.' },
};

const usageCode = `import { useState, useEffect } from 'react'
import Toast from './components/Toast/Toast'

function Example() {
  const [open, setOpen] = useState(false)

  const show = () => {
    setOpen(true)
    setTimeout(() => setOpen(false), 4000)
  }

  return (
    <>
      <button onClick={show}>Show toast</button>
      <Toast
        open={open}
        variant="success"
        title="Changes saved"
        onDismiss={() => setOpen(false)}
      >
        Your profile has been updated.
      </Toast>
    </>
  )
}`;

const componentCode = `interface ToastProps {
  open: boolean
  variant?: 'success' | 'warning' | 'error' | 'info'
  title?: string
  onDismiss?: () => void
  children: React.ReactNode
}

export default function Toast({ open, variant = 'info', title, onDismiss, children }: ToastProps) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (open) {
      setMounted(true)
      const raf = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
      return () => cancelAnimationFrame(raf)
    } else {
      setVisible(false)
      const t = setTimeout(() => setMounted(false), 250)
      return () => clearTimeout(t)
    }
  }, [open])

  if (!mounted) return null

  return createPortal(
    <div className={['toast', \`toast--\${variant}\`, visible && 'toast--visible'].filter(Boolean).join(' ')}>
      ...
    </div>,
    document.body
  )
}`;

const cssCode = `.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 300;
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid;
  align-items: flex-start;
  box-shadow: var(--shadow);
  min-width: 280px;
  max-width: 400px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.2s, transform 0.2s;

  &--visible { opacity: 1; transform: translateY(0); }

  &--success { background: rgba(34, 197, 94, 0.08); border-color: rgba(34, 197, 94, 0.25); color: #15803d; }
  &--warning { background: rgba(234, 179, 8, 0.08); border-color: rgba(234, 179, 8, 0.25); color: #92400e; }
  &--error { background: rgba(239, 68, 68, 0.08); border-color: rgba(239, 68, 68, 0.25); color: #b91c1c; }
  &--info { background: rgba(59, 130, 246, 0.08); border-color: rgba(59, 130, 246, 0.25); color: #1d4ed8; }
}`;

export default function ToastPage() {
  const [active, setActive] = useState<{ variant: ToastVariant } | null>(null);

  const show = (variant: ToastVariant) => setActive({ variant });
  const hide = () => setActive(null);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(hide, 4000);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <ComponentPage
      title="Toast"
      description="An ephemeral notification rendered in a portal at the bottom-right of the screen. Slides in and out via CSS transition. Auto-dismisses after a timeout."
    >
      <ComponentSection title="Variants">
        <PreviewRow alignCenter>
          {variants.map((v) => (
            <Button key={v} variant="outline" onClick={() => show(v)}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </Button>
          ))}
        </PreviewRow>
      </ComponentSection>

      <Toast
        open={!!active}
        variant={active?.variant}
        title={active ? toastContent[active.variant].title : undefined}
        onDismiss={hide}
      >
        {active ? toastContent[active.variant].body : null}
      </Toast>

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
