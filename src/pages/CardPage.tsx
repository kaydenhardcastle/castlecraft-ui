import Button from '../components/Button/Button';
import Card from '../components/Card/Card';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const variants = ['default', 'elevated', 'outline', 'flat'] as const;

const usageCode = `import Card from './components/Card/Card'

// With header
<Card variant="default" header="Title">Body content here.</Card>
<Card variant="elevated" header="Title">Body content here.</Card>

// No header
<Card variant="outline">Body-only content, no header needed.</Card>

// With footer
<Card
  header="Card Title"
  footer={<Button size="sm">Action</Button>}
>
  Card body content.
</Card>`;

const cssCode = `.card {
  border-radius: 5px;
  overflow: hidden;
  transition:
    box-shadow 0.2s,
    border-color 0.2s;

  &--default {
    background: var(--bg);
    border: 1px solid var(--border);
  }

  &--elevated {
    background: var(--bg);
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
  }

  &--outline {
    background: var(--bg);
    border: 1.5px solid var(--accent-border);
  }

  &--flat {
    background: var(--social-bg);
    border: 1px solid transparent;
  }

  &__header {
    padding: 16px 20px 6px;
    font-family: var(--heading);
    font-weight: 600;
    font-size: 16px;
    color: var(--text-h);
    letter-spacing: -0.1px;
  }

  &__header + &__body {
    padding-top: 10px;
  }

  &__body {
    padding: 20px;
    font-size: 15px;
    line-height: 160%;
    color: var(--text);
  }

  &__footer {
    padding: 12px 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
}`;

const componentCode = `interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outline' | 'flat'
  header?: React.ReactNode
  footer?: React.ReactNode
}

export default function Card({
  variant = 'default',
  header,
  footer,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={['card', \`card--\${variant}\`, className].filter(Boolean).join(' ')}
      {...props}
    >
      {header && <div className="card__header">{header}</div>}
      {children && <div className="card__body">{children}</div>}
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  )
}`;

export default function CardPage() {
  return (
    <ComponentPage
      title="Card"
      description="A versatile surface for grouping related content. Supports four visual variants and optional header and footer slots."
    >
      <ComponentSection title="Variants">
        <PreviewRow grid>
          {variants.map((v) => (
            <Card key={v} variant={v} header={v.charAt(0).toUpperCase() + v.slice(1)}>
              A card with the <strong>{v}</strong> variant for surfacing grouped content.
            </Card>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="No Header">
        <PreviewRow grid>
          {variants.map((v) => (
            <Card key={v} variant={v}>
              A <strong>{v}</strong> card with body content only — no header slot.
            </Card>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="With Footer">
        <PreviewRow grid>
          <Card
            header="Project Update"
            footer={
              <>
                <Button size="sm">View</Button>
                <Button size="sm" variant="ghost">
                  Dismiss
                </Button>
              </>
            }
          >
            The Q2 milestone is on track. All deliverables are scoped and assigned.
          </Card>
          <Card
            variant="elevated"
            header="Notification"
            footer={<Button size="sm" variant="outline">Mark as read</Button>}
          >
            You have 3 new comments on your recent pull request.
          </Card>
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
