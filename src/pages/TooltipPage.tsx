import Button from '../components/Button/Button';
import Tooltip from '../components/Tooltip/Tooltip';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const positions = ['top', 'right', 'bottom', 'left'] as const;

const usageCode = `import Tooltip from './components/Tooltip/Tooltip'
import Button from './components/Button/Button'

// Positions
<Tooltip content="Top tooltip" position="top">
  <Button variant="outline">Hover me</Button>
</Tooltip>

<Tooltip content="Right tooltip" position="right">
  <Button variant="outline">Hover me</Button>
</Tooltip>

// Works on any element
<Tooltip content="Delete this item">
  <button>Delete</button>
</Tooltip>`;

const componentCode = `interface TooltipProps {
  content: React.ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
  children: React.ReactElement
}

export default function Tooltip({ content, position = 'top', children }: TooltipProps) {
  const [visible, setVisible] = useState(false)

  return (
    <span
      className="tooltip-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      <span
        className={['tooltip', \`tooltip--\${position}\`, visible && 'tooltip--visible']
          .filter(Boolean)
          .join(' ')}
        role="tooltip"
      >
        {content}
      </span>
    </span>
  )
}`;

const cssCode = `.tooltip-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.tooltip {
  position: absolute;
  background: #1c1b22;
  color: #f3f4f6;
  font-size: 13px;
  line-height: 140%;
  padding: 6px 10px;
  border-radius: 6px;
  white-space: nowrap;
  pointer-events: none;
  z-index: 100;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s, visibility 0.15s;

  &--visible { opacity: 1; visibility: visible; }

  &::after { content: ''; position: absolute; border: 5px solid transparent; }

  &--top {
    bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
    &::after { top: 100%; left: 50%; transform: translateX(-50%); border-top-color: #1c1b22; }
  }

  &--bottom {
    top: calc(100% + 8px); left: 50%; transform: translateX(-50%);
    &::after { bottom: 100%; left: 50%; transform: translateX(-50%); border-bottom-color: #1c1b22; }
  }

  &--left {
    right: calc(100% + 8px); top: 50%; transform: translateY(-50%);
    &::after { left: 100%; top: 50%; transform: translateY(-50%); border-left-color: #1c1b22; }
  }

  &--right {
    left: calc(100% + 8px); top: 50%; transform: translateY(-50%);
    &::after { right: 100%; top: 50%; transform: translateY(-50%); border-right-color: #1c1b22; }
  }
}`;

export default function TooltipPage() {
  return (
    <ComponentPage
      title="Tooltip"
      description="A hover and focus-triggered label. CSS opacity transition, four positions, arrow indicator. Works on any child element."
    >
      <ComponentSection title="Positions">
        <PreviewRow alignCenter>
          {positions.map((p) => (
            <Tooltip key={p} content={`${p.charAt(0).toUpperCase() + p.slice(1)} tooltip`} position={p}>
              <Button variant="outline">{p.charAt(0).toUpperCase() + p.slice(1)}</Button>
            </Tooltip>
          ))}
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Content">
        <PreviewRow alignCenter>
          <Tooltip content="Plain string content">
            <Button variant="secondary">Plain text</Button>
          </Tooltip>
          <Tooltip content={<>Supports <strong>rich</strong> content</>}>
            <Button variant="secondary">Rich content</Button>
          </Tooltip>
          <Tooltip content="Also works on focus — try tabbing to this button">
            <Button variant="outline">Tab to me</Button>
          </Tooltip>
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
