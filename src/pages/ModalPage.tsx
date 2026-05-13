import { useState } from 'react';
import Button from '../components/Button/Button';
import Modal from '../components/Modal/Modal';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const sizes = ['sm', 'md', 'lg'] as const;

const usageCode = `import { useState } from 'react'
import Modal from './components/Modal/Modal'
import Button from './components/Button/Button'

function Example() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm action"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </>
        }
      >
        Are you sure you want to continue? This action cannot be undone.
      </Modal>
    </>
  )
}`;

const componentCode = `interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  footer?: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export default function Modal({ open, onClose, title, footer, size = 'md', children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={['modal', \`modal--\${size}\`].join(' ')}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="modal__header">
            <h2>{title}</h2>
            <button className="modal__close" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>
        )}
        <div className="modal__body">{children}</div>
        {footer && <div className="modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  )
}`;

const cssCode = `.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 24px;
  box-sizing: border-box;
}

.modal {
  background: var(--bg);
  border-radius: 10px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  width: 100%;
  max-height: calc(100svh - 48px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  &--sm { max-width: 400px; }
  &--md { max-width: 560px; }
  &--lg { max-width: 720px; }

  &__header {
    padding: 20px 24px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;

    h2 { margin: 0; font-size: 18px; letter-spacing: -0.2px; }
  }

  &__close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: none;
    background: transparent;
    color: var(--text);
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.15s, color 0.15s;

    &:hover { background: var(--accent-bg); color: var(--accent); }
    &:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  }

  &__body {
    padding: 0 24px 24px;
    color: var(--text);
    font-size: 15px;
    line-height: 160%;
    flex: 1;

    &:first-child { padding-top: 24px; }
  }

  &__footer {
    padding: 16px 24px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    flex-shrink: 0;
  }
}`;

type ModalId = typeof sizes[number] | 'footer' | null;

export default function ModalPage() {
  const [open, setOpen] = useState<ModalId>(null);
  const close = () => setOpen(null);

  return (
    <ComponentPage
      title="Modal"
      description="A dialog overlay rendered into document.body via a portal. Closes on backdrop click or Escape. Locks body scroll while open."
    >
      <ComponentSection title="Sizes">
        <PreviewRow>
          {sizes.map((s) => (
            <Button key={s} variant="outline" onClick={() => setOpen(s)}>
              Open {s.toUpperCase()}
            </Button>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="With Footer">
        <PreviewRow>
          <Button onClick={() => setOpen('footer')}>Open with footer</Button>
        </PreviewRow>
      </ComponentSection>

      {sizes.map((s) => (
        <Modal key={s} open={open === s} onClose={close} title={`${s.toUpperCase()} Modal`} size={s}>
          This is a <strong>{s}</strong> modal. Click outside or press{' '}
          <code>Escape</code> to close.
        </Modal>
      ))}

      <Modal
        open={open === 'footer'}
        onClose={close}
        title="Delete project"
        footer={
          <>
            <Button variant="ghost" onClick={close}>Cancel</Button>
            <Button onClick={close}>Confirm delete</Button>
          </>
        }
      >
        Are you sure you want to delete this project? All data will be permanently removed and
        cannot be recovered.
      </Modal>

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
